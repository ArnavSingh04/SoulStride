const {execFileSync}=require('node:child_process');
const {appendFileSync}=require('node:fs');
function checks(files,all=false){
  const app=files.filter(f=>f.startsWith('spiritual-app/')).map(f=>f.slice('spiritual-app/'.length));
  const changed=re=>all||app.some(f=>re.test(f));
  const native=changed(/^(?:package(-lock)?\.json|app\.config\.js|app\.json|eas\.json|android\/|modules\/|plugins\/|patches\/)/);
  const mobile=native||changed(/^(app|mobile|shared|assets|curriculum|sources)\/|^(metro|babel)\.config|^scripts\/(?:android-smoke\.py|course\.ts|content\.ts|fixture[-_]\w+\.(?:py|cjs)|local-preview\.ps1)$/);
  return {
    native,
    mobile,
    sources:changed(/^sources\//),
    platform:changed(/^(platform|sources|shared|curriculum)\//),
    bench:changed(/^(bench|sources|modules|mobile\/live)\//)
  };
}
module.exports={checks};
if(require.main===module){
  const base=process.env.CHANGE_BASE;
  if(base&&!/^[a-f0-9]{40}$/.test(base))throw Error('Invalid comparison');
  const files=base?execFileSync('git',['diff','--name-only','--no-renames','-z',base,'HEAD'],{encoding:'utf8'}).split('\0'):[];
  const plan=checks(files,!base||files.includes('.github/workflows/preview.yml'));
  console.log(plan);
  for(const [name,value] of Object.entries(plan))appendFileSync(process.env.GITHUB_OUTPUT,name+'='+value+'\n');
}
