// ---------- Výpočty (čistý kód, žádná AI) ----------
const D=s=>new Date(s+'T12:00:00Z'), iso=d=>d.toISOString().slice(0,10);
const addD=(s,n)=>{const d=D(s);d.setUTCDate(d.getUTCDate()+n);return iso(d)};
// 31. 1. + 1 měsíc je 28. 2., ne 3. 3.
const addM=(s,n)=>{const d=D(s),day=d.getUTCDate();d.setUTCDate(1);d.setUTCMonth(d.getUTCMonth()+n);d.setUTCDate(Math.min(day,new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate()));return iso(d)};
const days=(a,b)=>Math.round((D(b)-D(a))/864e5);
const cz=s=>{const d=D(s);return d.getUTCDate()+'.\u00a0'+(d.getUTCMonth()+1)+'.\u00a0'+d.getUTCFullYear()};
const kc=n=>Math.round(n).toLocaleString('cs-CZ')+'\u00a0Kč', num=(n,p=1)=>n.toFixed(p).replace('.',',');
const pl=(n,a,b,c)=>n+'\u00a0'+(n===1?a:n>1&&n<5?b:c);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
// Co se liší podle typu domu. W(pro SVJ i obojí, pro družstvo)
const bd=()=>S.typ==='bd', coopOn=()=>S.typ!=='svj', W=(a,b)=>bd()?b:a, HN=()=>W('SVJ','Bytové družstvo')+' Lipová 12', INV=()=>W(30,15);
const coop=f=>bd()||S.typ==='oboji'&&f.n<=12, block=n=>S.typ==='oboji'&&n<=12?S.flats.filter(coop).map(f=>f.n):[+n], me=()=>S.role==='najemce'?5:14;
const byMail=f=>f.mail&&(S.msg.tpl!=='pozvanka'||!bd()||f.sou);
const AREA=AREAS.reduce((a,b)=>a+b)*5;
const flat=n=>S.flats[n-1], due=f=>f.area*34+f.pers*890;
// SVJ hlasuje podle podílů, v družstvu má každý člen jeden hlas (§ 755 ZOK)
const tot=()=>W(AREA,S.flats.length), votes=ns=>W(ns.reduce((a,n)=>a+flat(n).area,0),ns.length);
const present=()=>S.flats.filter(f=>S.m.att[f.n]).map(f=>f.n);
const quorum=()=>votes(present())*2>tot();
function tally(it){const v=S.m.votes[it.id]||{},p=present(),proti=votes(p.filter(n=>v[n]===1)),zdr=votes(p.filter(n=>v[n]===2)),pres=votes(p),pro=pres-proti-zdr,base=it.maj==='v'?tot():pres;return{pro,proti,zdr,pres,base,ok:pro*2>base}}
const full=o=>o.cena+o.miss.reduce((a,m)=>a+m[1],0);
function score(offs=OFF,w=S.wgt){
 const a=Object.entries(offs),min=f=>Math.min(...a.map(([,o])=>f(o))),max=f=>Math.max(...a.map(([,o])=>f(o)));
 const pc=min(full),z=max(o=>o.zaruka),r=max(o=>o.ref),t=min(o=>o.termin);
 return a.map(([k,o])=>{const p={cena:pc/full(o),zaruka:o.zaruka/z,ref:o.ref/r,termin:t/o.termin,platby:Math.max(0,1-o.zal/50)};
  const pts=Object.fromEntries(Object.keys(w).map(c=>[c,p[c]*w[c]]));return{k,o,pts,sum:Object.values(pts).reduce((x,y)=>x+y)}}).sort((x,y)=>y.sum-x.sum)}
