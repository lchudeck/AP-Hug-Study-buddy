const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
 try{
 const page=await browser.newPage();page.setDefaultTimeout(15000);
 let attempts=0,release;
 const wait=new Promise(resolve=>release=resolve);
 await page.route('**/frq-self-score.js*',async route=>{
   if(++attempts===1)return route.abort();
   await wait;
   await route.continue();
 });
 await page.goto(process.env.FRQ_URL||'http://127.0.0.1:8765/');
 await page.waitForFunction(()=>typeof window.openFrqSelfScore==='function');
 const nav=name=>page.getByRole('navigation').getByRole('button',{name}).click();
 await nav(/FRQ Coach/);
 const lesson=page.getByRole('button',{name:/Unit 4 · Devolution/});
 await page.locator('#mainAnswer').fill('Draft under test');
 await lesson.click();
 await page.getByText(/Lesson unavailable/).waitFor();
 assert.equal(await page.locator('#mainAnswer').inputValue(),'Draft under test');
 await lesson.click();await lesson.click();
 await nav(/Unit Review/);release();
 await page.waitForLoadState('networkidle');
 await page.locator('[onclick="urUnit(2)"]').waitFor();
 await nav(/FRQ Coach/);await lesson.click();await page.locator('#frq-pilot').waitFor();
 assert.equal(attempts,2);
 console.log('Failure, draft retention, retry, double-click and navigation passed');
 }finally{await browser.close()}
})()
