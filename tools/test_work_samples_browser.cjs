// Targeted Work Samples review. Static image hosts are independently checked at release.
// CI substitutes exact image requests with local dimensional fixtures; no runtime JS dependency.
const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const {default:AxeBuilder} = require('@axe-core/playwright');
const BASE=process.env.TEST_BASE||'http://127.0.0.1:4173';
const images=new Map([
 ['https://ceo.loptrlab.com/inpatient-corridors-review/assets/break-the-grid-slice-schematic.png',[1200,760]],
 ['https://ceo.loptrlab.com/pixie-creator-os/assets/pixie-phuck-studio-ghost.webp',[1200,675]],
]);
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
 const context=await browser.newContext();
 const page=await context.newPage();
 await page.route('https://**/*',async route=>{
  const dims=images.get(route.request().url());
  if(dims) return route.fulfill({contentType:'image/svg+xml',body:`<svg xmlns="http://www.w3.org/2000/svg" width="${dims[0]}" height="${dims[1]}"/>`});
  return route.abort();
 });
 await page.goto(BASE+'/showreel/');
 for(const width of [320,390,820,1363]) for(const theme of ['dark','light']) for(const scale of [100,200]){
  await page.setViewportSize({width,height:1000});
  await page.evaluate(({theme,scale})=>{document.documentElement.dataset.theme=theme;document.documentElement.style.fontSize=scale===100?'':'200%';for(const i of document.images)i.loading='eager';},{theme,scale});
  await page.waitForFunction(()=>Array.from(document.images).every(i=>i.complete));
  const result=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth+1,cards:document.querySelectorAll('.ll-evidence-card').length,styles:document.querySelectorAll('link[rel=stylesheet]').length,body:getComputedStyle(document.querySelector('.ll-evidence-card p:not(.ll-section-label)')).fontSize,broken:[...document.images].filter(i=>!i.naturalWidth).map(i=>i.src),launcher:getComputedStyle(document.querySelector('.pixie-launcher')).position,teaser:(()=>{const v=document.querySelector('#sterling-teaser');return {paused:v.paused,autoplay:v.autoplay,controls:v.controls,playsInline:v.playsInline,overflow:v.getBoundingClientRect().width>v.parentElement.clientWidth+1}})(),targets:[...document.querySelectorAll('main .ll-actions a')].filter(a=>a.getBoundingClientRect().height<47.5).map(a=>a.innerText)}));
  assert.equal(result.overflow,false,`overflow ${width}/${theme}/${scale}`);assert.equal(result.cards,6);assert.equal(result.styles,1);assert.deepEqual(result.teaser,{paused:true,autoplay:false,controls:true,playsInline:true,overflow:false});
  assert.equal(result.body,scale===100?'20px':'40px');assert.deepEqual(result.broken,[]);assert.equal(result.launcher,'fixed');assert.deepEqual(result.targets,[]);
  const audit=await new AxeBuilder({page}).include('main').withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
  assert.deepEqual(audit.violations.map(x=>({id:x.id,nodes:x.nodes.map(n=>n.target)})),[],`axe ${width}/${theme}/${scale}`);
  console.log(`PASS Work Samples ${width}/${theme}/${scale}`);
 }
 await page.setViewportSize({width:820,height:900});await page.evaluate(()=>document.documentElement.style.fontSize='');
 await page.locator('a[href="#club-cotton"]').first().focus();await page.keyboard.press('Enter');assert.ok(page.url().endsWith('#club-cotton'));
 assert.equal(await page.locator('#club-cotton').count(),1);
 for(const path of ['club-cotton-sterling-teaser.mp4','club-cotton-sterling-teaser-poster.jpg','club-cotton-sterling-portrait.webp','club-cotton-sterling-teaser-en.vtt']){const response=await context.request.get(BASE+'/assets/'+path);assert.equal(response.status(),200,path);}
 await page.locator('a[href="#review-brief"]').first().focus();await page.keyboard.press('Enter');assert.ok(page.url().endsWith('#review-brief'));
 await page.goto(BASE+'/');await page.locator('a[href="showreel/#evolution"]').click();assert.ok(page.url().endsWith('/showreel/#evolution'));
 await page.goto(BASE+'/ecosystem/');await page.locator('a[href="../showreel/#evolution"]').click();assert.ok(page.url().endsWith('/showreel/#evolution'));
 await page.goto(BASE+'/press/');await page.locator('a[href="../showreel/#review-brief"]').click();assert.ok(page.url().endsWith('/showreel/#review-brief'));
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
