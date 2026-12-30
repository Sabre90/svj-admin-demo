// ---------- Bytové družstvo, nástěnka a zákony ----------
const CO={n:'Bytové družstvo Lipová 12',adr:'Lipová 12, Vzorov',ico:'00000000 (ukázkové)',za:'Jana Nováková, předsedkyně představenstva'};
const TYP={bd:['Bytové družstvo','Byty patří družstvu, členové je mají v nájmu.'],svj:['SVJ','Každý byt má svého vlastníka.'],oboji:['Obojí','SVJ, ve kterém družstvo vlastní část bytů. V ukázce byty 1 až 12.']};
const typPick=()=>`<div class="typ" style="grid-column:1/-1"><span>Dům je</span><div class="seg">${Object.entries(TYP).map(([k,[l]])=>`<button data-a="typ" data-v="${k}" aria-pressed="${S.typ===k}">${l}</button>`).join('')}</div><a href="#typ">V čem se liší</a></div>`;
const bytTabs=k=>coopOn()?`<div class="tabs">${[['byty','Kontakty'],['smlouvy','Nájemní smlouvy'],['podnajmy','Podnájmy']].map(([v,l])=>`<button class="b" data-a="go" data-v="${v}" aria-pressed="${k===v}">${l}</button>`).join('')}</div>`:'';

// Zákony: vlastními slovy, k tomu odkaz na znění. OZ = občanský zákoník, ZOK = zákon o obchodních korporacích.
const PP='https://www.pracepropravniky.cz/zakony/obcansky-zakonik-novy/paragraf-', NB='https://www.podnikatel.cz/zakony/novy-obcansky-zakonik/f4586018/', BD='https://businesscenter.podnikatel.cz/pravo/zakony/obchodni-korporace/f4592019/', CS='https://businesscenter.podnikatel.cz/pravo/zakony/obchodni-korporace/f4591664/';
const LAW={
 oz1206:['Kdy se shromáždění SVJ může usnášet','Musí být přítomna většina všech hlasů. Rozhoduje většina přítomných, pokud stanovy nebo zákon nežádají víc.',PP+1206],
 oz1207:['Svolání shromáždění SVJ','Výbor svolá shromáždění aspoň jednou ročně. Podklady k programu přiloží, nebo umožní se s nimi včas seznámit.',PP+1207],
 oz1208:['O čem rozhoduje shromáždění SVJ','Například o stanovách, volbě výboru, rozpočtu, závěrce, příspěvcích a o opravách nad částku z prováděcího předpisu nebo stanov.',PP+1208],
 oz1210:['Náhradní shromáždění SVJ','Když ho stanovy připouštějí, stačí přítomnost aspoň 40 % všech hlasů.',PP+1210],
 oz2235:['Ochrana nájemce bytu','K ujednáním, která zkracují práva nájemce podle pravidel o nájmu bytu, se nepřihlíží.',NB],
 oz2237:['Písemná smlouva','Nájemní smlouva na byt musí být písemná.',NB],
 oz2240:['Nájem družstevního bytu','Podmínky smlouvy i práva a povinnosti nájemce a družstva určuje zákon o obchodních korporacích a stanovy družstva.',PP+2240],
 oz2251:['Kdy se platí nájemné','Předem na každý měsíc, nejpozději pátý den, pokud se strany nedohodnou na pozdějším dni. Spolu s ním se platí zálohy na služby.',NB],
 oz2272:['Kdo v bytě bydlí','Nového člena domácnosti nájemce oznámí bez zbytečného odkladu, nejpozději do dvou měsíců.',NB],
 oz2274:['Podnájem části bytu','Nájemce, který v bytě sám trvale bydlí, může dát část bytu do podnájmu i bez souhlasu. U družstva mohou podmínky upravit stanovy.',PP+2274],
 oz2275:['Souhlas s podnájmem','Když nájemce v bytě trvale nebydlí, potřebuje souhlas pronajímatele. Žádost i souhlas jsou písemné. Bez odpovědi do měsíce se souhlas považuje za daný, pokud nebyl podnájem zakázaný.',PP+2275],
 oz2276:['Podnájem bez souhlasu','Podnájem v rozporu s pravidly je hrubé porušení povinnosti nájemce.','https://businesscenter.podnikatel.cz/pravo/zakony/obcansky-zakonik/f4586140/'],
 zok636:['Pozvánka na členskou schůzi','Nejméně 15 dnů předem se vyvěsí na informační desce družstva a zároveň pošle členům. E-mailem jen tomu, kdo s tím souhlasil.','https://businesscenter.podnikatel.cz/pravo/zakony/obchodni-korporace/f4591670/'],
 zok644:['Kdy se členská schůze může usnášet','Musí být přítomna většina všech členů, kteří mají většinu všech hlasů, pokud zákon nebo stanovy nežádají víc.',CS],
 zok656:['O čem rozhoduje členská schůze','Například o stanovách, volbě představenstva a kontrolní komise, závěrce a o rozdělení zisku nebo úhradě ztráty.',CS],
 zok659:['Zápis z členské schůze','Vyhotoví se do 15 dnů od schůze.',CS],
 zok755:['Jeden člen, jeden hlas','V bytovém družstvu má každý člen jeden hlas. Manželé jako společní členové mají jeden hlas dohromady.',BD],
 zok731:['Co musí být ve stanovách','Podmínky, za kterých má člen právo na nájemní smlouvu, a podrobnější práva a povinnosti spojené s bytem.',BD],
 zok734:['Konec členství a nájmu','Nájem je spojený s členstvím. Zánikem členství zaniká i nájem, pokud podíl nepřejde na někoho jiného.',BD],
 zok741:['Která pravidla platí pro družstevní nájem','Pravidla občanského zákoníku o nájmu a k nim stanovy, pokud zákon o obchodních korporacích neurčí jinak.',BD],
 zok742:['Smlouva na dobu neurčitou','Právo na ni má člen, který splnil podmínky a splatil další členský vklad, nebo ho splatil jeho předchůdce.',BD],
 zok744:['Co smí být v nájemném','Člen platí jen účelně vynaložené náklady na správu bytů, opravy a příspěvek do fondu oprav. Drobné opravy vymezí stanovy.',BD]};