// O kolik by musela druhá nabídka zlevnit, aby vyhrála (po 10 000 Kč)
function flip(){const[a,b]=score();for(let c=b.o.cena-1e4;c>0;c-=1e4){const r=score({...OFF,[b.k]:{...b.o,cena:c}});if(r[0].k===b.k)return b.o.cena-c}return 0}
// Dva příděly: m = kontroly v měsíčním předplatném, nab a sml = k jednomu výběrovému řízení. Cenu volání AI vidí provozovatel, ne zákazník.
const LIM={m:5,nab:10,sml:10}, left=(k,z)=>S.ai.full?0:LIM[k]-S.ai.log.reduce((a,l)=>a+(l.k===k&&l.z==z?l.n:0),0);
const kon=(k,n)=>k==='nab'?pl(n,'nabídka','nabídky','nabídek'):pl(n,'kontrola','kontroly','kontrol');
const spent='Vyčerpané kontroly můžete dokoupit, měsíční se obnoví 1. 2. 2027. Zbytek aplikace běží dál.';
const aiBlock=c=>{const[k,n,z]=c.split(':');return k&&n>left(k,z)?`Na tuto úlohu už příděl nestačí. ${spent}`:''};
const next=r=>addM(r.last,r.m);
const canInvite=()=>days(TODAY,S.m.date)>=INV();
function tasks(){
 const L=[],add=(d,t,x,l,a,v)=>L.push({d,t,x,l,a,v});
 S.rev.forEach(r=>{if(days(TODAY,next(r))<=60)add(next(r),r.n,'Poslední zpráva je z '+cz(r.last)+'.','Vyřešit','order',r.id)});
 S.fault.filter(f=>f.st==='nová').forEach(f=>add(addD(f.d,14),'Závada: '+f.t,f.kde+', nahlášeno '+cz(f.d)+'.','Přiřadit','assign',f.id));
 if(!S.sent.some(s=>s.k==='novorocni'))add('2027-01-08','Novoroční zpráva do domu','Text je připravený, zbývá ho přečíst a odeslat.','Otevřít','tpl','novorocni');
 if(!S.handed)add('2027-01-15','Podklady pro účetní závěrku','Hotovo '+S.pod.filter(p=>p.ok).length+' z '+S.pod.length+'. Čeká na ně účetní Alena Číselná.','Otevřít','go','penize');
 if(!S.ask.a)add('2027-01-11','Účetní se ptá na fakturu',S.ask.q,'Odpovědět','answer');
 if(S.unm.length)add('2027-01-10',pl(S.unm.length,'platba bez přiřazeného bytu','platby bez přiřazeného bytu','plateb bez přiřazeného bytu'),'Chybí variabilní symbol, aplikace navrhne byt podle jména a částky.','Přiřadit','go','penize');
 if(!S.smlOk)add('2027-01-31','Smlouva na úklid: prodloužit, nebo vypovědět?',S.smlouvy[0].x,'Rozhodnout','contract');
 if(!S.m.sent)add(addD(S.m.date,-INV()),'Pozvánka na '+W('shromáždění','členskou schůzi'),'Schůze je '+cz(S.m.date)+', pozvánka musí odejít '+INV()+' dní předem.','Připravit','sch','pozvanka');
 else if(bd()&&!S.m.desk)add(addD(S.m.date,-15),'Vyvěsit pozvánku na informační desku','Samotný e-mail ani nástěnka v aplikaci podle zákona nestačí.','Už visí','desk');
 if(coopOn()){
  waiting().forEach(p=>add(reqDue(p),'Rozhodnout o podnájmu bytu '+p.byt,flat(p.byt).o+' žádá o podnájem '+(p.cast?'části bytu':'celého bytu')+'.','Posoudit','go','podnajem-'+p.id));
  S.flats.filter(f=>coop(f)&&!f.ok).forEach(f=>add(f.od||'2027-01-31','Nájemní smlouva pro byt '+f.n,f.o+' ji zatím nemá podepsanou.','Připravit','go','najem-'+f.n))}
 if(!S.pick)add('2027-02-12','Vybrat firmu na fasádu a okna',S.lock?'Kritéria jsou zamčená, nabídky se dají porovnat.':'Přišly tři nabídky. Nejdřív se zamknou kritéria.','Porovnat','go','zakazka-1');
 S.zak.forEach(z=>z.firms.forEach(f=>{if(f.st==='?'||f.st==='q')add('2027-01-08',f.st==='q'?'Dotaz firmy: '+z.n:'E-mail k zařazení: '+z.n,f.n+(f.st==='q'?' se ptá na doplnění poptávky.':' nejspíš poslala nabídku na jinou adresu.'),'Otevřít','go','zakazka-'+z.id)}));
 add('2027-02-28','Informace o spotřebě za leden','Dům má dálkové odečty, lidé v domě ji mají dostat do konce února.','','');
 add('2027-04-30','Vyúčtování služeb za rok 2026','Připraví účetní, lidé v domě ho musí dostat do 30. 4.','','');
 S.extra.forEach(e=>add(e.d,e.t,'Úkol z usnesení schůze.','',''));
 return L.sort((a,b)=>a.d<b.d?-1:1)}
