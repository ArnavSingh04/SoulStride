// Read-only PostgREST application snapshot. Encrypt in memory with Windows CurrentUser DPAPI.
// No auth schema, password hashes, storage, policies, or arbitrary endpoint/SQL support.
const fs=require('node:fs'),path=require('node:path'),z=require('node:zlib'),c=require('node:crypto');
const {DatabaseSync}=require('node:sqlite');
const {spawnSync}=require('node:child_process');
const tables=['holy_books','prayers','prayer_lines','bani_lines','lessons','lesson_blocks','lesson_progress'];
const dir=path.join(process.env.LOCALAPPDATA,'SoulStride','snapshots');
const hash=data=>c.createHash('sha256').update(data).digest('hex');
function crypt(data,action){
  const ps=`Add-Type -AssemblyName System.Security
  $mem=New-Object IO.MemoryStream
  [Console]::OpenStandardInput().CopyTo($mem)
  $bytes=[Security.Cryptography.ProtectedData]::${action}($mem.ToArray(),$null,'CurrentUser')
  [Console]::OpenStandardOutput().Write($bytes,0,$bytes.Length)`;
  const result=spawnSync('powershell.exe',['-NoProfile','-Command',ps],{input:data,windowsHide:true,maxBuffer:150*1024**2});
  if(result.status!==0)throw Error('DPAPI failure');
  return result.stdout;
}
async function snapshot(){
  const apikey=fs.readFileSync(path.join(__dirname,'../lib/supabase.ts'),'utf8').match(/supabaseAnonKey = '([^']+)/)[1];
  const snapshot={};
  for(const name of tables){
    const rows=snapshot[name]=[];
    let size;
    do{
      const url='https://xehvbppisebbzwolyfxj.supabase.co/rest/v1/'+name+'?select=*&order=id.asc&limit=1000&offset='+rows.length;
      let page;
      for(let attempt=1;attempt<=3;attempt++){
        try {
          const response=await fetch(url,{headers:{apikey,Prefer:'count=exact'},signal:AbortSignal.timeout(25000)});
          if(!response.ok)throw Error('GET '+name+' '+response.status);
          const count=Number(response.headers.get('content-range')?.split('/')[1]);
          if(!Number.isSafeInteger(count)||(size!==undefined&&size!==count))throw Error('count changed');
          size=count; page=await response.json(); break;
        }catch{if(attempt===3)throw Error('Incomplete snapshot '+name)}
      }
      if(!page.length&&rows.length<size)throw Error('Empty page');
      rows.push(...page);
    }while(rows.length<size);
    if(rows.length!==size)throw Error('Row count');
    console.log('Read',name,rows.length);
  }
  fs.mkdirSync(dir,{recursive:true});
  const file=path.join(dir,Date.now()+'.dpapi');
  const data=crypt(z.gzipSync(JSON.stringify(snapshot)),'Protect');
  fs.writeFileSync(file,data,{flag:'wx'});
  console.log(path.basename(file),hash(data)); return file;
}
function rehearse(file){
  const db=new DatabaseSync(':memory:');
  const payload=JSON.parse(z.gunzipSync(crypt(fs.readFileSync(file),'Unprotect')));
  db.exec('BEGIN');
  for(const name of tables){
    db.exec('CREATE TABLE '+name+' (id TEXT PRIMARY KEY NOT NULL, record TEXT NOT NULL)');
    const insert=db.prepare('INSERT INTO '+name+' VALUES (?,?)');
    for(const row of payload[name])insert.run(String(row.id),JSON.stringify(row));
    const rows=db.prepare('SELECT record FROM '+name+' ORDER BY rowid').all().map(row=>JSON.parse(row.record));
    if(hash(JSON.stringify(rows))!==hash(JSON.stringify(payload[name])))throw Error('Round trip failed');
    console.log('Restored',name,rows.length);
  }
  for(const name of ['lesson_progress','lesson_blocks']){
    const count=db.prepare("SELECT count(*) AS n FROM "+name+" WHERE json_extract(record,'$.lesson_id') NOT IN (SELECT id FROM lessons)").get().n;
    console.log(name,'missing lesson mapping',count);
  }
  db.exec('COMMIT');db.close();
}
async function main(){
  const id=process.argv[2];
  if(id==='capture')rehearse(await snapshot());
  else if(/^\d+\.dpapi$/.test(id))rehearse(path.join(dir,id));
  else throw Error('Use capture or a timestamp.dpapi snapshot name');
}
main().catch(e=>{console.error(e.message);process.exitCode=1});