const par=k=>'§ '+k.replace(/\D/g,''), law=k=>k[0]==='o'?'občanského zákoníku':'zákona o obchodních korporacích';
const laws=(...k)=>`<div class="laws"><span>Co říká zákon:</span>${k.map(x=>`<button data-a="law" data-v="${x}" aria-label="${par(x)} ${law(x)}, ${LAW[x][0]}">${par(x)} ${x[0]==='o'?'OZ':'ZOK'}</button>`).join('')}</div>`;

// Vzor nájemní smlouvy. Proměnné jsou ve dvojitých složených závorkách.
const VARS={'jméno nájemce':'evidence','datum narození':'evidence','bydliště nájemce':'evidence','číslo bytu':'evidence','podlaží':'evidence','dispozice':'evidence','výměra bytu':'evidence','příslušenství':'evidence','počet osob':'evidence','nájemné':'výpočet','zálohy na služby':'výpočet','den splatnosti':'nastavení','začátek nájmu':'ručně','datum podpisu':'ručně','družstvo':'nastavení','IČO':'nastavení','sídlo':'nastavení','zastoupené':'nastavení'};
const TPL0=`SMLOUVA O NÁJMU DRUŽSTEVNÍHO BYTU
podle § 2235 a následujících občanského zákoníku a § 741 a následujících zákona o obchodních korporacích

Pronajímatel: {{družstvo}}, IČO {{IČO}}, sídlo {{sídlo}}, zastoupené: {{zastoupené}}
Nájemce: {{jméno nájemce}}, datum narození {{datum narození}}, bydliště {{bydliště nájemce}}

1. Byt
Pronajímatel přenechává nájemci, který je členem družstva, do nájmu byt č. {{číslo bytu}} v domě {{sídlo}}. Byt má dispozici {{dispozice}}, výměru {{výměra bytu}} m², je v {{podlaží}}. patře a patří k němu {{příslušenství}}. Slouží k bydlení nájemce a členů jeho domácnosti.

2. Doba nájmu
Nájem začíná {{začátek nájmu}} a sjednává se na dobu neurčitou. Nájemce splnil podmínky stanov pro uzavření této smlouvy.

3. Nájemné a služby
Nájemné je {{nájemné}} Kč měsíčně. Kryje jen účelně vynaložené náklady družstva na správu bytů včetně oprav a příspěvku do fondu oprav. Zálohy na služby jsou {{zálohy na služby}} Kč měsíčně. Obojí se platí předem, vždy do {{den splatnosti}}. dne v měsíci. Seznam služeb a způsob rozúčtování jsou v příloze.

4. Údržba a opravy
Nájemce provádí a hradí běžnou údržbu a drobné opravy v rozsahu, který určují stanovy. Ostatní opravy zajišťuje družstvo.

5. Osoby v bytě
Při podpisu bude v bytě bydlet osob: {{počet osob}}. Změnu nájemce oznámí bez zbytečného odkladu, nejpozději do dvou měsíců.

6. Podnájem
Podmínky podnájmu určují stanovy. Neurčují-li nic jiného, potřebuje nájemce, který v bytě trvale nebydlí, předchozí písemný souhlas družstva.

7. Skončení nájmu
Nájem skončí zejména se zánikem členství nájemce v družstvu, pokud družstevní podíl nepřejde na jinou osobu.

8. Závěrečná ustanovení
Co smlouva neupravuje, řídí se zákonem o obchodních korporacích, stanovami družstva a občanským zákoníkem. Smlouva má dvě vyhotovení, každá strana dostane jedno. Přílohou je předávací protokol a seznam služeb.

Ve Vzorově dne {{datum podpisu}}

____________________          ____________________
za pronajímatele              nájemce`;
const cvars=n=>{const f=flat(n);return{'družstvo':CO.n,'IČO':CO.ico,'sídlo':CO.adr,'zastoupené':CO.za,'jméno nájemce':f.o,'datum narození':f.nar?cz(f.nar):'','bydliště nájemce':'Lipová 12, Vzorov','číslo bytu':f.n,'podlaží':f.fl,'dispozice':f.typ,'výměra bytu':f.area,'příslušenství':'sklep č. '+f.n,'počet osob':f.pers,'nájemné':f.area*34,'zálohy na služby':f.pers*890,'den splatnosti':5,'začátek nájmu':f.od?cz(f.od):'','datum podpisu':f.ok?cz(f.ok):'',...f.v}};
const holes=(t,n)=>{const v=cvars(n);return[...new Set([...t.matchAll(/\{\{(.*?)\}\}/g)].map(m=>m[1].trim()))].filter(k=>String(v[k]??'').trim()==='')};
const fill=(t,n,html)=>{const v=cvars(n);return(html?esc(t):t).replace(/\{\{(.*?)\}\}/g,(m,k)=>{const x=String(v[k.trim()]??'').trim();return html?(x?`<mark>${esc(x)}</mark>`:`<mark class="no">doplnit: ${k.trim()}</mark>`):x||'__________'})};
const najLead=n=>{const f=flat(n),H=f.ok?[]:holes(S.co.tpl,n),bad=H.filter(k=>!(k in VARS));return f.ok?`Podepsaná ${cz(f.ok)}.`:bad.length?`Vzor obsahuje neznámý údaj: ${bad.map(esc).join(', ')}. Opravte ho ve vzoru.`:H.length?`Zbývá doplnit: ${H.map(esc).join(', ')}.`:'Všechno je vyplněné, můžete ji vytisknout a podepsat.'};
const unk=()=>{const un=[...new Set([...S.co.tpl.matchAll(/\{\{(.*?)\}\}/g)].map(m=>m[1].trim()))].filter(k=>!(k in VARS));return un.length?`<div class="warn">Neznámý údaj ve vzoru: ${un.map(esc).join(', ')}.</div>`:''};
const cText=n=>{const f=flat(n);return f.txt||fill(f.ok?TPL0:S.co.tpl,n)};

