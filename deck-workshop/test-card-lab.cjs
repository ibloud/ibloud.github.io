'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
function fixture(file){
 const source=fs.readFileSync(path.join(__dirname,file),'utf8');
 const elements=new Map();
 class El{constructor(id=''){this.id=id;this.value='';this.children=[];this.attrs={};this.listeners={};this.hidden=false;this.textContent='';}
 setAttribute(k,v){this.attrs[k]=v}addEventListener(k,v){this.listeners[k]=v}append(...xs){this.children.push(...xs)}replaceChildren(...xs){this.children=xs}focus(){document.activeElement=this}click(){this.listeners.click?.({target:this})}}
 const get=id=>{if(!elements.has(id))elements.set(id,new El(id));return elements.get(id)};
 const tabs=[get('tab-sealed'),get('tab-violet')];
 const document={getElementById:get,createElement:()=>new El(),querySelectorAll:()=>tabs,activeElement:null};
 const ctx=vm.createContext({document,confirm:()=>true});
 const code=source.match(/<script>\s*const cards=([\s\S]+?)<\/script>/)[0].replace(/^<script>/,'').replace(/<\/script>$/,'');
 vm.runInContext(code,ctx);
 return {get,tabs,document,run:s=>vm.runInContext(s,ctx),click:id=>get(id).click()};
}
test('a 52-card reference never duplicates a card across draw, hand and discard',()=>{
 const f=fixture('card-lab.html'), state=()=>JSON.parse(f.run('JSON.stringify([deck,hand,discard].map(x=>x.map(c=>c.id)))'));
 assert.equal(f.get('drawCount').textContent,0);f.click('addFiltered');assert.equal(state()[0].length,52);
 f.click('draw');const id=state()[1][0];f.run('selected.add(hand[0].id)');f.click('addSelected');assert.equal(state()[0].length,51);
 f.get('hand').children[0].click();f.click('discardSelected');assert.deepEqual(state()[2],[id]);f.click('addFiltered');assert.equal(state()[0].length,51);
 f.click('returnDiscard');assert.equal(state()[0].length,52);assert.equal(new Set(state().flat()).size,52);
 f.click('clearDeck');assert.deepEqual(state(),[[],[],[]]);f.click('reset');assert.equal(state()[0].length,52);
});
test('card selection retains focus and tabs support arrow, Home and End',()=>{
 const f=fixture('card-lab.html');const c=f.get('catalogue').children[0];c.focus();c.click();assert.equal(c.attrs['aria-pressed'],'true');assert.equal(f.document.activeElement,c);assert.equal(f.get('catalogue').children[0],c);
 f.tabs[0].listeners.keydown({key:'End',preventDefault(){}});assert.equal(f.tabs[1].attrs['aria-selected'],'true');assert.equal(f.tabs[0].tabIndex,-1);assert.equal(f.get('sealed').hidden,true);
 f.tabs[1].listeners.keydown({key:'Home',preventDefault(){}});assert.equal(f.tabs[0].attrs['aria-selected'],'true');assert.equal(f.get('violet').hidden,true);
});

test('quick start and tabletop controls reflect available actions',()=>{const f=fixture('card-lab.html');assert.equal(f.get('draw').disabled,true);f.click('quickStart');assert.equal(f.get('drawCount').textContent,52);assert.equal(f.get('draw').disabled,false);assert.equal(f.document.activeElement,f.get('draw'));f.click('draw');assert.equal(f.get('handCount').textContent,1);assert.equal(f.get('discardSelected').disabled,true);f.get('hand').children[0].click();assert.equal(f.get('discardSelected').disabled,false);f.click('discardSelected');assert.equal(f.get('returnDiscard').disabled,false);f.click('returnDiscard');assert.equal(f.get('returnDiscard').disabled,true);f.click('openBuilder');assert.equal(f.get('builder').open,true);assert.equal(f.document.activeElement,f.get('search'));});
