const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');

const scripts=require('./exam-scripts.cjs');
const sandbox={
  window:{addEventListener:()=>{}},
  localStorage:{getItem:()=>null,setItem:()=>{},removeItem:()=>{}},
  document:{
    readyState:'complete',
    getElementById:()=>({innerHTML:'',querySelectorAll:()=>[],querySelector:()=>null,addEventListener:()=>{}}),
    querySelectorAll:()=>[],querySelector:()=>null,
    createTreeWalker:()=>({nextNode:()=>null}),
    body:{textContent:'',appendChild:()=>{}},
    head:{appendChild:()=>{}},
    createElement:()=>({style:{},dataset:{},addEventListener:()=>{},setAttribute:()=>{},appendChild:()=>{},querySelector:()=>null}),
    addEventListener:()=>{}
  },
  NodeFilter:{SHOW_TEXT:4},
  console,addEventListener:()=>{},
  setInterval:()=>0,clearInterval:()=>{},setTimeout:()=>0,
  MutationObserver:function(){this.observe=()=>{}},
  location:{}
};
sandbox.window=sandbox;
vm.createContext(sandbox);
for(const f of scripts)vm.runInContext(fs.readFileSync(f,'utf8'),sandbox,{filename:f});


sandbox.console={error:()=>{},log:()=>{}};
vm.runInContext(`buildPracticeExam=function(){throw new Error('forced build failure')}; active='practiceExams'; examSubmitted=false; simSubmitted=false;`,sandbox);
assert.match(vm.runInContext('practiceExamsPage()',sandbox),/box-warn/);
assert.doesNotThrow(()=>vm.runInContext('submitExam()',sandbox));
assert.equal(vm.runInContext('examSubmitted',sandbox),false);
for(const name of ['simMcqPage','simFrqPage','simResultsPage'])assert.match(vm.runInContext(`${name}()`,sandbox),/box-warn/,`${name} should return helpful HTML`);
assert.doesNotThrow(()=>vm.runInContext('simSubmit()',sandbox));
assert.equal(vm.runInContext('simSubmitted',sandbox),false);
console.log('Exam failure regression passed.');
