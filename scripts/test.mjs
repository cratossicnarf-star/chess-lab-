import test from 'node:test';import assert from 'node:assert/strict';import {Chess} from 'chess.js';import {openings} from '../site/openings.js';
for(const o of openings)test(o.name,()=>{const g=new Chess();for(const m of o.moves)assert.ok(g.move(m));assert.equal(g.history().length,o.moves.length);});
test('castling, en passant, promotion',()=>{const g=new Chess();for(const m of ['e4','a6','e5','d5','exd6'])g.move(m);assert.equal(g.get('d5'),undefined);const p=new Chess('4k3/P7/8/8/8/8/8/4K3 w - - 0 1');assert.equal(p.move({from:'a7',to:'a8',promotion:'q'}).promotion,'q');});
