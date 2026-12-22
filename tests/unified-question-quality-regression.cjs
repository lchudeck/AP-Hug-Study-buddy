const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');

const html=fs.readFileSync('index.html','utf8');
const masterySource=fs.readFileSync('practice-mastery.js','utf8');
assert.match(masterySource,/Review Unit \$\{state\.unit\} Mistakes/,'the primary remediation action must follow the selected unit');
assert.match(masterySource,/Review All Mistakes/,'cross-unit mistake review must remain available as a separate action');
const scripts=[...html.matchAll(/<script src="([^"?]+\.js)(?:\?[^\"]*)?"/g)].map(m=>m[1]).filter(f=>fs.existsSync(f));
const persisted=new Map();
const sandbox={window:{},localStorage:{getItem:key=>persisted.get(key)??null,setItem:(key,value)=>persisted.set(key,value),removeItem:key=>persisted.delete(key)},document:{readyState:'complete',getElementById:()=>({innerHTML:'',querySelectorAll:()=>[]}),querySelectorAll:()=>[],createTreeWalker:()=>({nextNode:()=>null}),body:{textContent:''}},NodeFilter:{SHOW_TEXT:4},console,setInterval:()=>0,clearInterval:()=>{},setTimeout:()=>0,MutationObserver:function(){this.observe=()=>{}},location:{}};
sandbox.window=sandbox;vm.createContext(sandbox);
for(const file of scripts){try{vm.runInContext(fs.readFileSync(file,'utf8'),sandbox,{filename:file});}catch(e){}}

// CED SPS-7.C.2 places the Gender Inequality Index among development measures.
const indicator=sandbox.APHG_AUTHENTIC_STIMULUS_QUESTIONS.find(q=>q.id==="authv3-u7-hdi-3");
assert.equal(indicator.topic,"7.3");
for(const stem of ["Deindustrialization","Changes in the world economy"]){
  assert.equal(sandbox.APHGTopicSkillMastery.topicFromQuestion(["Unit 7",stem]),"7.7");
}

const curated=Array.from(sandbox.APHG_UNIFIED_AP_BANK||[]);
assert.equal(curated.length,21,'unified bank must provide three original application questions for each unit');
const expectedTopics={
  'uq4-1':'4.10','uq5-2':'5.6','uq6-1':'6.10','uq7-1':'7.3','uq7-2':'7.6'
};
for(const [id,topic] of Object.entries(expectedTopics))assert.equal(curated.find(q=>q.id===id)?.topic,topic,`${id} must retain its CED topic mapping`);
for(let unit=1;unit<=7;unit++){
  const items=curated.filter(q=>q.unit===unit);
  assert.equal(items.length,3,`Unit ${unit} must have three curated application questions`);
  assert.ok(items.every(q=>q.difficulty===3&&q.quality==='unified-v1'),`Unit ${unit} items must be tagged as AP-level curated questions`);
}
for(const q of curated){
  assert.equal(q.choices.length,4,`${q.id} must have four choices`);
  assert.equal(new Set(q.choices).size,4,`${q.id} choices must be unique`);
  assert.ok(q.choices.includes(q.answer),`${q.id} must contain its keyed answer`);
  assert.ok(q.explain.length>=90,`${q.id} needs a substantive explanation`);
  assert.doesNotMatch(q.prompt,/which term best matches this definition|is called\.\.\.$/i,`${q.id} must require application rather than definition matching`);
  assert.doesNotMatch(q.choices.filter(x=>x!==q.answer).join(' '),/all of the above|none of the above/i,`${q.id} must use concept-based distractors`);
}

const served=[];
for(let version=1;version<=3;version++){
  const exam=vm.runInContext(`buildPracticeExam(${version})`,sandbox);
  for(let unit=1;unit<=7;unit++){
    const unitItems=exam.mcq.filter(q=>q.unit===unit);
    assert.ok(unitItems.length>=6,`Exam ${version}, Unit ${unit} needs meaningful coverage`);
    assert.ok(unitItems.filter(q=>q.quality==='unified-v1').length>=1,`Exam ${version}, Unit ${unit} needs a curated application question`);
  }
  served.push(...exam.mcq.filter(q=>q.quality==='unified-v1'));
  assert.doesNotMatch(exam.mcq.map(q=>q.q).join('\n'),/Which term best matches this definition/i,`Exam ${version} must not serve definition-matching stems`);
}
for(let unit=1;unit<=7;unit++){
  const unique=new Set(served.filter(q=>q.unit===unit).map(q=>q.q));
  assert.equal(unique.size,3,`The three exam versions must rotate all three Unit ${unit} application questions`);
}

