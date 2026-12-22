// PR #6: Unit Review is for the class unit test, separate from cumulative AP Exam Prep.
(function(){
  if(window.__unitReviewInstalled||typeof tabs==='undefined'||typeof render==='undefined'||typeof quiz==='undefined')return;
  window.__unitReviewInstalled=true;
  const at=Math.max(1,tabs.findIndex(t=>t[0]==='unitMasteryAll'))+1;
  tabs.splice(at,0,['unitReview','📝 Unit Review']);
  const TOPICS={1:['1.1','1.2','1.3','1.4','1.5','1.6','1.7'],2:['2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8','2.9','2.10','2.11','2.12'],3:['3.1','3.2','3.3','3.4','3.5','3.6','3.7','3.8'],4:['4.1','4.2','4.3','4.4','4.5','4.6','4.7','4.8','4.9','4.10'],5:['5.1','5.2','5.3','5.4','5.5','5.6','5.7','5.8','5.9','5.10','5.11','5.12'],6:['6.1','6.2','6.3','6.4','6.5','6.6','6.7','6.8','6.9','6.10','6.11'],7:['7.1','7.2','7.3','7.4','7.5','7.6','7.7','7.8']};
  const NAMES=['Thinking Geographically','Population & Migration','Cultural Patterns','Political Patterns','Agriculture','Cities','Development & Industry'];
  const seenKey='aphgUnitReviewRecentV2',progressKey='aphgUnitReviewProgressV1';
  let s={view:'home',unit:1,mode:'standard',count:35,deck:[],i:0,selected:null,answers:[],results:null,retryQueue:[]};
  function shuffle(a){const x=[...a];for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];}return x;}
  function seen(){try{return JSON.parse((window.APStudyReliability?.storage||localStorage).getItem(seenKey)||'{}')}catch(e){return {}}} function saveSeen(v){(window.APStudyReliability?.storage||localStorage).setItem(seenKey,JSON.stringify(v));}
  let extension={},loading,request=0;
  function baseFor(unit){
    const rows=quiz.filter(q=>Number(String(q[0]).replace(/\D/g,''))===unit),topics=TOPICS[unit];
    const base=rows.map((q,i)=>({id:`ur-base-${unit}-${i+1}`,unit,topic:String(q.topic||window.APHGTopicSkillMastery?.topicFromQuestion(q)||topics[i%topics.length]),prompt:q[1],choices:q[2],answer:q[3],explain:q[4],stimulus:q.stimulus||q.visual||'',difficulty:q.difficulty}));
    const extras=[...(window.APHG_IMAGE_MCQ_BANK||[]),...(window.APHG_STIMULUS_SET_QUESTIONS||[]),...(window.APHG_STIMULUS_SET_QUESTIONS_EXTRA||[]),...(window.APHG_REAL_DATA_QUESTIONS||[])].filter(q=>q.unit===unit).map((q,i)=>({id:q.id||`ur-extra-${unit}-${i}`,unit,topic:q.topic||topics[i%topics.length],prompt:q.prompt||q.q,choices:q.choices,answer:q.answer,explain:q.explain,stimulus:q.stimulus||q.visual,setId:q.setId}));
    const curated=unit<=5?(window.APHG_UNIFIED_AP_BANK||[]).filter(q=>q.unit===unit):[];
    return base.concat(extras,curated,extension[unit]||[]);
  }
  // A retry is a different item testing the same CED topic. We do not merely prepend
  // "Choose the best answer" to the same stem, because that rewards memorizing wording.
  function variants(unit){return baseFor(unit).map(q=>({...q,choices:[...q.choices]}));}
  function build(unit,count,mode){
    count=Math.min(Number(count)||10,60);
    const rotate=unit<=5&&mode!=='quick';
    const pool=variants(unit).filter(q=>mode!=='quick'||!q.quality),memory=seen(),key=`u${unit}-${mode}`,history=memory[key]||[],recentIds=new Set(history);
    const fresh=shuffle(pool.filter(q=>!recentIds.has(q.id))),recent=shuffle(pool.filter(q=>recentIds.has(q.id)));
    if(rotate)recent.sort((a,b)=>history.indexOf(a.id)-history.indexOf(b.id));
    const prioritize=unit<=5&&mode==='challenge';
    const rank=q=>q.quality&&!recentIds.has(q.id)?3:(q.difficulty===3||q.stimulus)&&!recentIds.has(q.id)?2:/^Which term best matches this definition/i.test(q.prompt)?0:1;
    const picked=[],used=new Set();
    const add=q=>{if(q&&picked.length<count&&!used.has(q.id)){picked.push(q);used.add(q.id);}};
    // Cover every CED topic, preferring an unseen item. Then use every remaining
    // unseen question before repeating anything from the previous attempt.
    const candidates=prioritize?[...fresh,...recent].sort((a,b)=>rank(b)-rank(a)):[...fresh,...recent];
    // A short deck cannot fit every topic. Give omitted topics the first
    // slots next time, then prefer topics with a different question available.
    let topics=TOPICS[unit];
    if(count<topics.length){
      const last=new Set(recent.map(q=>q.topic));
      const available=new Set(fresh.map(q=>q.topic));
      const priority=t=>!last.has(t)?0:available.has(t)?1:2;
      topics=shuffle(topics).sort((a,b)=>priority(a)-priority(b));
    }
    for(const t of topics)add(candidates.find(q=>q.topic===t));
    for(const q of candidates)add(q);
    let deck=picked.map(q=>({...q,choices:shuffle(q.choices)}));if(mode==='challenge')deck=deck.sort((a,b)=>(b.stimulus?1:0)-(a.stimulus?1:0));else deck=shuffle(deck);
    memory[key]=(rotate?history.filter(id=>!used.has(id)):[]).concat([...used]).slice(-100);saveSeen(memory);return deck;
  }
  function retryFor(q){
    const pool=baseFor(q.unit).filter(x=>x.topic===q.topic&&x.id!==q.id&&String(x.prompt).trim()!==String(q.prompt).trim());
    if(!pool.length)return null;
    const unused=pool.filter(x=>!s.retryQueue.some(r=>r.id===x.id)&&!s.deck.some(r=>r.id===x.id));
    const pick=shuffle(unused)[0];return pick?{...pick,choices:shuffle(pick.choices),isRetry:true,retryOf:q.id}:null;
  }
  window.__unitReviewBuild=build;window.__unitReviewVariants=variants;window.__unitReviewTopics=TOPICS;window.__unitReviewRetryFor=retryFor;
  function start(mode,count){s.mode=mode;s.count=count;s.deck=build(s.unit,count,mode);s.i=0;s.selected=null;s.answers=[];s.results=null;s.retryQueue=[];s.view='test';render();}
  window.urUnit=u=>{request++;s.unit=Number(u);s.view='home';render();};
  window.urStart=async(m,c)=>{
    const ticket=++request;
    if(s.unit<=5&&m!=='quick'){
      await (loading??=fetch('data/unit-review-extension.json').then(r=>r.json()).then(data=>{extension=data;}).catch(()=>{loading=null;}));
      if(ticket!==request||active!=='unitReview')return;
    }
    start(m,Number(c));
  };
  window.urChoose=i=>{if(s.selected!==null)return;s.selected=Number(i);const q=s.deck[s.i],correct=q.choices[s.selected]===q.answer;let retry=null;if(!correct&&s.deck.length+s.retryQueue.length<60){retry=retryFor(q);if(retry)s.retryQueue.push(retry);}s.answers.push({q,correct,retryScheduled:!!retry});try{window.APHGRecordReadinessQuestion?.(q,false);}catch(e){}try{window.APHGTopicSkillMastery?.recordEvidence(q,correct);}catch(e){}try{const p=JSON.parse((window.APStudyReliability?.storage||localStorage).getItem(progressKey)||'{"attempted":0,"correct":0}');p.attempted++;if(correct)p.correct++;(window.APStudyReliability?.storage||localStorage).setItem(progressKey,JSON.stringify(p));}catch(e){}render();};
  window.urNext=()=>{s.i++;s.selected=null;if(s.i>=s.deck.length&&s.retryQueue.length){s.deck.push(...s.retryQueue.splice(0));}if(s.i>=s.deck.length){s.results=calc();s.view='results';}render();};window.urHome=()=>{request++;s.view='home';render();};window.urWeak=()=>{const weak=new Set((s.results?.weak||[]));const pool=variants(s.unit).filter(q=>weak.has(q.topic));s.deck=shuffle(pool).slice(0,Math.min(15,pool.length)).map(q=>({...q,choices:shuffle(q.choices)}));s.i=0;s.selected=null;s.answers=[];s.retryQueue=[];s.view='test';render();};
  function calc(){const right=s.answers.filter(x=>x.correct).length,total=s.answers.length,by={};s.answers.forEach(x=>{by[x.q.topic]??={r:0,t:0};by[x.q.topic].t++;if(x.correct)by[x.q.topic].r++;});const weak=Object.entries(by).filter(([,v])=>v.r/v.t<.7).map(([t])=>t);return {right,total,pct:total?Math.round(right/total*100):0,by,weak};}
  const old=render;render=function(){if(active==='unitReview'){renderNav();document.getElementById('app').innerHTML=page();return;}old();};
  function page(){return `<main class="wrap">${s.view==='home'?home():s.view==='test'?test():results()}</main>`;}
  // A retry uses a different stem/scenario for the same CED idea when available.
  function home(){return `<section class="card"><h2>📝 Unit Review</h2><p>Choose a unit.</p><div class="filter-row">${[1,2,3,4,5,6,7].map(u=>`<button class="filter-btn ${u===s.unit?'active':''}" onclick="urUnit(${u})">Unit ${u}</button>`).join('')}</div><h3>Unit ${s.unit}: ${NAMES[s.unit-1]}</h3><div class="readiness-grid"><button class="readiness-tile" onclick="urStart('quick',10)"><b>10</b><span>Start here</span></button><button class="readiness-tile" onclick="urStart('standard',35)"><b>35</b><span>Practice test</span></button><button class="readiness-tile" onclick="urStart('challenge',35)"><b>35</b><span>Harder practice</span></button></div><div class="button-row" style="margin-top:14px"><button class="btn-secondary" onclick="umOpen(${s.unit})">Learn or relearn this unit</button></div><div class="box-info" style="margin-top:14px"><b>When you miss one:</b> The topic may come up again.</div><h3>Choose a length</h3><div class="button-row">${[10,20,35,50].filter(n=>n<=variants(s.unit).length).map(n=>`<button class="btn-secondary" onclick="urStart('custom',${n})">${n} questions</button>`).join('')}</div></section>`;}
  function test(){const q=s.deck[s.i],sel=s.selected;if(!q)return `<section class="card"><h2>No questions available</h2><button onclick="urHome()">Back</button></section>`;const ok=sel!==null&&q.choices[sel]===q.answer;return `<section class="card"><div class="mastery-mini-nav"><span class="pill">Unit ${q.unit} · Topic ${q.topic}${q.isRetry?' · concept retry':''}</span><span>${s.i+1}/${s.deck.length}</span></div>${q.stimulus?`<div class="box-info">${q.stimulus}</div>`:''}<h2>${q.prompt}</h2><div class="quiz-options">${q.choices.map((c,i)=>`<button class="quiz-option ${sel!==null&&c===q.answer?'correct':sel===i&&!ok?'wrong':''}" onclick="urChoose(${i})" ${sel!==null?'disabled':''}>${String.fromCharCode(65+i)}. ${c}</button>`).join('')}</div>${sel!==null?`<div class="${ok?'box-good':'box-warn'}"><b>${ok?'Correct':'Not yet — the correct answer is '+q.answer+'.'}</b><p>${q.explain}</p>${!ok?`<p><b>Next:</b> ${s.answers[s.answers.length-1]?.retryScheduled?'This concept will return as a different question later in this set.':'Review the explanation.'}</p>`:''}</div><button class="btn-primary" onclick="urNext()">${s.i+1===s.deck.length&&!s.retryQueue.length?'See results':'Next question →'}</button>`:''}</section>`;}
  function results(){const r=s.results;return `<section class="card"><h2>Unit ${s.unit} Review Results</h2><div class="readiness-grid"><div class="readiness-tile"><b>${r.right}/${r.total}</b><span>correct</span></div><div class="readiness-tile"><b>${r.pct}%</b><span>score</span></div><div class="readiness-tile"><b>${r.weak.length}</b><span>topics below 70%</span></div></div><h3>CED topic breakdown</h3>${Object.entries(r.by).map(([t,v])=>`<div class="mini-progress-row"><span>Topic ${t}</span><b>${v.r}/${v.t} · ${Math.round(v.r/v.t*100)}%</b></div>`).join('')}${r.weak.length?`<div class="box-warn"><b>Review next:</b> ${r.weak.join(', ')}</div>`:`<div class="box-good"><b>Strong coverage across the unit.</b></div>`}<div class="button-row"><button class="btn-primary" onclick="urStart('standard',35)">Take a different 35-question test</button><button class="btn-secondary" onclick="urWeak()" ${r.weak.length?'':'disabled'}>Practice my weak areas</button><button class="btn-secondary" onclick="urHome()">Unit Review home</button></div></section>`;}
})();
