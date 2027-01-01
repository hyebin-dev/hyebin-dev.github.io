import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { RESOURCES, HARVESTS, HOUSES } from '../src/utils/buildMyHomeDemo.mjs';
import { RESOURCE_ART, HARVEST_ART, HOUSE_ART, EXTRA_ART } from '../src/utils/buildMyHomeArt.mjs';
const check = src => assert.ok(existsSync(new URL('../public'+src,import.meta.url)),src);
test('all resource and harvest art matches the canonical game economy keys',()=>{
 assert.deepEqual(Object.keys(RESOURCE_ART).sort(),Object.keys(RESOURCES).sort());
 assert.deepEqual(Object.keys(HARVEST_ART).sort(),Object.keys(HARVESTS).sort());
 for(const art of [...Object.values(RESOURCE_ART),...Object.values(HARVEST_ART)]) {
   check(art.src); assert.ok(art.description.length>5);
 }
 assert.match(RESOURCE_ART.IRON.src,/iron\.webp$/);
 assert.match(RESOURCE_ART.WALLPAPER.src,/wallpaper\.webp$/);
});
test('each original upgrade stage and guide illustration has a local asset',()=>{
 assert.equal(HOUSE_ART.length,HOUSES.length);
 assert.match(HOUSE_ART[0].src,/house-empty\.svg$/);
 assert.equal(new Set(HOUSE_ART.map(x=>x.src)).size,HOUSES.length);
 for(const h of HOUSE_ART){check(h.src);assert.ok(h.alt && h.caption)}
 for(const src of Object.values(EXTRA_ART))check(src);
});