console.log('Unified question quality passed: 21 original application items rotate across three balanced exams, with no definition-matching stems.');

// Check quick review rotation even in units without supplemental content.
for(let unit=1;unit<=7;unit++){
  const first=sandbox.__unitReviewBuild(unit,10,'quick');
  const next=sandbox.__unitReviewBuild(unit,10,'quick');
  const covered=new Set([...first,...next].map(q=>q.topic));
  for(const topic of sandbox.__unitReviewTopics[unit]){
    assert.ok(covered.has(topic),'Two quick reviews must reach '+topic);
  }
  const recent=new Set(first.map(q=>q.id));
  const pool=sandbox.__unitReviewVariants(unit).filter(q=>!q.quality);
  assert.equal(recent.size,10);
  assert.equal(new Set(next.map(q=>q.id)).size,10);
  for(const q of next){
    assert.ok(q.choices.includes(q.answer));
    if(recent.has(q.id)){
      assert.ok(!pool.some(p=>p.topic===q.topic&&!recent.has(p.id)),
        'Unit '+unit+' repeated a question with a fresh alternative for '+q.topic);
    }
  }
}

// Exercise the same deck builder the Unit Review buttons call.
for(let unit=1;unit<=4;unit++){
  const quick=sandbox.__unitReviewBuild(unit,10,'quick');
  const standard=sandbox.__unitReviewBuild(unit,35,'standard');
  const challenge=sandbox.__unitReviewBuild(unit,35,'challenge');
  const repeat=sandbox.__unitReviewBuild(unit,35,'challenge');
  assert.equal(quick.length,10);
  assert.equal(standard.length,35);
  assert.ok(quick.every(q=>q.quality!=='unified-v1'));
  for(const deck of [challenge,repeat]){
    assert.equal(deck.length,35);
    assert.equal(new Set(deck.map(q=>q.id)).size,35);
    for(const topic of sandbox.__unitReviewTopics[unit])assert.ok(deck.some(q=>q.topic===topic),`Challenge must cover ${topic}`);
    const selected=deck.filter(q=>q.quality==='unified-v1');
    if(deck===challenge){
      assert.equal(selected.length,3);
      assert.ok(selected.some(q=>q.stimulus));
    }
    assert.ok(deck.every(q=>q.choices.includes(q.answer)));
    assert.ok(deck.every(q=>!/^Which term best matches this definition/i.test(q.prompt)));
  }
}


// Load the supplemental bank through the same entry point students use.
(async()=>{
  const extension=JSON.parse(fs.readFileSync('data/unit-review-extension.json','utf8'));
  const items=Object.values(extension).flat();
  assert.equal(items.length,37);
  assert.equal(new Set(items.map(q=>q.id)).size,37);
  assert.equal(new Set(items.map(q=>q.prompt)).size,37);
  let loads=0;
  sandbox.fetch=async()=>{loads++;return {json:async()=>extension};};
  vm.runInContext('active="unitReview"',sandbox);
  const storage=sandbox.APStudyReliability?.storage||sandbox.localStorage;
  storage.removeItem('aphgUnitReviewRecentV2');
  for(let unit=1;unit<=5;unit++){
    const before=sandbox.__unitReviewVariants(unit).length;
    sandbox.urUnit(unit);
    await sandbox.urStart('challenge',35);
    // Units 2–4 can already use the bank after the first unit requests it.
    const pool=sandbox.__unitReviewVariants(unit);
    if(unit===1)assert.equal(pool.length,before+6);
    const fresh=pool.filter(q=>q.quality==='unit-extension');
    assert.equal(fresh.length,unit===5?13:6);
    for(const q of fresh){
      assert.ok(sandbox.__unitReviewTopics[unit].includes(q.topic));
      assert.equal(q.choices.length,4);
      assert.equal(new Set(q.choices).size,4);
      assert.ok(q.choices.includes(q.answer));
      assert.ok(q.explain.length>75);
    }
    const history=JSON.parse(storage.getItem('aphgUnitReviewRecentV2'));
    const delivered=history[`u${unit}-challenge`].slice(-35);
    assert.ok(fresh.every(q=>delivered.includes(q.id)));
    assert.ok(sandbox.__unitReviewBuild(unit,10,'quick').every(q=>q.quality!=='unit-extension'));
  }
  assert.equal(loads,1);
  console.log('Supplemental bank loaded once. All 37 supplemental items reach Harder Practice across Units 1–5.');
})().catch(e=>{console.error(e);process.exitCode=1;});
