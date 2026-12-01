const test=require('node:test'), assert=require('node:assert/strict');
const {initial,targets,winner,choose}=require('./engine.js');
const board=(entries)=>Object.assign(Array(63).fill(0),entries);
test('opening has eight animals per side',()=>assert.deepEqual(initial().filter(x=>x>0).sort(),[1,2,3,4,5,6,7,8]));
for(const [name,entries,a,z,ok] of [
 ['lion jumps river',{21:7},21,24,true],['rat blocks jump',{21:7,23:1},21,24,false],['cat cannot swim',{21:2},21,22,false],['rat swims',{21:1},21,22,true],['rat cannot capture across shore',{22:1,21:-8},22,21,false],['rat captures elephant',{14:1,15:-8},14,15,true],['elephant cannot capture rat',{14:8,15:-1},14,15,false],['defender captures trapped elephant',{51:2,52:-8},51,52,true],['cannot enter own den',{58:1},58,59,false],['cannot wrap rows',{6:3},6,7,false],['cannot capture ally',{14:8,15:1},14,15,false]])test(name,()=>assert.equal(targets(board(entries),a).includes(z),ok));
test('entering den wins',()=>assert.equal(winner(board({3:1,12:-8}),-1),1));
test('no moves loses',()=>assert.equal(winner(board({14:1}),-1),1));
test('computer takes den immediately',()=>assert.deepEqual(choose(board({58:-2,15:8}),-1),[58,59]));
