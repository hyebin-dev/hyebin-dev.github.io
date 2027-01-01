import test from 'node:test';
import assert from 'node:assert/strict';
import {BOARD,RESOURCES,HOUSES,createGame,restore,pathFor,move,finishEvent,upgrade,trade,bank,buyRadish,sellRadish,fish,gaugePosition,exchangeStamps} from '../src/utils/buildMyHomeDemo.mjs';
const rng=()=>0;
test('actual 28 tile board, roll range and buy costs',()=>{
 assert.equal(BOARD.length,28);assert.equal(BOARD[1].type,'FISHING');assert.equal(BOARD[8].type,'SHOP');assert.equal(BOARD[21].type,'SHOP');assert.equal(BOARD[27].type,'RESOURCE');
 assert.equal(createGame(rng).bell,100);assert.equal(HOUSES[2].bell,500);assert.deepEqual(HOUSES[2].resources,{CLOTH:1,IRON:1});assert.equal(RESOURCES.WOOD[2],120);
 assert.deepEqual(pathFor(7,3),{path:[8],remaining:2});assert.deepEqual(pathFor(27,2),{path:[0],remaining:1});
});
test('resource tile grants two distinct resources exactly once then turns',()=>{
 const s={...createGame(rng),position:4};const m=move(s,1,rng);
 assert.equal(m.state.position,5);assert.equal(m.state.resources.WOOD,1);assert.equal(m.state.resources.IRON,1);
 assert.equal(move(m.state,1,rng).state,m.state);assert.equal(finishEvent(m.state,rng).round,2);
});
test('stop at shop, buy/sell and continue remaining moves without new round',()=>{
 const s={...createGame(rng),position:7,bell:300};const n=move(s,3,rng).state;
 const purchased=trade(n,'buy','WOOD');assert.equal(purchased.bell,180);assert.equal(purchased.resources.WOOD,1);
 const sold=trade(purchased,'sellResource','WOOD');assert.equal(sold.bell,240);assert.equal(sold.resources.WOOD,0);assert.equal(trade(sold,'sellResource','WOOD'),sold);
 const cont=finishEvent(sold,rng);assert.equal(cont.phase,'continue');assert.equal(cont.round,1);const arrival=move(cont,cont.remaining,rng).state;assert.equal(arrival.position,10); assert.equal(arrival.remaining,0);
 const borrowed=bank(arrival,'borrow');assert.equal(borrowed.bell,340);assert.equal(borrowed.loan,100);assert.equal(bank(borrowed,'repay').loan,0);
});
test('house upgrades require and deduct exact bell and materials',()=>{
 const st=createGame(rng);assert.equal(upgrade(st),st);const land=upgrade({...st,bell:800});assert.equal(land.house,1);assert.equal(land.bell,500);assert.equal(upgrade(land),land);
 const tent=upgrade({...land,resources:{...land.resources,CLOTH:1,IRON:1}});assert.equal(tent.house,2);assert.equal(tent.bell,0);assert.equal(tent.resources.CLOTH,0);assert.equal(tent.resources.IRON,0);
});
test('real mini fishing timings and no repeated reward',()=>{
 const s=move(createGame(rng),1,rng).state;assert.equal(gaugePosition(900),100);assert.equal(gaugePosition(1800),0);
 const caught=fish(s,162);assert.equal(caught.harvests.FISH_SMALL_1,1);assert.equal(fish(caught,162),caught);assert.equal(fish(s,900).harvests.FISH_SMALL_1,0);
});
test('mupani turn bonus, sale and expiry',()=>{
 const s=move(createGame(rng),2,rng).state;const bought=buyRadish(s);assert.equal(bought.bell,90);assert.equal(bought.radishQty,3);assert.equal(bought.radishExpiry,5);assert.equal(buyRadish(bought),bought);
 const fresh=finishEvent(bought,rng);assert.equal(sellRadish(fresh).bell,120);assert.equal(finishEvent({...bought,round:4},rng).radishQty,0);
});
test('stamp exchange, 10 rounds end and save restoration',()=>{
 const s={...createGame(rng),position:27,stamps:['STAMP_AIRPORT','STAMP_GAPDOL']};const n=move(s,1,rng).state;assert.equal(exchangeStamps(n).bell,300);
 const done=finishEvent({...n,round:10},rng);assert.equal(done.phase,'finished');assert.equal(move(done,4,rng).state,done);assert.deepEqual(restore(JSON.stringify(done)),done);assert.equal(restore('bad'),null);
});
