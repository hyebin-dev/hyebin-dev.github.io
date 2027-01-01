import test from 'node:test';
import assert from 'node:assert/strict';
import {initialRoom, readRoom, placeItem, moveItem, removeItem, chooseTheme, clearRoom, roomSvg, ROOM_SIZE} from '../src/utils/roomDecorator.mjs';
test('places only known items in empty valid tiles without mutating previous room',()=>{
 const initial=initialRoom(); const next=placeItem(initial,1,'lamp'); assert.equal(next.tiles[1],'lamp'); assert.equal(initial.tiles[1],null);
 assert.equal(placeItem(next,1,'cat'),next); assert.equal(placeItem(next,-1,'cat'),next); assert.equal(placeItem(next,2,'toString'),next);
});
test('moves item, rejects collision and removes safely',()=>{
 const start=initialRoom(); const moved=moveItem(start,0,2); assert.equal(moved.tiles[0],null); assert.equal(moved.tiles[2],'bed'); assert.equal(start.tiles[0],'bed');
 assert.equal(moveItem(moved,2,4),moved); assert.equal(moveItem(moved,0,7),moved);
 assert.equal(removeItem(moved,2).tiles[2],null); assert.equal(removeItem(moved,99),moved);
});
test('theme and serialization preserve legal layouts while rejecting corrupted input',()=>{
 const room=chooseTheme(initialRoom(),'mint'); assert.equal(room.theme,'mint'); assert.deepEqual(readRoom(JSON.stringify(room)),room);
 assert.equal(chooseTheme(room,'constructor'),room); assert.deepEqual(readRoom('{oops'),initialRoom());
 assert.deepEqual(readRoom(JSON.stringify({theme:'mint',tiles:['plant']})),initialRoom());
 assert.deepEqual(readRoom(JSON.stringify({theme:'mint',tiles:Array(ROOM_SIZE).fill('<script>')})),initialRoom());
 assert.equal(clearRoom(room).theme,'mint'); assert(clearRoom(room).tiles.every(x=>x===null));
});
test('SVG export renders fixed geometry, theme, and static safe art',()=>{
 const svg=roomSvg(placeItem(initialRoom(),1,'lamp')); assert.match(svg,/viewBox="0 0 500 420"/);
 assert.match(svg,/width="1000" height="840"/); assert.equal((svg.match(/<g transform="translate\(/g)||[]).length,ROOM_SIZE);
 assert.doesNotMatch(svg,/<script|href=|<image/i); // xmlns is the only URL and is not an external image request.
});
