// Test-only dependencies: playwright and @axe-core/playwright (no runtime dependencies).
// Start: python3 -m http.server 4173 --directory . --bind 127.0.0.1
// NODE_PATH=<test-dependencies>/node_modules node tools/test_public_records_browser.cjs
const {chromium} = require('playwright');
const {default: AxeBuilder} = require('@axe-core/playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const BASE = process.env.TEST_BASE || 'http://127.0.0.1:4173';
const DID='did:plc:o6kuv3yieti2vqrb7ckmd5vg', C='app.bsky.feed.post';
const record=(key,text='Public test fixture')=>({uri:`at://${DID}/${C}/${key}`,cid:'bafyreifixture',value:{$type:C,text,createdAt:'2026-11-09T10:00:00Z'}});
const identity={id:DID,service:[{id:'#atproto_pds',type:'AtprotoPersonalDataServer',serviceEndpoint:'https://eurosky.social'}]};
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
 const context=await browser.newContext();const page=await context.newPage();let thirdParty=0,portraitRequests=0,mode='normal',commentPage=0;
 await page.route('https://**/*',async route=>{
  const url=new URL(route.request().url());
  assert.equal(route.request().method(),'GET');assert.equal(route.request().headers().authorization,undefined);
  if(url.origin==='https://pixie.loptrlab.com' && url.pathname==='/assets/pixie-hero-proposal.png') {
   portraitRequests++;return route.fulfill({contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"/>'});
  }
  // Approved static artwork is not a data-provider request; mock only this exact image.
  if(url.origin==='https://loptr-lab.github.io' && url.pathname==='/pay-it-forward/wolfs-gambit/road-to-wembley.webp' && route.request().resourceType()==='image') {
   return route.fulfill({contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="960" height="1021"/>'});
  }
  thirdParty++;
  if(url.hostname==='plc.directory') return route.fulfill({json:identity});
  if(url.hostname==='eurosky.social') {
   if(mode==='outage') return route.fulfill({status:503,json:{error:'Unavailable'}});
   if(mode==='malformed') return route.fulfill({body:'not json',contentType:'application/json'});
   if(mode==='deleted') return route.fulfill({json:{records:[]}});
   if(mode==='invalid') return route.fulfill({json:{records:[{uri:'javascript:evil'}]}});
   return route.fulfill({json:{records:url.searchParams.has('cursor')?[record('one','Edited public fixture'),record('two')]:[record('one','<img src=x onerror="window.pwned=1">')],cursor:'repeat'}});
  }
  if(url.hostname==='api.github.com') {commentPage++;
   const item={id:1,html_url:'https://github.com/ibloud/ibloud.github.io/issues/50#issuecomment-1',body:'<script>window.pwned=1</script>',user:{login:'tester'},created_at:'2026-11-09T10:00:00Z',updated_at:'2026-11-09T11:00:00Z'};
   return route.fulfill({json:mode==='deleted'?[]:Array.from({length:commentPage===1?10:1},(_,i)=>({...item,id:i+1,html_url:item.html_url.replace(/-1$/,'-'+(i+1))}))});
  }
  throw Error(`Unexpected request ${url}`);
 });
	 await page.goto(BASE+'/ecosystem/');await page.waitForTimeout(200);assert.equal(thirdParty,0,'no data-provider requests before action');assert.equal(await page.locator('.public-test-pixie img').getAttribute('src'),'https://pixie.loptrlab.com/assets/pixie-hero-proposal.png','approved PIXIE portrait source');
	 const workshopPage=await context.newPage();await workshopPage.goto(BASE+'/deck-workshop/');for(const width of [390,1024]){await workshopPage.setViewportSize({width,height:900});const nav=workshopPage.locator('nav[aria-label="Main navigation"]');const layout=await nav.evaluate(el=>{const links=[...el.querySelectorAll('a')].map(a=>{const r=a.getBoundingClientRect(),range=document.createRange();range.selectNodeContents(a);return{x:r.x,width:r.width,center:r.x+r.width/2,top:r.top+r.height/2,text:a.innerText.trim(),lines:new Set([...range.getClientRects()].map(t=>Math.round(t.y))).size}});const r=el.getBoundingClientRect();return{columns:getComputedStyle(el).gridTemplateColumns.split(' ').length,rows:new Set(links.map(a=>Math.round(a.top))).size,navCenter:r.x+r.width/2,links}});assert.equal(layout.columns,width===390?2:6,`workshop nav columns at ${width}`);assert.equal(layout.rows,width===390?3:2,`workshop nav rows at ${width}`);assert.ok(layout.links.every(link=>link.lines<=2),`no label exceeds two lines at ${width}`);assert.equal(layout.links.find(link=>link.text==='Collaborate')?.lines,1,`Collaborate remains one line at ${width}`);assert.ok(await workshopPage.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`workshop no horizontal overflow at ${width}`);const centered=width===390?layout.links[4].center:(layout.links[3].center+layout.links[4].center)/2;assert.ok(Math.abs(centered-layout.navCenter)<2,`workshop final row centered at ${width}`)}for(const theme of ['dark','light']){await workshopPage.evaluate(t=>document.documentElement.dataset.theme=t,theme);const headerAudit=await new AxeBuilder({page:workshopPage}).include('.ll-unified-header').withRules(['color-contrast']).analyze();assert.deepEqual(headerAudit.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),[],`workshop header color contrast ${theme}`)}await workshopPage.close();
	 // General content fills the assigned section; intentional reading-page measures remain scoped.
 for(const width of [390,768,1024,1440]){
  await page.setViewportSize({width,height:900});
  const actual=await page.locator('#resources .eco-section-head').evaluate(el=>{const p=el.querySelector('p:last-child');const style=getComputedStyle(el.parentElement);const available=el.parentElement.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight);return {section:el.getBoundingClientRect().width,available,paragraph:p.getBoundingClientRect().width,overflow:document.documentElement.scrollWidth>innerWidth}});
  assert.ok(Math.abs(actual.section-actual.available)<2, 'section header uses its assigned width at '+width);
  assert.ok(Math.abs(actual.paragraph-actual.section)<2, 'body paragraph fills section at '+width);
  assert.equal(actual.overflow,false,'no document overflow at '+width);
 }

 // Ecosystem end matter: the two related sections share one row when there is
 // adequate reading width, and stack with large text or narrow screens.
 await page.locator('#live-work-research img').scrollIntoViewIfNeeded();
 await page.waitForFunction(()=>document.querySelector('#live-work-research img').naturalWidth>0);
 for(const width of [320,390,820,1024,1366,1440]){
  for(const scale of [100,200]){
   await page.setViewportSize({width,height:1000});
   await page.evaluate(s=>document.documentElement.style.fontSize=s+'%',scale);
   const result=await page.evaluate(()=>{
    const grid=document.querySelector('.eco-guidance-grid'), children=[...grid.children], boxes=children.map(el=>el.getBoundingClientRect());
    const g=grid.getBoundingClientRect(), rootSize=parseFloat(getComputedStyle(document.documentElement).fontSize);
    const gap=parseFloat(getComputedStyle(grid).columnGap);
    const image=document.querySelector('#live-work-research img'), rect=image.getBoundingClientRect(), figure=image.closest('figure').getBoundingClientRect();
    return {width:g.width,rootSize,gap,sideBySide:Math.abs(boxes[0].top-boxes[1].top)<2 && boxes[1].left>boxes[0].right,stacked:boxes[1].top>=boxes[0].bottom,overflow:document.documentElement.scrollWidth>innerWidth,imageWidth:rect.width,imageHeight:rect.height,figureWidth:figure.width,naturalWidth:image.naturalWidth,naturalHeight:image.naturalHeight,linkHeights:[...grid.querySelectorAll('.eco-guidance-links a')].map(a=>a.getBoundingClientRect().height)};
   });
   const wide=result.width>=50*result.rootSize+result.gap-1;
   assert.ok(wide?result.sideBySide:result.stacked,`guidance layout ${width}px ${scale}%`);
   assert.equal(result.overflow,false,`ecosystem overflow ${width}px ${scale}%`);
   assert.equal(result.naturalWidth,720,'higher-resolution original source loaded');
   assert.ok(result.imageWidth<=result.figureWidth+1,`reference fits figure ${width}px ${scale}%`);
   assert.ok(Math.abs(result.imageWidth/result.imageHeight-.8)<.02,`reference aspect ratio ${width}px ${scale}%`);
   if(width===1366&&scale===100)assert.ok(result.imageWidth>=240,'reference is proportionately sized, not fixed at 160px');
   assert.ok(result.linkHeights.every(h=>h>=48),'guidance links have 48px targets');
  }
 }
 await page.evaluate(()=>document.documentElement.style.fontSize='');
 // Collaborate uses the same wide shell as the header, with separately measured prose.
 const collab=await context.newPage();
 // Fixture only: production uses the same approved portrait as the ecosystem.
 await collab.route('https://pixie.loptrlab.com/assets/pixie-hero-proposal.png',route=>route.fulfill({contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="1254" height="1254"/>'}));
 const collabResponse=await collab.goto(BASE+'/collaborate/');
 assert.ok(collabResponse.ok(),'Collaborate loads');
 const homepage=await context.newPage();
 await homepage.route('https://**/*',route=>route.abort());
 await homepage.goto(BASE+'/',{waitUntil:'load'});
 const navLinks=pg=>pg.locator('nav[aria-label="Main navigation"] a').evaluateAll(links=>links.map(a=>[a.textContent.trim(),new URL(a.href).pathname]));
 assert.deepEqual(await navLinks(homepage),await navLinks(collab),'same primary nav on home and Collaborate');
 assert.deepEqual(await navLinks(collab),await navLinks(page),'same primary nav as Ecosystem');
 assert.equal(await homepage.locator('nav [aria-current="page"]').innerText(),'Meet Dominique');
 assert.equal(await collab.locator('nav [aria-current="page"]').innerText(),'Collaborate');

 // Research and provenance share the homepage destinations. The approved full cover
 // loads without cropping; tablet prose is no longer constrained by the image.
 const researchPage=await context.newPage();
 const provenancePage=await context.newPage();
 for(const entry of [[researchPage,'/research/','Research proposal'],[provenancePage,'/provenance/','Provenance & AI']]){
  const [pg,path,current]=entry;
  await pg.route('https://**/*',route=>route.abort());
  if(path==='/provenance/') await pg.route('https://images.squarespace-cdn.com/content/v1/69d3e5e9fada8c60edd68c32/1797858087748-FI110OR9AU0NUQ8RIU8F/exec-027d56dc-9fee-414e-ae22-60ecc655fc52.png',route=>route.fulfill({contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="1254" height="1254"/>'}));
  assert.ok((await pg.goto(BASE+path)).ok(),path+' loads');
  assert.deepEqual(await navLinks(pg),await navLinks(homepage),path+' primary navigation matches homepage');
  assert.equal(await pg.locator('nav[aria-label="Main navigation"] [aria-current="page"]').innerText(),current);
 }
 const apparel=provenancePage.locator('#music-production-cost img[src*="exec-027d56dc"]');
 await apparel.scrollIntoViewIfNeeded();
 await apparel.evaluate(img=>img.decode());
 assert.match(await apparel.getAttribute('alt'),/Full-length Outrider.*field hockey stick/);
 assert.match(await provenancePage.locator('#music-production-cost figcaption').innerText(),/not a physical sample or production approval/);
 for(const width of [320,768,1024,1440]){
  await provenancePage.setViewportSize({width,height:900});
  const layout=await provenancePage.locator('#music-production-cost .ll-production-example').evaluate(el=>{
   const [intro,body,evidence]=el.querySelectorAll(':scope > p');const art=el.querySelector('figure');const image=art.querySelector('img');
   const b=body.getBoundingClientRect();const a=art.getBoundingClientRect();const i=image.getBoundingClientRect();
   const first=el.getBoundingClientRect();const e=evidence.getBoundingClientRect();
   const range=document.createRange();range.selectNodeContents(evidence.querySelector('strong'));const line=range.getBoundingClientRect();
   return {below:a.top>=intro.getBoundingClientRect().bottom-1&&b.top>=a.bottom-1,
    right:a.left>first.left+first.width/2&&line.right<=a.left&&e.top<a.bottom,
    adjacent:e.top>=b.bottom-1&&e.top-b.bottom<=32,copy:b.width,available:el.clientWidth,
    square:Math.abs(i.width-i.height)<2&&image.naturalWidth===1254&&image.naturalHeight===1254,
    full:getComputedStyle(image).objectFit==='contain',overflow:document.documentElement.scrollWidth>innerWidth};
  });
  assert.ok(layout.adjacent,'evidence follows the preceding paragraph without a figure-sized gap '+width);
  assert.ok(width===1440?layout.right:layout.below&&Math.abs(layout.copy-layout.available)<2,'provenance picture placement and tablet copy width '+width);
  assert.ok(layout.square&&layout.full&&!layout.overflow,'uncropped cover without horizontal overflow '+width);
 }
 // Research uses the shared shell without forcing every grid and report into prose width.
 for(const width of [320,768,1024,1440]){
  await researchPage.setViewportSize({width,height:900});
  await homepage.setViewportSize({width,height:900});
  const homeShell=await homepage.locator('main').evaluate(el=>el.getBoundingClientRect().width);
  const r=await researchPage.locator('main').evaluate(el=>{
   const box=el.getBoundingClientRect();const section=el.querySelector('#practice');
   const prose=section.querySelector('p').getBoundingClientRect();const panel=el.querySelector('#living-dissertation').getBoundingClientRect();const grid=el.querySelector('.ll-grid-2').getBoundingClientRect();
   return {main:box.width,x:box.left,section:section.getBoundingClientRect().width,prose:prose.width,proseX:prose.left,panel:panel.width,grid:grid.width,overflow:document.documentElement.scrollWidth>innerWidth};
  });
  assert.ok(Math.abs(r.main-homeShell)<2&&Math.abs(r.section-r.main)<2&&Math.abs(r.panel-r.main)<2&&Math.abs(r.grid-r.main)<2,'Research shell, panel and grid match homepage width at '+width);
  assert.ok(!r.overflow&&Math.abs(r.proseX-r.x)<2&&r.prose<=r.section&&(width!==1440||r.prose<r.section*.8),'Research long prose stays readable and left-aligned at '+width);
 }
 for(const pg of [researchPage,provenancePage]){for(const width of [320,768,1024,1440]){await pg.setViewportSize({width,height:900});const type=await pg.locator('main').evaluate(el=>{const h=getComputedStyle(el.querySelector('h1')),p=getComputedStyle(el.querySelector('p:not([class])'));return {title:parseFloat(h.fontSize),body:parseFloat(p.fontSize),leading:parseFloat(p.lineHeight)/parseFloat(p.fontSize),overflow:document.documentElement.scrollWidth>innerWidth}});assert.ok(type.title>=32&&type.title<=48&&type.body===20&&type.leading>=1.65&&!type.overflow,'editorial type and reflow '+width);}}
 await researchPage.close();await provenancePage.close();
 assert.equal(await homepage.locator('.theme-toggle').count(),1);
 const heroImage=collab.locator('.ll-collab-hero-art img');
 assert.equal(await heroImage.getAttribute('src'),await page.locator('.public-test-pixie img').getAttribute('src'));
 assert.ok(await heroImage.evaluate(img=>img.complete&&img.naturalWidth>0),'PIXIE hero fixture loads');
 const homePixie=homepage.getByRole('link',{name:'Open PIXIE Project Companion',exact:true});
 assert.equal(await homePixie.count(),1,'exactly one accessible homepage launcher');
 assert.equal(await homePixie.getAttribute('href'),await collab.locator('.pixie-launcher').getAttribute('href'));
 assert.equal(await homePixie.locator('img').getAttribute('src'),'assets/pixie-companion-sigil.png');
 assert.ok(await homePixie.locator('img').evaluate(img=>img.complete&&img.naturalWidth>0),'homepage PIXIE sigil loads');
 for(const width of [320,390,768,1024,1440]){
  await homepage.setViewportSize({width,height:900});
  assert.ok(await homepage.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'homepage no overflow '+width);
  for(const theme of ['dark','light']){
   await homepage.evaluate(t=>document.documentElement.dataset.theme=t,theme);
   await homePixie.focus();
   assert.equal(await homePixie.evaluate(el=>getComputedStyle(el).outlineStyle),'solid','homepage PIXIE focus');
   const placement=await homePixie.evaluate(el=>{const r=el.getBoundingClientRect(),s=getComputedStyle(el);return {fixed:s.position==='fixed',inside:r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight,nearBottomRight:innerWidth-r.right<=32&&innerHeight-r.bottom<=32,tappable:r.width>=48&&r.height>=48};});
   assert.ok(Object.values(placement).every(Boolean),'homepage PIXIE persistent accessible placement '+width+'/'+theme);
   const audit=await new AxeBuilder({page:homepage}).include('.pixie-launcher').withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
   assert.deepEqual(audit.violations.map(v=>v.id),[],'homepage PIXIE axe '+width+'/'+theme);
  }
 }
 await homepage.close();
 assert.deepEqual(await collab.locator('link[rel="stylesheet"]').evaluateAll(links=>links.map(a=>a.getAttribute('href'))),['../assets/portfolio-foundation.css']);
 const launcher=collab.locator('.pixie-launcher');
 assert.equal(await launcher.count(),1);
 assert.equal(await launcher.getAttribute('href'),await page.locator('.pixie-launcher').getAttribute('href'));
 assert.equal(await launcher.getAttribute('aria-label'),'Open PIXIE Project Companion');
 assert.ok(await launcher.locator('img').evaluate(img=>img.complete&&img.naturalWidth>0),'PIXIE sigil loads');
 assert.equal(await collab.locator('.ll-collab-path a').filter({hasText:'Open PIXIE Project Companion'}).getAttribute('href'),await launcher.getAttribute('href'));
 for(const width of [320,390,768,1024,1440]){
  await collab.setViewportSize({width,height:900});
  const layout=await collab.evaluate(()=>{
   const main=document.querySelector('main'),grid=document.querySelector('#collaboration-disciplines'),path=document.querySelector('.ll-collab-path'),intro=document.querySelector('.ll-collab-reading');
   const w=e=>e.getBoundingClientRect().width;
   return {main:w(main),header:w(document.querySelector('.ll-unified-inner')),grid:w(grid),path:w(path),intro:w(intro),columns:getComputedStyle(grid).gridTemplateColumns.split(' ').length,overflow:document.documentElement.scrollWidth>innerWidth};
  });
  assert.ok(Math.abs(layout.main-layout.header)<2,'shared Collaborate shell '+width);
  assert.ok(Math.abs(layout.grid-layout.main)<2&&Math.abs(layout.path-layout.main)<2,'functional panels use shell width '+width);
  assert.equal(layout.columns,width>=1200?3:width>=768?2:1,'discipline columns '+width);
  const hero=await collab.locator('.ll-collab-hero').evaluate(el=>{const copy=el.querySelector('.ll-collab-hero-copy').getBoundingClientRect(),art=el.querySelector('figure').getBoundingClientRect();return {right:art.left>=copy.right-1,below:art.top>=copy.bottom-1}});
  assert.ok(width>=768?hero.right:hero.below,'PIXIE hero responsive placement '+width);
  if(width===1440)assert.ok(layout.intro<layout.main,'intentional prose measure');
  assert.equal(layout.overflow,false,'Collaborate no overflow '+width);
  assert.ok(await launcher.isVisible(),'PIXIE visible '+width);
  assert.ok(await launcher.evaluate(el=>{const r=el.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight;}),'PIXIE inside viewport '+width);
  for(const theme of ['dark','light']){
   await collab.evaluate(t=>document.documentElement.dataset.theme=t,theme);
   await launcher.focus();
   assert.equal(await launcher.evaluate(el=>getComputedStyle(el).outlineStyle),'solid','PIXIE keyboard focus');
   const audit=await new AxeBuilder({page:collab}).include('main').include('.pixie-launcher').withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
   assert.deepEqual(audit.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),[],'Collaborate axe '+width+'/'+theme);
  }
 }
 await collab.setViewportSize({width:320,height:900});
 await collab.evaluate(()=>document.documentElement.style.fontSize='200%');
 assert.ok(await collab.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Collaborate 200% text reflow');
 await collab.close();
 assert.equal(await page.locator('.world-board').count(),0,'map no longer pushes ecosystem content down');
 assert.equal(await page.locator('nav[aria-label="Main navigation"] a').filter({hasText:'World Map'}).getAttribute('href'),'../sitemap/');
 const mapPage=await context.newPage();await mapPage.goto(BASE+'/sitemap/');
 const map=mapPage.locator('#world-map');assert.equal(await map.locator('.rail-route').count(),6);assert.equal(await map.locator('a[href="https://ibloud.github.io/sewers-and-shadows-bot/#chapter"]').count(),1);
 assert.equal(await map.locator('.rail-stop').count(),36);
 assert.equal(await map.locator('#the-way-back a').getAttribute('href'),'https://loptrlab.com/play/the-way-back/');
 assert.match(await map.locator('#the-way-back .rail-stage').textContent(),/Public playtest/);
 assert.equal(await mapPage.locator('link[rel="stylesheet"]').count(),1);
 assert.equal(await mapPage.locator('.pixie-launcher').count(),1);
 const fullIndex=mapPage.getByText('Browse all indexed pages',{exact:true});
 await fullIndex.focus();await mapPage.keyboard.press('Enter');
 assert.ok(await fullIndex.evaluate(el=>el.parentElement.open),'full index keyboard disclosure');
 await mapPage.keyboard.press('Enter');
 const mapLinks=map.locator('.rail-stop a');await mapLinks.first().focus();assert.equal(await mapLinks.first().evaluate(el=>getComputedStyle(el).outlineStyle),'solid');await mapPage.keyboard.press('Tab');assert.ok(await mapLinks.nth(1).evaluate(el=>el===document.activeElement));
 for(const width of [320,768,1024,1440]) for(const theme of ['dark','light']){
  await mapPage.setViewportSize({width,height:1000});await mapPage.evaluate(t=>document.documentElement.dataset.theme=t,theme);
  const audit=await new AxeBuilder({page:mapPage}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
  assert.deepEqual(audit.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),[],`map axe ${width}/${theme}`);
  assert.ok(await mapPage.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'map reflow');
 }
 await mapPage.setViewportSize({width:320,height:1000});await mapPage.evaluate(()=>document.documentElement.style.fontSize='200%');assert.ok(await mapPage.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'map 200% text reflow');
 await mapPage.close();
 const contributionCards=page.locator('#learn .card');
 assert.deepEqual(await contributionCards.locator('h3').allTextContents(),['Training','PIXIE Project Companion','PIXIE Codex','PIXIE Creator OS']);
 assert.equal(await contributionCards.nth(2).locator('a').getAttribute('href'),'https://codex.loptrlab.com/');
 const creatorLinks=contributionCards.nth(3).locator('a');
 assert.deepEqual(await creatorLinks.evaluateAll(links=>links.map(a=>a.getAttribute('href'))),['projects/pixie-creator/','https://ibloud.github.io/pixie-creator-os/','https://github.com/ibloud/pixie-creator-os/blob/main/CONTRIBUTING.md']);
 await creatorLinks.first().focus();
 for(let i=0;i<3;i++) {
  assert.equal(await page.evaluate(()=>getComputedStyle(document.activeElement).outlineStyle),'solid','Creator OS link has visible keyboard focus');
  if(i<2) {await page.keyboard.press('Tab');assert.ok(await creatorLinks.nth(i+1).evaluate(el=>el===document.activeElement));}
 }
 await page.locator('#records-load').click();await page.waitForFunction(()=>document.querySelector('#records-list article'));
 assert.equal(await page.locator('#records-list img').count(),0);assert.equal(await page.evaluate(()=>window.pwned),undefined);
 assert.equal(await page.locator('#records-list a').getAttribute('href'),`https://bsky.app/profile/${DID}/post/one`);
 await page.locator('#records-more').click();await page.waitForFunction(()=>document.querySelectorAll('#records-list article').length===2);
 assert.match(await page.locator('#records-status').innerText(),/Repeated cursor/);assert.ok(await page.locator('#records-more').isHidden());
 await page.locator('#records-clear').click();assert.equal(await page.locator('#records-list article').count(),0);
 for (const [testMode,message] of [['outage',/Could not/],['malformed',/Invalid JSON/],['invalid',/invalid entries omitted/],['deleted',/No published entries/]]) {
  mode=testMode;await page.locator('#records-load').click();await page.waitForFunction(()=>!document.querySelector('#records-load').disabled);
  assert.match(await page.locator('#records-status').innerText(),message);assert.equal(await page.locator('#records-list article').count(),0);
 }
 mode='normal';await page.locator('#feedback-load').click();await page.waitForFunction(()=>document.querySelectorAll('#feedback-list article').length===10);
 assert.equal(await page.locator('#feedback-list script').count(),0);await page.locator('#feedback-more').click();await page.waitForFunction(()=>!document.querySelector('#feedback-load').disabled);
 assert.equal(await page.locator('#feedback-list article').count(),10);assert.ok(await page.locator('#feedback-more').isHidden());
 mode='deleted';await page.locator('#feedback-load').click();await page.waitForFunction(()=>!document.querySelector('#feedback-load').disabled);assert.equal(await page.locator('#feedback-list article').count(),0);
 // Expiration tells users their snapshot is stale, without a background network request.
 mode='normal';await page.clock.install();await page.locator('#records-load').click();await page.waitForFunction(()=>!document.querySelector('#records-load').disabled);
 const before=thirdParty;await page.clock.fastForward(300001);assert.match(await page.locator('#records-status').innerText(),/over five minutes old/);assert.equal(thirdParty,before);await page.clock.resume();
 // Keyboard opens contextual guidance and reaches every reader action and persistent PIXIE link.
 await page.locator('#pixie-test-guidance summary').focus();await page.keyboard.press('Enter');assert.ok(await page.locator('#pixie-test-guidance').getAttribute('open')!==null);
 const visited=new Set();for(let i=0;i<35;i++){await page.keyboard.press('Tab');visited.add(await page.evaluate(()=>document.activeElement.id));}for(const id of ['records-load','records-clear','feedback-load','feedback-clear']) assert.ok(visited.has(id),'Tab reaches '+id);
 await page.locator('#records-clear').focus();await page.keyboard.press('Enter');assert.equal(await page.locator('#records-list article').count(),0);
 await page.locator('.pixie-launcher').focus();assert.match(await page.locator('.pixie-launcher').evaluate(el=>getComputedStyle(el).outlineStyle),/solid/);
 assert.equal(await page.locator('.pixie-launcher').getAttribute('href'),'https://pixie-project-companion-production.up.railway.app/');
 const results=[];
 // Refill so long URIs, hostile text and comment metadata participate in layout/a11y checks.
 mode='normal';await page.locator('#records-load').click();await page.waitForFunction(()=>!document.querySelector('#records-load').disabled);
 await page.locator('#feedback-load').click();await page.waitForFunction(()=>!document.querySelector('#feedback-load').disabled);
	for(const width of [320,768,1024,1440]) for(const theme of ['dark','light']) {
	  await page.setViewportSize({width,height:1000});await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
	  if(width<=1024){const nav=page.locator('nav[aria-label="Main navigation"]');const layout=await nav.evaluate(el=>({display:getComputedStyle(el).display,columns:getComputedStyle(el).gridTemplateColumns.split(' ').length,rows:new Set([...el.querySelectorAll('a')].map(a=>{const r=a.getBoundingClientRect();return Math.round(r.top+r.height/2)})).size,links:el.querySelectorAll('a').length}));const columns=width<=688?2:6;assert.equal(layout.display,'grid',`shared nav display at ${width}`);assert.equal(layout.columns,columns,`shared nav columns at ${width}`);assert.equal(layout.rows,Math.ceil(layout.links/(columns===2?2:columns/2)),`shared nav balanced rows at ${width}`)}
	  assert.equal(await page.locator('#learn .eco-grid').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length),width>=768?2:1,`contribution columns at ${width}`);
  const report=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
  assert.deepEqual(report.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),[],`axe ${width}/${theme}`);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`overflow ${width}/${theme}`);results.push(`${width}/${theme}: axe and layout pass`);
 }
 await page.setViewportSize({width:320,height:1000});await page.evaluate(()=>document.documentElement.style.fontSize='200%');
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'200% text reflow');
 await page.emulateMedia({reducedMotion:'reduce'});assert.equal(await page.evaluate(()=>getComputedStyle(document.documentElement).scrollBehavior),'auto');
 await page.screenshot({path:process.env.SCREENSHOT_PATH||'/tmp/public-test-320.png',fullPage:true});
 console.log(JSON.stringify({fixtureChecks:'PASS: consent, attribution, hostile text, pagination, deduplication, deletion, malformed/unavailable services, stale view, keyboard',accessibility:results,textEnlargement:'PASS 200% at 320px',reducedMotion:'PASS'},null,2));
 const noJS=await browser.newContext({javaScriptEnabled:false});const staticPage=await noJS.newPage();
 await staticPage.goto(BASE+'/ecosystem/');assert.ok(await staticPage.locator('noscript').isVisible());assert.equal(await staticPage.locator('a[href="https://github.com/ibloud/ibloud.github.io/issues/50"]').count(),1);await noJS.close();
 await browser.close();
})().catch(error=>{console.error(error);process.exit(1);});
