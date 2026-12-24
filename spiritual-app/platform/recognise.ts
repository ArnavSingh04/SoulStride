import {BedrockRuntimeClient,InvokeModelCommand} from '@aws-sdk/client-bedrock-runtime';

// Server-side speech recognisers for one bounded Live window. Each returns a
// short-lived cue that only the phone's occurrence matcher consumes. Nothing
// here logs, stores or echoes audio or recognised words.
export type Recognised={text:string;billed:Billed};
export type Billed={seconds:number}|{inputTokens:number;outputTokens:number};
export type Recogniser={id:string;recognise:(pcm:Buffer,signal:AbortSignal)=>Promise<Recognised>};

export function wav(pcm:Buffer,rate=16000){
  const h=Buffer.alloc(44);
  h.write('RIFF',0);h.writeUInt32LE(36+pcm.length,4);h.write('WAVEfmt ',8);h.writeUInt32LE(16,16);
  h.writeUInt16LE(1,20);h.writeUInt16LE(1,22);h.writeUInt32LE(rate,24);h.writeUInt32LE(rate*2,28);
  h.writeUInt16LE(2,32);h.writeUInt16LE(16,34);h.write('data',36);h.writeUInt32LE(pcm.length,40);
  return Buffer.concat([h,pcm]);
}

// Verbatim transcription only. The words feed an exact matcher, never a reply.
export const VOXTRAL_PROMPT='Transcribe this Punjabi audio verbatim in Gurmukhi script. Output only the transcript.';
export const VOXTRAL_MAX_TOKENS=160;

// Mistral Voxtral on Amazon Bedrock (Sydney, in-Region). Bedrock does not store
// or log prompts and completions unless invocation logging is enabled; keep it
// disabled for this account (checked 24 December 2026: no configuration).
export function voxtral(model='mistral.voxtral-mini-3b-2507',client=new BedrockRuntimeClient({region:'ap-southeast-2',maxAttempts:1})):Recogniser{
  return {id:model,async recognise(pcm,signal){
    const body={messages:[{role:'user',content:[
      {type:'input_audio',input_audio:{data:wav(pcm).toString('base64'),format:'wav'}},
      {type:'text',text:VOXTRAL_PROMPT}]}],max_tokens:VOXTRAL_MAX_TOKENS,temperature:0};
    const reply=await client.send(new InvokeModelCommand({modelId:model,contentType:'application/json',
      accept:'application/json',body:JSON.stringify(body)}),{abortSignal:signal});
    const out=JSON.parse(Buffer.from(reply.body).toString('utf8'));
    const text=String(out?.choices?.[0]?.message?.content??'');
    const usage=out?.usage??{};
    const inputTokens=Number(usage.prompt_tokens),outputTokens=Number(usage.completion_tokens);
    if(!Number.isSafeInteger(inputTokens)||!Number.isSafeInteger(outputTokens))throw Error('Missing usage');
    // Keep Gurmukhi and spacing only; a recogniser comment is not a cue.
    return {text:text.replace(/[^਀-੿\s]/g,' ').replace(/\s+/g,' ').trim().slice(0,600),billed:{inputTokens,outputTokens}};
  }};
}
