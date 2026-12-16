import test from 'node:test';
import assert from 'node:assert/strict';
import * as core from './.test-build/core.js';
test('rejects unsafe links',()=>{assert.equal(core.safeUrl('javascript:alert(1)'),null);assert.equal(core.safeUrl('https://example.com'),'https://example.com/');});
test('clamps progress and filters completed entries',()=>{const e=[{id:'a',title:'A',url:'https://example.com',progress:0}];const updated=core.setProgress(e,'a',120);assert.equal(updated[0].progress,100);assert.equal(core.filterEntries(updated,'done').length,1);assert.equal(e[0].progress,0);});
