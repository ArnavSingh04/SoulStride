import type {KV} from './model';

// Keep large immutable UTF-8 snapshots out of Android's SQLite row window.
// Bindings and the tiny atomic pointer stay in the original key-value store.
export const active='@soulstride:lessons:v1';
type Files={
  read:(id:string)=>Promise<string|null>;
  write:(id:string,value:string)=>Promise<void>;
  remove:(id:string)=>Promise<void>;
};
const digest=(key:string)=>key.startsWith(active+':')&&/^[a-f0-9]{64}$/.test(key.slice(active.length+1))?
  key.slice(active.length+1):undefined;
export function editionStorage(meta:KV,files:Files){
  return {
    async getItem(key:string){
      const id=digest(key);
      if(id){
        const raw=await files.read(id);
        if(raw!==null)return raw;
      }
      // A compatible upgrade can still use previously installed rows.
      return meta.getItem(key);
    },
    async setItem(key:string,value:string){
      const id=digest(key);
      if(id)return files.write(id,value);
      await meta.setItem(key,value);
    },
    async forget(key:string){
      const id=digest(key);
      if(id)await files.remove(id);
    }
  };
}