function invite(){const m=S.m;return`Vážení ${W('vlastníci','členové družstva')},

${W('výbor SVJ Lipová 12 svolává shromáždění vlastníků','představenstvo družstva svolává členskou schůzi')}.${bd()?`

${CO.n}, sídlo ${CO.adr}`:''}

Kdy: ${cz(m.date)} v ${m.time}
Kde: ${m.place}

Program a návrhy usnesení:
${m.items.map((i,x)=>`${x+1}. ${i.t}\n   ${i.u}`).join('\n')}

Podklady najdete v aplikaci v části Dokumenty, na papíře jsou k nahlédnutí u předsedkyně ${W('výboru','představenstva')} v bytě 1.
Nemůžete přijít? Pověřte někoho plnou mocí.

${W('Výbor','Představenstvo')}, ${HN()}`}
const pct=(a,b)=>num(b?a/b*100:0)+' %';
function minutes(){const m=S.m,p=present(),names=k=>S.flats.filter(f=>m.att[f.n]===k).map(f=>f.n).join(', ')||'nikdo';
 return`${W('ZÁPIS ZE SHROMÁŽDĚNÍ VLASTNÍKŮ','ZÁPIS Z ČLENSKÉ SCHŮZE')}
${HN()}

Datum a místo: ${cz(m.date)}, ${m.time}, ${m.place}
Svolal: ${W('výbor SVJ','představenstvo družstva')}${m.sent?', pozvánka odeslána '+cz(m.sent):', pozvánka zatím neodešla'}

Osobně přítomné byty: ${names(1)}
Byty zastoupené plnou mocí: ${names(2)}
Přítomno ${votes(p)} z ${tot()} hlasů, tedy ${pct(votes(p),tot())}. ${W('Shromáždění','Členská schůze')} ${quorum()?'je':'není'} ${W('usnášeníschopné','usnášeníschopná')}.
${{bd:'Každý člen má jeden hlas, společní členové manželé mají jeden dohromady.',svj:'Hlasuje se podle podílů.',oboji:'Hlasuje se podle podílů. Za byty 1 až 12 hlasuje bytové družstvo jako jejich vlastník.'}[S.typ]}

${m.items.map((i,x)=>{const r=m.done[i.id];return`${x+1}. ${i.t}
Návrh: ${i.u}
${r?`Pro ${r.pro}, proti ${r.proti}, zdrželo se ${r.zdr}. Potřebná většina ${i.maj==='v'?'všech hlasů v domě':'přítomných hlasů'}: ${pct(r.pro,r.base)}.
Usnesení ${r.ok?'BYLO přijato':'NEBYLO přijato'}.`:'O bodu se nehlasovalo.'}`}).join('\n\n')}
${m.note?'\nPoznámky z jednání: '+m.note+'\n':''}
Zapsal: ____________________     Předsedající: ____________________
Příloha: prezenční listina a plné moci`}
function tplText(k){const f=S.msg.to==='all'?null:flat(+S.msg.to),sig='\n\n'+W('Výbor','Představenstvo')+', '+HN();return({
 novorocni:['Co se v domě povedlo a co nás čeká v roce 2027',`Dobrý den, sousedé,

přejeme vám klidný rok 2027 a posíláme krátký přehled.

Co se loni povedlo:
• vyměnili jsme osvětlení ve sklepě za úsporné,
• vyčistili jsme okapy a opravili ventil u stoupačky,
• dům přešel na dálkové odečty tepla a teplé vody.

Co nás čeká letos:
• ${W('shromáždění vlastníků','členská schůze')} ${cz(S.m.date)},
• výběr firmy na novou fasádu a okna,
• vyúčtování služeb do 30. dubna.

Když se něco rozbije, nahlaste to v aplikaci. Při havárii volejte havarijní službu, číslo je na nástěnce v přízemí.

Změnil se vám telefon, e-mail nebo počet lidí v bytě? Dejte nám prosím vědět.`+sig],
 pozvanka:['Pozvánka na '+W('shromáždění','členskou schůzi')+' '+cz(S.m.date),invite()],
 kontakty:['Zkontrolujte si prosím kontakty',`Dobrý den,

prosíme o kontrolu telefonu, e-mailu a počtu osob v bytě. Najdete je v aplikaci pod tlačítkem Moje údaje, případně nám změnu vhoďte do schránky v přízemí.`+sig],
 odstavka:['Odstávka vody ve čtvrtek 14. ledna',`Dobrý den,

ve čtvrtek 14. 1. 2027 od 8:00 do 12:00 nepoteče v celém domě voda. Instalatér vymění ventil u stoupačky. Připravte si prosím zásobu a zkontrolujte, že máte zavřené kohoutky.`+sig],
 odecty:['Kontrola měřidel v bytech 20. ledna',`Dobrý den,

ve středu 20. 1. 2027 od 16:00 do 19:00 projde byty technik a zkontroluje měřidla. Nebudete doma? Domluvte se prosím se sousedem nebo s ${W('výborem','představenstvem')} na náhradním termínu.`+sig],
 upominka:['Připomenutí platby záloh',f?`Dobrý den,

u bytu ${f.n} evidujeme k ${cz(TODAY)} nezaplacené zálohy ve výši ${kc(f.debt*due(f))}. Prosíme o úhradu do 14 dnů. Pokud jste už platili, dejte nám vědět, platbu dohledáme.`+sig:'Vyberte konkrétní byt. Upomínka se nikdy neposílá hromadně.'],
 zapis:['Zápis ze schůze '+cz(S.m.date),minutes()]})[k]}
