// Usage: node scripts/verify-cookie-cats.mjs /path/to/original/cookie_cats.csv
// Obtain CSV from the source URL in explore/dataset.json. No player rows are published.
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {fromCSV} from '../explore/evidence.mjs';
const raw=await readFile(process.argv[2]),data=JSON.parse(await readFile(new URL('../explore/dataset.json',import.meta.url)));
assert.equal(createHash('sha256').update(raw).digest('hex'),data.sha256);
const result=fromCSV(raw.toString());assert.equal(result.rows,data.rows);
for(let i=0;i<2;i++)for(const key of ['version','players','day1','day7','rounds','maxRounds'])assert.equal(result.groups[i][key],data.groups[i][key],key);
console.log('Verified source hash, complete row count and both group aggregates.');