// Podnájem: žádost a rozhodnutí
const REQ={who:'jméno nájemce',byt:'číslo bytu',co:'celý byt / část bytu',kdo:'jméno podnájemce',nar:'datum narození',byd:'bydliště',od:'datum',do:'datum',pers:'počet',duvod:'důvod'};
const reqText=p=>{const f=p?flat(p.byt):{},g=(k,x)=>p?x:`[${REQ[k]}]`;return`ŽÁDOST O SOUHLAS S PODNÁJMEM DRUŽSTEVNÍHO BYTU

Komu: ${CO.n}, ${CO.adr}
Žadatel (nájemce): ${g('who',f.o)}, byt č. ${g('byt',f.n)}

Žádám o souhlas, abych dal(a) do podnájmu: ${g('co',p?.cast?'část bytu':'celý byt')}.
V bytě po dobu podnájmu trvale ${p?(p.bydli?'bydlím':'nebydlím'):'[bydlím / nebydlím]'}.

Podnájemce: ${g('kdo',p?.kdo)}
Datum narození: ${g('nar',p&&cz(p.nar))}
Dosavadní bydliště: ${g('byd',p?.byd)}
Počet osob, které budou byt užívat: ${g('pers',p?.pers)}
Doba podnájmu: od ${g('od',p&&cz(p.od))} do ${g('do',p&&cz(p.do))}
Důvod: ${g('duvod',p?.duvod)}

Beru na vědomí, že za nájemné, služby a chování podnájemce dál odpovídám družstvu já. Podnájem skončí nejpozději s mým nájmem.

Datum: ${p?cz(p.d):'____________________'}
Podpis: ____________________`};
const decText=p=>{const f=flat(p.byt);return`ROZHODNUTÍ O ŽÁDOSTI O PODNÁJEM

${CO.n}, ${CO.adr}
Nájemce: ${f.o}, byt č. ${f.n}
Žádost ze dne: ${cz(p.d)}

Představenstvo družstva ${p.st==='ano'?`SOUHLASÍ s podnájmem bytu (${p.cast?'část bytu':'celý byt'}) pro: ${p.kdo}, od ${cz(p.od)} do ${cz(p.do)}, počet osob: ${p.pers}.`:`NESOUHLASÍ s podnájmem bytu pro: ${p.kdo}.`}
${p.x?`\n${p.st==='ano'?'Podmínky':'Důvod'}: ${p.x}\n`:''}
Datum: ${cz(p.dd)}
Za družstvo: ${CO.za}
Podpis: ____________________`};
const reqDue=p=>addM(p.d,1), waiting=()=>S.co.pod.filter(p=>!p.st).sort((a,b)=>a.d<b.d?-1:1);
const reqSt=p=>p.st==='ano'?'<span class="grn">Povoleno</span>':p.st==='ne'?'<span class="red">Zamítnuto</span>':'<span class="amb">Čeká na rozhodnutí</span>';
const checks=p=>{const f=flat(p.byt);return[[!!f.ok,f.ok?'Nájemce má podepsanou nájemní smlouvu.':'Nájemce nemá podepsanou nájemní smlouvu.'],[!f.debt,f.debt?`Nájemce dluží ${kc(f.debt*due(f))}.`:'Nájemce nic nedluží.'],[p.do>p.od,'Podnájem má jasný začátek a konec.'],[p.pers<=Math.ceil(f.area/15),`Na ${f.area} m² má bydlet ${pl(p.pers,'osoba','osoby','osob')}.`]]};
const DOCS={sml:n=>cText(n),zad:id=>reqText(S.co.pod.find(p=>p.id==id)),vzor:()=>reqText(),roz:id=>decText(S.co.pod.find(p=>p.id==id)),nast:id=>{const x=S.nast.find(x=>x.id==id);return x.t+'\n\n'+x.x+'\n\nVyvěšeno '+cz(x.d)+', platí do '+cz(x.till)}};
const docBar=(k,extra='')=>`<div class="bar">${b('Vytisknout nebo uložit PDF','pdoc',k)}${b('Kopírovat text','cdoc',k)}${extra}</div>`;
const myReq=()=>{const L=S.co.pod.filter(p=>p.byt===me());return L.length?`<h2>Moje žádosti o podnájem</h2>${L.map(p=>row(`<h3>Podnájem pro: ${esc(p.kdo)}</h3>`,`Podáno ${cz(p.d)}. ${p.st?esc(p.x):'Družstvo má odpovědět do '+cz(reqDue(p))+'.'}`,reqSt(p)+(p.st?b('Zobrazit rozhodnutí','mydec',p.id):''))).join('')}${laws('oz2274','oz2275','oz2276')}`:''};

