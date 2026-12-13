import {strict as assert} from 'node:assert';
import {test} from 'node:test';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import type {ConverseCommandOutput} from '@aws-sdk/client-bedrock-runtime';
import {CARD,LITE,QWEN,guideRate,MAX_CHILD_TOKENS,MAX_TOKENS} from '../pricing';
import {completion,modelPrompt} from '../provider';

const turn={stage:'adult' as const,threadId:'test',requestId:'test',question:'I find prayer hard.',locale:'en' as const};
const citation={lineId:'test',quote:'ਅਰਦਾਸ'};
const evidence={citation,context:[citation],passage:'test',annotation:''};

test('Sydney provider and price are selected together, no shadow fallback or cross-region inference',()=>{
  assert.deepEqual(guideRate(undefined),{version:'au-20261211.2',model:LITE,input:63,output:252});
  assert.deepEqual(guideRate(QWEN),{version:'au-20261211.3',model:QWEN,input:227,output:907});
  assert.deepEqual(guideRate(LITE),guideRate(undefined));
  for(const name of ['','unknown','us.'+QWEN,'apac.'+LITE,'qwen',' '+QWEN])assert.equal(guideRate(name),undefined);
  assert.equal(CARD.region,'ap-southeast-2');
  assert.deepEqual(modelPrompt(turn,evidence,QWEN).toolConfig?.toolChoice,{auto:{}});
  assert.deepEqual(modelPrompt(turn,evidence,LITE).toolConfig?.toolChoice,{tool:{name:'reply'}});
  for(const model of [LITE,QWEN] as const){
    const adult=modelPrompt(turn,evidence,model);
    const child=modelPrompt({...turn,stage:'child'},evidence,model);
    assert.equal(adult.modelId,model);assert.equal(child.modelId,model);
    assert.equal(adult.inferenceConfig?.maxTokens,MAX_TOKENS);
    assert.equal(child.inferenceConfig?.maxTokens,MAX_CHILD_TOKENS);
    assert.ok(MAX_CHILD_TOKENS<MAX_TOKENS);
  }
  // A fresh module load mirrors a new Lambda version. No network or credentials.
  for(const [name,cap] of [[LITE,32663],[QWEN,116711],['unrecognized',0]] as const){
    const check=[
      "import {cost,maximum,current,CARD} from './pricing.ts';",
      "const valid=current(new Date('2026-12-15T00:00:00Z'));",
      'let hold=0;try{hold=cost(maximum.guide)}catch{}',
      'console.log(JSON.stringify({valid,hold,model:CARD.model}));'
    ].join('\n');
    const raw=execFileSync(process.execPath,['--import','tsx','--input-type=module','-e',check],{
      cwd:fileURLToPath(new URL('../',import.meta.url)),encoding:'utf8',windowsHide:true,
      env:{PATH:process.env.PATH,SystemRoot:process.env.SystemRoot,TEMP:process.env.TEMP,TMP:process.env.TMP,SS_GUIDE_MODEL:name}
    });
    assert.deepEqual(JSON.parse(raw),{valid:cap>0,hold:cap,model:cap?name:null});
  }
});

test('only the reply tool contributes prose, with the original token receipt retained',()=>{
  const response=(extra:object)=>completion({
    stopReason:'tool_use',usage:{inputTokens:90,outputTokens:55,totalTokens:145},
    output:{message:{role:'assistant',content:[extra,{toolUse:{name:'reply',toolUseId:'unit-test',
      input:{answer:'You are not alone.',support:'NONE',insight:'',tryToday:'Give yourself a quiet moment.'}}}]}}
  } as ConverseCommandOutput,turn,evidence);
  const ok=response({reasoningContent:{reasoningText:{text:'discard-fixture'}}});
  assert.equal(ok.complete,true);assert.ok(!JSON.stringify(ok).includes('discard-fixture'));
  const mixed=response({text:'Unrequested text'});
  assert.deepEqual(mixed,{text:'',complete:false,input:90,output:55,issue:'invalid_shape'});
  assert.equal(response({toolUse:{name:'other'}}).issue,'extra_tool');
});
