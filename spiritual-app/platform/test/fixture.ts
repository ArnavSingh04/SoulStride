import {PGlite} from '@electric-sql/pglite';
import {vector} from '@electric-sql/pglite-pgvector';
import {readFileSync} from 'node:fs';
import {randomBytes,randomUUID} from 'node:crypto';
import {type DB,digest} from '../db';

export const date=new Date('2026-12-12T11:00:00Z');
export async function member(db:DB,managed=false,cloud=true) {
  const subject=randomUUID(),invite=randomBytes(32).toString('base64url');
  await db.query(`INSERT INTO soul.members(subject,invite_hash,managed,cloud,expires)
    VALUES($1,$2,$3,$4,'2028-01-01')`,[subject,digest(invite),managed,cloud]);
  return {subject,invite};
}
export async function fresh() {
  const db=new PGlite({extensions:{vector}});
  const migration=readFileSync(new URL('../001.sql',import.meta.url),'utf8');
  await db.exec(migration);
  await db.exec(migration);
  const content=readFileSync(new URL('../003-content.sql',import.meta.url),'utf8');
  await db.exec(content);
  await db.exec(content);
  const teaching=readFileSync(new URL('../004-teaching.sql',import.meta.url),'utf8');
  await db.exec(teaching);
  await db.exec(teaching);
  const access=readFileSync(new URL('../005-access.sql',import.meta.url),'utf8');
  await db.exec(access);
  await db.exec(access);
  return db;
}
