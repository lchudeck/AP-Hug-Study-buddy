const assert=require('node:assert/strict');
const boot=require('./loaded-page.cjs');
// Each B fixture supplies an alternative definition, a negation and a misconception.
const cases=[
["Situation means a place's location compared with other places.","Situation isn't the relative location of a place.","Situation is just latitude."],
["It compares children and older people with the working age population.","The dependency ratio isn’t the number of dependents divided by working-age adults.","Working-age adults divided by dependents."],
["People move to a new country and bring their language with them.","People don't move and bring their language to a new area.","People stay home and abandon their culture."],
["A country can govern itself.","Sovereignty isn't the power to govern your own territory.","A country loses authority and is controlled from outside."],
["Farming mainly to sell crops for a profit.","Commercial agriculture isn't farming primarily for sale.","Growing food only to feed your family."],
["Wealthier people move into a low income neighborhood and investment drives rents up.","Gentrification isn't when rich people move in.","People leave and investment falls."],
["HDI combines income, schooling and life expectancy.","HDI doesn’t use income, education or life expectancy.","HDI measures total population and military strength."]
];
(async()=>{
  const {dom,w}=await boot(process.cwd());
  try{
    const coach=w.document.querySelector('script[src^="frq-guided-learning.js"]');
    if(!w.__frqGuidedRules)await new Promise((resolve,reject)=>{
      coach.addEventListener('load',resolve,{once:true});
      coach.addEventListener('error',reject,{once:true});
    });
    assert.ok(w.__frqGuidedRules);
    const accepted=[],falseCredit=[];
    for(const {unit,parts} of w.eval('prompts')){
      for(const part of parts){
        const grade=text=>w.__gradeFrqPart(part,text).earned;
        assert.ok(grade(part[3]),'Model '+unit+part[0]);
        for(const text of ['',part[2],'I ate a sandwich for lunch.']){
          if(grade(text))falseCredit.push([unit,part[0],text]);
        }
        if(unit===6&&part[0]==='D'){
          for(const verb of ["can't","can’t","cannot"]){
            assert.ok(grade('Rising rents mean long-term residents '+verb+' afford their homes.'));
          }
        }
        if(part[0]==='B'){
          const [alternative,...invalid]=cases[unit-1];
          if(grade(alternative))accepted.push(unit);
          for(const text of invalid)if(grade(text))falseCredit.push([unit,'B',text]);
        }
      }
    }
    console.log({accepted,falseCredit});
    assert.deepEqual(falseCredit,[]);
    for(const unit of [1,2,3,4,7])assert.ok(accepted.includes(unit));
  }finally{dom.window.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
