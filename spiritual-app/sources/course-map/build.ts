/** Offline inventory of the pinned reader. Never import this tool into Metro. */
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { corpus, sourceSections, type SourceLine } from '../index';
import { getAng, getPassage } from '../reader';

const start = 'sg.8.9ANB';
const target = 100;
const file = join(__dirname, 'map.json');

export function digest(lines: Pick<SourceLine, 'id' | 'original'>[]) {
  // Preserve exact Unicode and repeated occurrences, including structural lines.
  const pairs = lines.map(l => [l.id, l.original]);
  return createHash('sha256').update(JSON.stringify(pairs), 'utf8').digest('hex');
}

function positions(group: SourceLine[], marker: RegExp) {
  return group.flatMap((l, i) => marker.test(l.original) ? [i + 1] : []);
}

function describe(group: SourceLine[]) {
  const first = group[0], last = group[group.length - 1];
  const passage = getPassage(first.id)!;
  assert.equal(passage.id, 'group.' + first.groupId);
  assert.deepEqual(passage.lineIds, group.map(l => l.id), 'reader boundary ' + first.id);
  assert(group.every(l => l.sectionId === first.sectionId && l.author === first.author && l.author));
  const invocation = positions(group, /^ੴ/);
  // These placements are scoped to these 251 groups. Two have a second heading.
  const headings = [invocation.includes(1) ? 2 : 1];
  if (['5VL', 'F07'].includes(first.groupId)) headings.push(3);
  const rahau = positions(group, /॥ ਰਹਾਉ(?: |$)/);
  const numbered = positions(group, /॥[੦-੯]+॥/);
  return {
    id: passage.id, first: first.id, last: last.id, ang: [first.ang!, last.ang!],
    order: [first.order, last.order], count: group.length,
    section: [first.sectionId, last.sectionId], author: [first.author, last.author],
    headings,
    ...(invocation.length && { invocation }),
    ...(rahau.length && { rahau }),
    ...(numbered.length && { numbered }),
    ...(group.length > 24 && { reviewSplit: true }),
    ...(rahau.length > 1 && { reviewRefrain: true }),
  };
}

export function inventory() {
  const page = getAng(8);
  const offset = page.findIndex(l => l.id === start);
  assert.equal(page[offset - 1]?.id, 'jp.385');
  const lines = page.slice(offset);
  for (let ang = 9; ang <= target; ang++) lines.push(...getAng(ang));
  const closing = lines[lines.length - 1].groupId;
  let next: SourceLine | undefined;
  for (let ang = target + 1; !next; ang++) {
    const tail = getAng(ang);
    assert(tail.length > 0);
    for (const line of tail) {
      if (line.groupId !== closing) {
        next = line;
        break;
      }
      lines.push(line);
    }
  }
  const groups: SourceLine[][] = [];
  for (const [i, line] of lines.entries()) {
    assert.equal(line.order, page[offset - 1].order + i + 1);
    assert.equal(line.edition, 'ss-sggs-1');
    if (line.groupId !== lines[i - 1]?.groupId) groups.push([]);
    groups[groups.length - 1].push(line);
  }
  assert.equal(next.order, lines[lines.length - 1].order + 1);
  assert.equal(new Set(lines.map(l => l.id)).size, lines.length);
  const rows = groups.map(describe);
  assert.equal(new Set(rows.map(r => r.id)).size, rows.length);
  const sectionIds = [...new Set(lines.map(l => l.sectionId))];
  const sections = Object.fromEntries(sectionIds.map(k => [k, sourceSections[k][0]]));
  const edition = corpus.editions.find(e => e.id === 'ss-sggs-1')!;
  // Review spans overlap the index intentionally. Do not sum them into coverage.
  const context: {kind: string, first: string, last: string}[] = [];
  let pending = '';
  for (const group of groups) {
    const { groupId, original } = group[0];
    if (groupId === '5VL' || original.startsWith('ਡਖਣਾ')) pending = groupId;
    if (original.startsWith('ਛੰਤੁ')) {
      assert(pending);
      context.push({kind:'dakhna-chhant', first:'group.' + pending, last:'group.' + groupId});
      pending = '';
    }
    if (groupId === 'F07' || original.startsWith('ਸਲੋਕ')) pending = groupId;
    if (original.startsWith('ਪਉੜੀ')) {
      assert(pending);
      context.push({kind:'vaar-stanza', first:'group.' + pending, last:'group.' + groupId});
      pending = '';
    }
  }
  assert.equal(pending, '');
  return {
    schema: 1, edition: edition.id, sourceSha256: edition.sha256, targetAng: target,
    previous: page[offset - 1].id, next: next.id, occurrences: lines.length,
    orderedTextSha256: digest(lines), sections, context, rows,
  };
}

export function serialize(data: ReturnType<typeof inventory>) {
  const { rows, ...meta } = data;
  return JSON.stringify(meta).slice(0, -1) + ',\n"rows":[\n' +
    rows.map(row => JSON.stringify(row)).join(',\n') + '\n]}\n';
}

if (require.main === module) {
  const data = inventory();
  const rendered = serialize(data);
  if (process.argv.includes('--write')) writeFileSync(file, rendered, 'utf8');
  else assert.equal(readFileSync(file, 'utf8').replace(/\r\n/g, '\n') === rendered, true, 'map.json is stale');
  console.log(data.rows.length, 'reader groups,', data.occurrences, 'ordered occurrences. Next:', data.next);
}
