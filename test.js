// Spuštění: node test.js (potřebuje Playwright). Projde hlavní cestu demem na mobilu i počítači.
const{chromium}=require('playwright'),assert=require('assert'),path=require('path');
const DIR=process.argv[2];
(async()=>{const br=await chromium.launch();
await Promise.all([[1280,850],[768,1024],[360,740]].map(async([w,h])=>{const p=await br.newPage({viewport:{width:w,height:h},reducedMotion:'reduce'}),err=[];p.on('pageerror',e=>err.push(e.message));
 await p.goto('file://'+path.join(__dirname,'index.html'));
 const shot=n=>DIR&&p.screenshot({path:`${DIR}/${w}-${n}.png`,fullPage:true}),txt=async()=>(await p.innerText('#main')).replace(/\s/g,' ');
 const c=(a,v)=>p.click(`[data-a="${a}"]${v===undefined?'':`[data-v="${v}"]`}`);
 const wide=async n=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'přetéká '+n+' '+w);
 const nav=async h=>{if(w>1120)await p.click(`#nav a[href="#${h}"]`);else if(await p.locator(`#tabs a[href="#${h}"]`).count())await p.click(`#tabs a[href="#${h}"]`);else{await c('more');await p.click(`dialog [data-v="${h}"]`)}await wide(h)};
 await shot('prehled');await wide('prehled');assert((await txt()).includes('1 věc je po termínu'));
 await p.click('.hero [data-a=order]');await p.click('dialog [data-a=revdone]');await p.fill('#d-z','Uvolněný svod <b>x</b>');await p.click('dialog .p');
 assert((await txt()).includes('Dům je skoro v pořádku'));assert.equal(await p.locator('main b').filter({hasText:/^x$/}).count(),0,'text se nesmí vykreslit jako HTML');
 await nav('byty');await shot('byty');await p.fill('#q','horak');assert.equal(await p.locator('#flist a').count(),1);await p.click('#flist a');await p.fill('#fm','b@example.com');await p.click('form .p');assert(!(await txt()).includes('Pozor'));
 // schůze
 await nav('schuze');await shot('program');await c('tab','sch:pozvanka');await wide('pozvanka');await p.fill('#md','2027-01-20');await p.keyboard.press('Tab');assert((await txt()).includes('nejde použít'));await p.fill('#md','2027-03-25');await p.keyboard.press('Tab');
 await c('tab','sch:prubeh');assert((await txt()).includes('není usnášeníschopné'));await c('demoatt');await c('vm','1');await c('vote','2');await c('vote','4');await c('vote','4');await wide('hlas');await shot('hlasovani');
 const att=[1,2,3,4,6,8,10,11,13,14,16,17,19,20,22,25,26,27,29],AR=[52,74,38,78,61,49],sum=att.reduce((a,n)=>a+AR[(n-1)%6],0);
 assert((await txt()).includes(String(sum-74-78)),'pro');for(let i=0;i<5;i++)await p.click('[data-a=record]');
 await c('tab','sch:zapis');const z=await txt();assert(z.includes(`Pro ${sum-152}, proti 74, zdrželo se 78`));assert(z.includes(`${sum} z 1760`));await wide('zapis');await c('closem');await shot('zapis');
 await nav('dum');await shot('dum');for(const t of['zavady','remeslnici','smlouvy']){await c('tab','dum:'+t);await wide(t)}
 await c('tab','dum:zavady');await p.click('[data-a=fixed]');await p.fill('#d-k','1500');await p.click('dialog .p');
 // zakázka
 await nav('zakazky');await shot('zakazky');await c('zstep','nabidky');await wide('dosle');await shot('dosle');assert(!(await txt()).includes('5 240 000'),'cena vidět před zamčením');for(const k of['zadani','firmy','kriteria']){await c('tab','z1:'+k);await wide(k);await shot('f-'+k)}await p.fill('#w-cena','40');assert((await txt()).includes('musí být 100'));await p.fill('#w-cena','50');await c('lock');
 await p.click('[data-a=ai]');await p.waitForSelector('[data-a=okn]');await wide('nab');await shot('nabidky');for(const k of'ABC')await c('okn',k);
 await c('tab','z1:srovnani');await p.click('[data-a=ai]');await p.waitForSelector('text=Co by pořadí změnilo');await wide('srov');await shot('srovnani');assert((await txt()).includes('Nejvíc bodů má Fasády a okna Demo'));assert((await txt()).replace(/\s/g,' ').includes('5 305 000 Kč'));
 await p.selectOption('#pk','C');await p.check('#ps');await p.click('form[data-f=pick] .p');assert(!(await txt()).includes('Vybrána'));await p.selectOption('#pk','B');await p.click('form[data-f=pick] .p');
 await p.waitForSelector('[data-a=ai]');await p.click('[data-a=ai]');await p.waitForSelector('[data-a=com]');await c('edc','cena');await p.fill('#c-cena','Moje znění');await c('com','cena:a');await c('com','adr:n');assert((await txt()).includes('Navrhujeme: Moje znění'));await wide('sml');await p.setInputFiles('[data-up="1:sml"]',{name:'smlouva-v2.pdf',mimeType:'application/pdf',buffer:Buffer.from('x')});assert((await txt()).includes('smlouva-v2.pdf'));await c('comall');await p.click('details[data-k=ai] summary');{const t=await txt();assert(t.includes('zakázce: zbývá 7 z 10')&&t.includes('zakázce: zbývá 9 z 10')&&t.includes('měsíc: zbývá 4 z 5'),'příděly')}await wide('kontroly');assert(!(await txt()).includes('Zbývá rozhodnout'));await shot('smlouva');
 await nav('zakazky');await c('go','zakazka-2');await p.click('details[data-k=ai] summary');await c('aifull');assert((await txt()).includes('zbývá 0 z 5'));await c('aifull');assert((await txt()).includes('zbývá 10 z 10'));assert(!/USD|\$/.test(await txt()),'cena API nepatří výboru');await shot('kontroly');
 // nová poptávka: soubor, odeslání, příchod nabídek
 await p.setInputFiles('[data-up="2:zad"]',{name:'<b>x</b>.pdf',mimeType:'application/pdf',buffer:Buffer.from('x')});assert((await txt()).includes('<b>x</b>.pdf'));await shot('v-zadani');await p.click('[data-a=ai]');await p.waitForSelector('#qa0');await p.fill('#qa0','Projektant');await wide('v-poptavka');await shot('v-poptavka');await p.click('[data-v="z2:firmy"].p');await wide('v-firmy');await shot('v-firmy');
 await c('addfirm','2');await p.fill('#d-n','Čtvrtá');await p.fill('#d-mail','a@example.com');await p.click('dialog .p');await c('sendbrief','2');assert((await p.innerText('dialog')).replace(/\s/g,' ').includes('Odeslat 4 firmám'));await shot('v-odeslat');await p.click('dialog .p');
 await c('replies','2');await wide('v-nabidky');await shot('v-nabidky');await c('isfirm','2:1');await c('qfirm','2:2');await p.click('dialog .p');assert((await txt()).includes('Odpověď všem firmám'));await p.setInputFiles('[data-up="2:nab"]',{name:'papir.pdf',mimeType:'application/pdf',buffer:Buffer.from('x')});await p.fill('#d-n','Čtvrtá');await p.click('dialog .p');assert((await txt()).includes('přišly 3 nabídky'));assert((await txt()).includes('papir.pdf'));
 await nav('zakazky');await c('newzak','');await p.fill('#d-n','Střecha');await p.fill('#d-cil','Opravit');await p.fill('#d-strop','1000');await p.fill('#d-termin','září');await p.click('dialog .p');await p.waitForSelector('[data-a=nodraft]');await p.click('[data-a=nodraft]');assert((await txt()).includes('strecha@svj.example'));
 // zprávy a peníze
 await nav('zpravy');await wide('zpravy');await shot('zpravy');await c('preview');await p.click('dialog .p');await p.selectOption('#tpl','upominka');await c('preview');assert(!await p.locator('dialog[open]').count(),'hromadná upomínka');
 await nav('penize');await shot('penize');await c('pair','1');await c('approve','1');await p.check('#pod3');await p.check('#pod4');await c('hand');assert((await txt()).includes('Podklady předané'));
 await p.reload();assert((await txt()).includes('Podklady předané'),'stav po obnovení');
 for(const r of['ucetni','vlastnik']){w>1120||await c('more');await p.selectOption(w>1120?'#role':'#role2',r);await wide(r);await shot(r)}
 assert(!(await txt()).includes('dluží'));await p.evaluate(()=>location.hash='byt-7');await p.waitForTimeout(100);assert((await txt()).includes('byt 14'),'vlastník nevidí cizí byt');
 await c('mine');await p.click('dialog .p');await c('report');await p.fill('#d-t','Kape');await p.click('dialog .p');assert((await txt()).includes('Kape'));
 await c('note');await p.fill('#d-t','Chybí nástěnka');await p.click('dialog .p');w>1120||await c('more');await p.selectOption(w>1120?'#role':'#role2','vybor');
 await p.evaluate(()=>location.hash='pruvodce');await p.waitForSelector('#fb0');assert((await txt()).includes('Splněno 6 z 6'));await wide('pruvodce');await shot('pruvodce');await p.fill('#fb0','Odečty');w>1120||await c('more');await p.click(w>1120?'footer [data-a=reset]':'dialog [data-a=reset]');assert.equal(await p.inputValue('#fb0'),'Odečty','reset nesmí smazat připomínky');assert((await txt()).includes('Chybí nástěnka'));assert.deepEqual(err,[]);await p.close();console.log('OK',w)}));
 await br.close()})().catch(e=>{console.error(e);process.exit(1)});
