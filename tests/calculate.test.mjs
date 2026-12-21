import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {calculate} from '../plugins/ote-cr/skills/ote-vykazy/scripts/calculate.mjs';
const script=fileURLToPath(new URL('../plugins/ote-cr/skills/ote-vykazy/scripts/calculate.mjs',import.meta.url));
const base=['--actual-production=1000','--actual-export=800','--forecast-production=0','--forecast-export=0'];
test('missing numbers and unknown options fail without results',()=>{
 for(const args of [[...base,'--actual-production= '],[...base,'--actual-tehc=100']]){
  const result=spawnSync(process.execPath,[script,...args],{encoding:'utf8'});
  assert.equal(result.status,1);assert.equal(result.stdout,'');
 }
});
test('explicit technology consumption contributes to reserve',()=>{
 const result=spawnSync(process.execPath,[script,...base,'--actual-tech=100'],{encoding:'utf8'});
 assert.equal(result.status,0);assert.equal(JSON.parse(result.stdout).reserve_kwh,80);
});

test('decimal comma and point yield identical amounts', () => {
  const run = text => spawnSync(process.execPath, [script, ...base, '--threshold=' + text], {encoding:'utf8'});
  const comma = run('0,75');
  const point = run('0.75');
  assert.equal(comma.status, 0);
  assert.equal(point.status, 0);
  assert.deepEqual(JSON.parse(comma.stdout), JSON.parse(point.stdout));
  assert.equal(JSON.parse(comma.stdout).reserve_kwh, 50);
});

test('repeated options, nondecimal notation and overflow fail without partial results', () => {
  for (const option of ['--actual-production=1500', '--buffer=0xFF', '--buffer=2,5.3', '--monthly-benefit=1e308']) {
    const result = spawnSync(process.execPath, [script, ...base, option], {encoding:'utf8'});
    assert.equal(result.status, 1, option);
    assert.equal(result.stdout, '');
  }
});

test('library rejects typos and preserves intentional nulls', () => {
  const input = {'actual-production':0, 'actual-export':0, 'forecast-production':10, 'forecast-export':7};
  assert.throws(() => calculate({...input, 'forecast-tehc':1}), /forecast-tehc/);
  const result = calculate({...input, 'sale-price':5, 'night-price':5});
  assert.equal(result.actual_export_share, null);
  assert.equal(result.extra_solar_after_reserve_break_even_kwh, null);
  assert.equal(result.deficit_kwh, 1);
});
