// Build the compact Follow Live corpus from the Reader's pinned page blocks.
// Output dist/live/sggs.json (generated, not in Git), bundled lazily by Live.
import {createHash} from 'node:crypto';
import {mkdirSync,writeFileSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
import {pageText} from '../sources/pages';
import {encodeCorpus,rowsFromPages} from '../shared/live/corpus';

const asset=encodeCorpus(rowsFromPages(pageText));
const body=JSON.stringify(asset);
mkdirSync('dist/live',{recursive:true});
writeFileSync('dist/live/sggs.json',body);
console.log('Live corpus',asset.count,'occurrences,',body.length,'bytes,',gzipSync(body).length,'gzip, SHA-256',
  createHash('sha256').update(body).digest('hex'));
