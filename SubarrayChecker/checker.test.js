const test = require('node:test');
const assert = require('node:assert/strict');
const {findSubarray, parseIntegers} = require('./checker.js');
test('handles negative values', () => assert.deepEqual(findSubarray([3n,-2n,5n], 1n), [0,1]));
test('nonempty zero range', () => { assert.equal(findSubarray([5n],0n),null); assert.deepEqual(findSubarray([0n],0n),[0,0]); });
test('validates input', () => { assert.throws(()=>parseIntegers(' ')); assert.throws(()=>parseIntegers('1 x')); assert.deepEqual(parseIntegers('1 -2 0'),[1n,-2n,0n]); });
test('preserves big integer precision', () => assert.deepEqual(findSubarray(parseIntegers('9007199254740993 2'),9007199254740993n),[0,0]));
