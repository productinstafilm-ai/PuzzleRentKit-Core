import assert from 'node:assert/strict';
import {test} from 'node:test';
import {quote} from './index.js';
test('discount and deposit',()=>assert.deepEqual(quote({daily:100,days:2,nextPercent:50,prePercent:20}),{rent:150,extra:0,total:150,pre:30,rest:120}));
test('peak surcharge and services',()=>assert.deepEqual(quote({daily:100,days:3,peakPercent:25,peakDays:2,services:50}),{rent:300,extra:50,total:400,pre:0,rest:400}));
test('invalid inputs',()=>{for(const opts of [{days:0},{peakDays:2},{prePercent:101},{daily:-1},{days:1.5}]) assert.throws(()=>quote({daily:100,days:1,...opts}),RangeError)});
