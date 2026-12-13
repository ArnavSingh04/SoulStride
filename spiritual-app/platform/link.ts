import {createLocalJWKSet,jwtVerify,type JSONWebKeySet} from 'jose';
import {z} from 'zod';
import {type DB,digest,Denied} from './db';

// Owner-only offline import. A trusted key set comes from the operator, never the claimant.
// No remote legacy access. Symmetric or unverifiable tokens cannot claim records.
const issuer='https://xehvbppisebbzwolyfxj.supabase.co/auth/v1';
const request=z.strictObject({invite:z.string().regex(/^[a-zA-Z0-9_-]{43}$/),token:z.string().min(10)});
export async function link(db:DB,input:unknown,keys:JSONWebKeySet,now=new Date()){
  const {invite,token}=request.parse(input);
  const {payload}=await jwtVerify(token,createLocalJWKSet(keys),{issuer,audience:'authenticated',
    algorithms:['ES256','RS256'],maxTokenAge:'10m',currentDate:now,requiredClaims:['exp','iat','sub']});
  if(payload.role!=='authenticated'||payload.is_anonymous!==false)throw new Denied(403);
  const legacy=z.uuid().parse(payload.sub);
  const {rows}=await db.query(`UPDATE soul.members SET legacy_sub=$1
    WHERE invite_hash=$2 AND (legacy_sub IS NULL OR legacy_sub=$1)
      AND active AND NOT managed AND expires>$3 RETURNING subject`,[legacy,digest(invite),now]);
  if(!rows.length)throw new Denied(403);
}