// Nástěnka
const KAT={dul:'Důležité',ods:'Odstávka',sch:'Schůze',sou:'Od sousedů'}, board=()=>S.role==='vybor';
const posts=()=>S.nast.filter(x=>!x.st&&x.till>=TODAY).sort((a,b)=>(b.pin||0)-(a.pin||0)||(a.d<b.d?1:-1));
const post=x=>`<article class="lst ${x.k}"><span>${KAT[x.k]}${x.pin?', připnuto':''}</span><h3>${esc(x.t)}</h3><p>${esc(x.x)}</p><small>${x.by?esc(x.by)+', v':'V'}yvěšeno ${cz(x.d)}, zmizí po ${cz(x.till)}</small>${board()?`<div class="bar">${b('Vytisknout','pdoc','nast:'+x.id,'q')}${b(x.pin?'Odepnout':'Připnout','pin',x.id,'q')}${b('Sundat','unpost',x.id,'q')}</div>`:''}</article>`;

Object.assign(V,{
typ(){const R=[['Kdo dům řídí','Členská schůze volí představenstvo a kontrolní komisi. V menším družstvu mohou stanovy určit jen předsedu.','Shromáždění volí výbor nebo předsedu.','Společné části řídí SVJ. Družstvo má navíc vlastní orgány pro své byty.'],['Hlasování','Jeden člen, jeden hlas. Společní členové manželé mají jeden dohromady.','Podle velikosti podílu.','Podle podílů. Družstvo hlasuje za všechny své byty najednou.'],['Pozvánka na schůzi','15 dní předem, na informační desku a zároveň členům.','30 dní předem.','30 dní na shromáždění SVJ, 15 dní na schůzi družstva.'],['Zápis','Do 15 dnů.','Do 30 dnů.','Podle toho, čí schůze to byla.'],['Smlouva k bytu','Nájemní smlouva s družstvem.','Žádná, byt patří vlastníkovi.','Nájemní smlouva jen u bytů družstva.'],['Podnájem','Rozhoduje družstvo.','O pronájmu rozhoduje vlastník.','Družstvo rozhoduje jen u svých bytů.'],['Hlavní zákon','Zákon o obchodních korporacích, u nájmu i občanský zákoník.','Občanský zákoník.','Oba.']],K=['bd','svj','oboji'];
 return`<div><h1>Typ domu</h1><p class="lead">Vyberte, komu byty patří. Podle toho se nastaví názvy, hlasy, lhůty, vzory i odkazy na zákony.</p><div class="how">${K.map(k=>`<section><h3>${TYP[k][0]}</h3><p>${TYP[k][1]}</p>${S.typ===k?'<span class="grn">Právě zobrazené</span>':b('Přepnout','typ',k,'q')}</section>`).join('')}</div>${table(['Co se liší',...K.map(k=>TYP[k][0])],R.map(([h,...x])=>[`<b>${h}</b>`,...x]))}<p class="s" style="margin-top:16px">Stanovy konkrétního domu mohou některá pravidla upravit. Každý typ má v demu vlastní rozpracovaný stav.</p></div>`},
smlouvy(){const t=S.tab.sm;return`<div><h1>Nájemní smlouvy</h1>${bytTabs('smlouvy')}<p class="lead">Družstvo má jeden vzor. Údaje o bytě a nájemci do něj doplní aplikace.</p>${tabs('sm',[['byty','Smlouvy podle bytů'],['vzor','Vzor družstva']])}${t==='vzor'?coVzor():[...S.flats.filter(coop)].sort((a,b)=>!!a.ok-!!b.ok).map(f=>row(`<h3>Byt ${f.n}, ${esc(f.o)}</h3>`,`${f.typ}, ${f.area} m². ${f.ok?'Podepsáno '+cz(f.ok)+'.':holes(S.co.tpl,f.n).length?'Chybí: '+holes(S.co.tpl,f.n).map(esc).join(', ')+'.':'Připraveno k podpisu.'}`,(f.ok?'<span class="grn">Podepsaná</span>':'<span class="amb">Není podepsaná</span>')+b(f.ok?'Zobrazit':'Připravit','go','najem-'+f.n))).join('')}${laws('oz2237','oz2240','zok741','zok742','zok744')}</div>`},
najem(n){const f=flat(n);if(!f||!coop(f))return V.smlouvy();const v=cvars(n),I=(k,l,x='')=>`<label for="cv-${slug(k)}">${l}<input id="cv-${slug(k)}" data-cv="${n}:${k}" value="${esc(v[k])}" ${x} ${f.ok?'disabled':''}></label>`;
 return`<div><p><a href="#smlouvy">Zpět na nájemní smlouvy</a></p><h1>Smlouva pro byt ${f.n}</h1><p class="lead" id="clead">${najLead(n)}</p>
 <div class="two" style="margin-top:26px"><div><h2 style="margin-top:0">Údaje do smlouvy</h2><p class="s">Předvyplněné z evidence bytů. Co změníte tady, platí jen pro tuto smlouvu.</p><div class="g2">${I('jméno nájemce','Jméno nájemce')}${I('datum narození','Datum narození')}</div>${I('bydliště nájemce','Bydliště nájemce')}<div class="g2">${I('výměra bytu','Výměra v m²')}${I('dispozice','Dispozice')}${I('podlaží','Podlaží')}${I('počet osob','Počet osob')}</div>${I('příslušenství','Příslušenství')}<div class="g2">${I('nájemné','Nájemné měsíčně v Kč')}${I('zálohy na služby','Zálohy na služby v Kč')}${I('začátek nájmu','Začátek nájmu')}${I('datum podpisu','Datum podpisu')}</div></div>
 <div><div class="doc" id="cdoc">${f.ok?esc(cText(n)):fill(S.co.tpl,n,1)}</div>${docBar('sml:'+n)}${f.ok?'':`<div class="bar">${b('Smlouva je podepsaná','signed',n,'p')}</div>`}${laws('oz2240','oz2251','oz2272','zok734','zok742','zok744')}</div></div></div>`},
podnajmy(){const t=S.tab.pd,P=[...waiting(),...S.co.pod.filter(p=>p.st)];return`<div><h1>Podnájmy</h1>${bytTabs('podnajmy')}<p class="lead">Nájemce podá žádost, družstvo ji povolí nebo zamítne. Aplikace hlídá termín.</p>${tabs('pd',[['zadosti','Žádosti'],['vzor','Vzor žádosti']])}${t==='vzor'?`<div class="two"><div class="doc">${esc(reqText())}</div><div class="box"><h3>K čemu vzor je</h3><p>Nájemce žádost vyplní v aplikaci a údaje v hranatých závorkách se doplní samy. Kdo aplikaci nepoužívá, dostane vytištěný vzor.</p>${docBar('vzor:0')}</div></div>`:P.map(p=>row(`<h3>Byt ${p.byt}, ${esc(flat(p.byt).o)}</h3>`,`${p.cast?'Část bytu':'Celý byt'}, ${cz(p.od)} až ${cz(p.do)}. ${p.st?'Rozhodnuto '+cz(p.dd)+'.':'Odpovědět '+when(reqDue(p))+'.'}`,reqSt(p)+b(p.st?'Zobrazit':'Posoudit','go','podnajem-'+p.id))).join('')}${laws('oz2240','oz2274','oz2275','oz2276')}</div>`},
podnajem(id){const p=S.co.pod.find(x=>x.id===id);if(!p)return V.podnajmy();const f=flat(p.byt);
 return`<div><p><a href="#podnajmy">Zpět na podnájmy</a></p><h1>Podnájem bytu ${p.byt}</h1><p class="lead">${esc(f.o)}, žádost z ${cz(p.d)}.</p><div class="two" style="margin-top:26px"><div><div class="doc">${esc(reqText(p))}</div>${docBar('zad:'+p.id)}</div>
 <div>${p.st?`<h2 style="margin-top:0">${p.st==='ano'?'Družstvo podnájem povolilo':'Družstvo podnájem zamítlo'}</h2><div class="doc">${esc(decText(p))}</div>${docBar('roz:'+p.id)}`:`<div class="box"><h3>Než rozhodnete</h3><ul class="chk">${checks(p).map(([o,t])=>`<li class="${o?'grn':'red'}">${o?'V pořádku':'Pozor'}: ${t}</li>`).join('')}</ul><p>Odpovědět je potřeba ${when(reqDue(p))}. Podle občanského zákoníku se souhlas bez odpovědi do měsíce považuje za daný. U družstva rozhodují hlavně stanovy, proto aplikace termín hlídá pro jistotu vždy.</p><div class="bar">${b('Povolit','yes',p.id,'p')}${b('Zamítnout','no',p.id)}</div></div>`}${laws('oz2240','oz2274','oz2275')}</div></div></div>`},
nastenka(){const P=posts(),W=S.nast.filter(x=>x.st);
 return`<div><h1>Nástěnka</h1><p class="lead">Totéž, co visí u vchodu, jen v telefonu. Staré vzkazy zmizí samy.</p><div class="bar">${b(board()?'Vyvěsit vzkaz':'Poslat vzkaz ke schválení','newpost','','p')}</div>${board()&&W.length?`<h2>Čeká na schválení</h2>${W.map(x=>row(`<h3>${esc(x.t)}</h3>`,esc(x.x)+' '+esc(x.by)+'.',b('Vyvěsit','okpost',x.id,'p')+b('Odmítnout','unpost',x.id,'q'))).join('')}`:!board()&&W.length?`<p class="amb">${pl(W.length,'vzkaz čeká','vzkazy čekají','vzkazů čeká')} na schválení.</p>`:''}
 <div class="wall">${P.map(post).join('')||'<p>Na nástěnce teď nic nevisí.</p>'}</div>${board()?`<div class="info"><p>${bd()?'Pozvánku na členskou schůzi vyvěste i na skutečnou informační desku a pošlete ji členům. Zákon web jako náhradu desky neuvádí.':'Pozvánku na shromáždění pošlete vlastníkům ze Schůzí. Nástěnka ji jen připomene.'} Kdo nemá internet, pro toho vzkaz vytiskněte.</p></div>${laws(...{bd:['zok636'],svj:['oz1207'],oboji:['oz1207','zok636']}[S.typ])}`:''}</div>`},
zakony(){const L=(k,h)=>`<h2>${h}</h2>${Object.entries(LAW).filter(([x])=>x[0]===k&&(S.typ==='oboji'||(S.typ==='svj')===x.startsWith('oz12'))).map(([x,[t,d,u]])=>row(`<h3>${par(x)}, ${t}</h3>`,d,`<a href="${u}" target="_blank" rel="noopener">Celé znění</a>`)).join('')}`;
 return`<div><h1>Zákony</h1><p class="lead">Paragrafy, o které se aplikace opírá, řečené lidsky. Vypsané jsou ty, které platí pro ${{bd:'bytové družstvo',svj:'SVJ',oboji:'SVJ i družstvo'}[S.typ]}.</p>${L('o','Občanský zákoník, č. 89/2012 Sb.')}${coopOn()?L('z','Zákon o obchodních korporacích, č. 90/2012 Sb.'):''}<div class="info"><p>Zkontrolováno 30. 12. 2026. Je to stručné vysvětlení, ne právní rada. Přednost mají zákon a stanovy vašeho domu, vzory má před použitím vidět právník.</p></div></div>`}});