function comments(){const o=OFF[S.pick||'B'],L=[
 {id:'cena',c:2,z:'nepodepisovat',t:'Cena je o 180 000 Kč vyšší než v nabídce',n:`Celková cena díla je ${kc(o.cena)} včetně DPH a je nejvýše přípustná.`},
 {id:'zal',c:3,z:'nepodepisovat',t:`Záloha ${o.zal+20} %, v nabídce ${o.zal?o.zal+' %':'žádná záloha nebyla'}`,n:o.zal?`Objednatel uhradí zálohu ${o.zal} % proti bankovní záruce.`:'Zhotovitel fakturuje měsíčně skutečně provedené práce. Záloha se neposkytuje.'},
 {id:'zadr',c:3,z:'vyjednat',t:'Chybí zádržné',n:'Z každé faktury se zadrží 10 %. Polovina se uvolní po odstranění vad, polovina po uplynutí záruky.'},
 {id:'vice',c:4,z:'vyjednat',t:'Vícepráce se dají účtovat bez vašeho souhlasu',n:'Vícepráce se provedou jen na základě písemného dodatku podepsaného oběma stranami předem.'},
 {id:'zaruka',c:5,z:'nepodepisovat',t:`Záruka ${o.zaruka-24} měsíců místo nabízených ${o.zaruka}`,n:`Záruka na celé dílo je ${o.zaruka} měsíců od podpisu protokolu o předání bez vad.`},
 {id:'pokuta',c:6,z:'vyjednat',t:'Pokuty jsou nevyvážené',n:'Pokuta za prodlení je pro obě strany 0,05 % z ceny díla za každý započatý den.'},
 {id:'vop',c:7,z:'vyjednat',t:'Smlouva odkazuje na podmínky, které firma nepřiložila',n:'Všeobecné obchodní podmínky zhotovitele se na tuto smlouvu nepoužijí.'},
 {id:'adr',c:1,z:'drobnost',t:'Překlep v adrese domu',n:'Místo plnění: Lipová 12, Vzorov.'}];
 if(o.miss.length)L.unshift({id:'miss',c:2,z:'nepodepisovat',t:'V ceně pořád chybí '+o.miss.map(m=>m[0].toLowerCase()).join(' a '),n:'Cena zahrnuje i '+o.miss.map(m=>m[0].toLowerCase()).join(' a ')+'.'});return L}
function clauses(){const o=OFF[S.pick||'B'];return[['Předmět díla','Zateplení fasády a výměna oken domu Lipová 21, Vzorov.'],['Cena',`Cena díla činí ${kc(o.cena+180000)} včetně DPH.`],['Platby',`Objednatel uhradí zálohu ${o.zal+20} % do 5 dnů od podpisu. Zbytek je splatný po dokončení.`],['Vícepráce','Zhotovitel je oprávněn provést nezbytné vícepráce a vyúčtovat je podle svého ceníku.'],['Záruka',`Zhotovitel poskytuje záruku ${o.zaruka-24} měsíců.`],['Smluvní pokuty','Při prodlení objednatele činí pokuta 0,5 % denně, při prodlení zhotovitele 0,01 % denně.'],['Závěrečná ustanovení','Neupravené vztahy se řídí všeobecnými obchodními podmínkami zhotovitele.']]}