function coVzor(){return`<div class="two"><div><label for="cotpl">Text vzoru<textarea id="cotpl" rows="26">${esc(S.co.tpl)}</textarea></label><div class="bar">${b('Vrátit původní vzor','tpl0','','q')}</div></div><div class="box"><h3>Údaje, které se doplní samy</h3><p>Klepnutím vložíte údaj na místo kurzoru.</p><div id="unk">${unk()}</div><div class="chips">${Object.keys(VARS).map(k=>b(k,'insvar',k)).join('')}</div><p class="s">Změna vzoru platí pro nové smlouvy. Podepsané smlouvy zůstanou, jak byly.</p><p class="s">Text je ukázka. Družstvo ho porovná se svými stanovami a před prvním použitím ho zkontroluje právník.</p></div></div>`}

const CA={
 law(v){const[t,d,u]=LAW[v];open(`${par(v)} ${law(v)}`,`<h3>${t}</h3><p>${d}</p><p><a href="${u}" target="_blank" rel="noopener">Přečíst celé znění</a></p>`,'')},
 as(v){const[r,h]=v.split(':');S.role=r;if(dlg.open)dlg.close();go(h)},
 typ(v){if(v===S.typ)return;const{fb,notes,wel,role}=S;let n;try{localStorage.setItem(KEY+'-'+S.typ,JSON.stringify(S));n=JSON.parse(localStorage.getItem(KEY+'-'+v))}catch{}S={...start(v),...n,typ:v,fb,notes,wel,seen:1};S.role=role in ROLES()?role:'vybor';q='';if(dlg.open)dlg.close();render(1);toast('Dům je teď: '+TYP[v][0]+'.')},desk(){S.m.desk=1;render();toast('Zapsáno, pozvánka visí na informační desce.')},
 cdoc(v){const[k,i]=v.split(':');copy(DOCS[k](i))},pdoc(v){const[k,i]=v.split(':');$('#print').textContent=DOCS[k](i);print()},
 insvar(v){const t=$('#cotpl');t.setRangeText(`{{${v}}}`,t.selectionStart,t.selectionEnd,'end');S.co.tpl=t.value;$('#unk').innerHTML=unk();save();t.focus()},
 tpl0(){S.co.tpl=TPL0;render();toast('Vzor je v původním znění.')},
 signed(n){const f=flat(n),H=holes(S.co.tpl,n);if(H.length)return toast('Nejdřív doplňte: '+H.join(', ')+'.');f.txt=fill(S.co.tpl,n);f.ok=TODAY;render(1);toast('Smlouva je zapsaná jako podepsaná.')},
 yes(v){open('Povolit podnájem','<label for="d-x">Podmínky, pokud nějaké jsou<textarea id="d-x" name="x" rows="3">Nájemce oznámí změnu počtu osob a konec podnájmu.</textarea></label>','yes',v,'Povolit podnájem')},
 no(v){open('Zamítnout podnájem',`<label for="d-x">Důvod pro nájemce<textarea id="d-x" name="x" rows="3" required>${flat(S.co.pod.find(p=>p.id==v).byt).debt?'Nájemce má dluh na nájemném. Po jeho zaplacení může požádat znovu.':''}</textarea></label>`,'no',v,'Zamítnout podnájem')},
 askpod(){open('Žádost o podnájem',`<label for="d-cast">Co chcete podnajmout<select id="d-cast" name="cast"><option value="">Celý byt</option><option value="1">Část bytu</option></select></label><label for="d-bydli" class="ck"><input type="checkbox" id="d-bydli" name="bydli">V bytě budu dál trvale bydlet</label>`+fld('Jméno podnájemce','kdo','required')+fld('Datum narození podnájemce','nar',`type="date" required max="${TODAY}"`)+fld('Dosavadní bydliště podnájemce','byd','required')+`<div class="g2">${fld('Podnájem od','od',`type="date" required min="${TODAY}"`)}${fld('Podnájem do','do',`type="date" required min="${TODAY}"`)}</div>`+fld('Kolik osob bude byt užívat','pers','type="number" min="1" max="12" required value="1"')+'<label for="d-duvod">Důvod<textarea id="d-duvod" name="duvod" rows="2" required></textarea></label><p class="s">Je to demo, nepište sem údaje skutečných lidí.</p>','askpod','','Odeslat žádost')},
 mysml(){open('Moje nájemní smlouva',`<div class="doc">${esc(cText(me()))}</div>`,'')},mydec(v){open('Rozhodnutí družstva',`<div class="doc">${esc(DOCS.roz(v))}</div>`,'')},
 newpost(){const B=board();open(B?'Vyvěsit vzkaz':'Vzkaz pro sousedy',fld('Nadpis','t','required maxlength="70"')+'<label for="d-x">Text<textarea id="d-x" name="x" rows="4" required maxlength="500"></textarea></label>'+(B?`<label for="d-k">Druh<select id="d-k" name="k">${Object.entries(KAT).map(([k,l])=>opt(k,l,'dul')).join('')}</select></label>`:'')+fld('Vyvěsit do','till',`type="date" required min="${TODAY}" value="${addD(TODAY,14)}"`)+(B?'':'<p class="s">Vzkaz se objeví, až ho schválí výbor nebo představenstvo.</p>'),'post','',B?'Vyvěsit':'Poslat ke schválení')},
 pin(v){const x=S.nast.find(x=>x.id==v);x.pin=x.pin?0:1;render()},unpost(v){S.nast=S.nast.filter(x=>x.id!=v);render();toast('Vzkaz je pryč.')},okpost(v){const x=S.nast.find(x=>x.id==v);x.st='';x.d=TODAY;x.mine=1;render();toast('Vzkaz visí na nástěnce.')}};
const decide=(d,v,st)=>{Object.assign(S.co.pod.find(p=>p.id==v),{st,x:d.x.trim(),dd:TODAY});toast(st==='ano'?'Podnájem je povolený, nájemce rozhodnutí uvidí.':'Žádost je zamítnutá, nájemce uvidí důvod.')};
const CF={
 yes(d,v){decide(d,v,'ano')},no(d,v){decide(d,v,'ne')},
 askpod(d){if(d.do<=d.od)return toast('Konec podnájmu musí být po začátku.'),1;S.co.pod.push({id:++S.seq,byt:me(),cast:d.cast?1:0,bydli:d.bydli?1:0,kdo:d.kdo.trim(),nar:d.nar,byd:d.byd.trim(),od:d.od,do:d.do,pers:+d.pers,duvod:d.duvod.trim(),d:TODAY,st:''});toast('Žádost je podaná.')},
 post(d){const B=board();S.nast.push({id:++S.seq,k:d.k||'sou',t:d.t.trim(),x:d.x.trim(),d:TODAY,till:d.till,st:B?'':'ceka',by:B?'':'Byt '+me(),mine:B?1:0});toast(B?'Vzkaz visí na nástěnce.':'Vzkaz čeká na schválení.')}};
