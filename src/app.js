// ---------- Ovládání ----------
const NAV={vybor:[['prehled','Přehled'],['byty','Byty'],['schuze','Schůze'],['dum','Dům'],['zakazky','Zakázky'],['zpravy','Zprávy'],['nastenka','Nástěnka'],['penize','Peníze']],vlastnik:[['vlastnik','Můj byt'],['nastenka','Nástěnka']],ucetni:[['penize','Peníze']]};NAV.najemce=NAV.vlastnik;
const ICO={prehled:'M4 6h16M4 12h16M4 18h10',byty:'M4 21V8l8-5 8 5v13zM9 21v-6h6v6',schuze:'M8 11a3 3 0 100-6 3 3 0 000 6zM2 20c0-4 3-6 6-6s6 2 6 6M16 5a3 3 0 010 6M18 14c3 1 4 3 4 6',dum:'M14 6a4 4 0 005 5L10 20a2.8 2.8 0 01-4-4l9-9zM19 4l-3 3',zakazky:'M6 3h9l4 4v14H6zM9 12h7M9 16h7M9 8h3',zpravy:'M3 6h18v13H3zM3 7l9 7 9-7',penize:'M3 7h18v12H3zM3 11h18M7 15h4',vlastnik:'M4 21V8l8-5 8 5v13zM9 21v-6h6v6',nastenka:'M4 4h16v16H4zM8 8h3v4H8zM14 8h2M14 12h2M8 16h8',vice:'M5 12h.01M12 12h.01M19 12h.01'};
const ico=k=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICO[k]}"/></svg>`,BOTTOM=['prehled','schuze','dum','zakazky'],bot=()=>{const L=NAV[S.role];return L.length>5?L.filter(x=>BOTTOM.includes(x[0])):L};
const ROLES=()=>({vybor:W('předseda výboru','předsedkyně představenstva'),...(S.typ!=='svj'&&{najemce:'nájemce bytu 5'}),...(S.typ!=='bd'&&{vlastnik:'vlastník bytu 14'}),ucetni:'účetní'}),roleOpts=()=>Object.entries(ROLES()).map(([k,l])=>opt(k,l,S.role)).join('');
const NAME=()=>({byt:'Byt',zakazka:'Zakázka',pruvodce:'Co vyzkoušet',zakony:'Zákony',typ:'Typ domu',smlouvy:'Nájemní smlouvy',podnajmy:'Podnájmy',najem:'Nájemní smlouva',podnajem:'Žádost o podnájem'}[route()[0]]||NAV[S.role].find(x=>x[0]===route()[0])?.[1]);
const dlg=$('#dlg');let last='';
function route(){const h=location.hash.slice(1)||'prehled',[k,n]=h.split('-'),N=NAV[S.role],CO_R=['smlouvy','podnajmy','najem','podnajem'],par=k==='byt'||CO_R.includes(k)&&coopOn()?'byty':k==='zakazka'?'zakazky':k;if(['pruvodce','zakony','typ'].includes(k))return[k,0,k];return N.some(x=>x[0]===par)?[k,+n,par]:[N[0][0],0,N[0][0]]}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}}
function render(top){save();const[k,n,par]=route(),e=document.activeElement,id=e?.id,a=e?.dataset?.a,v=e?.dataset?.v,op=[...document.querySelectorAll('main details[open]')].map(d=>d.dataset.k),L=NAV[S.role],lk=([h,l])=>`<a href="#${h}" ${h===par?'aria-current="page"':''}>${ico(h)}${l}</a>`,B=bot();
 $('#nav').innerHTML=L.map(lk).join('');$('#role').innerHTML=roleOpts();$('#tabs').innerHTML=B.map(lk).join('')+`<button data-a="more" ${B.some(x=>x[0]===par)?'':'aria-current="true"'}>${ico('vice')}Více</button>`;
 $('#main').innerHTML=V[k](n);if(!top)op.forEach(x=>{const d=$(`main details[data-k=${x}]`);if(d)d.open=true});
 if(top){scrollTo(0,0)}
 else{const t=id?document.getElementById(id):a?[...document.querySelectorAll('[data-a]')].find(x=>x.dataset.a===a&&x.dataset.v===v):0;if(t)t.focus({preventScroll:true});else if(a)$('#main').focus({preventScroll:true})}}
let tt;function toast(t){$('#toast').textContent=t;clearTimeout(tt);tt=setTimeout(()=>$('#toast').textContent='',4500)}
const go=h=>{if(location.hash==='#'+h)render(1);else location.hash=h};
function open(t,body,f,v='',ok='Uložit'){dlg.innerHTML=`<h2 style="margin-top:0">${t}</h2><form data-f="${f}" data-v="${esc(v)}">${body}<div class="bar">${f?`<button class="b p">${ok}</button>`:''}<button type="button" class="b" data-a="close">${f?'Zrušit':'Zavřít'}</button></div></form>`;if(!dlg.open)dlg.showModal()}
const fld=(l,n,x='')=>`<label for="d-${n}">${l}<input id="d-${n}" name="${n}" ${x}></label>`;
async function copy(t){try{await navigator.clipboard.writeText(t);toast('Zkopírováno.')}catch{open('Zkopírujte si text',`<textarea id="cp" rows="14" readonly>${esc(t)}</textarea>`,'');$('#cp').select()}}
const vote2=(o,n)=>o[n]=((o[n]||0)+1)%3;
const zk=i=>S.zak.find(z=>z.id==i);
const A={
 close(){dlg.close()},wel(){S.wel=1;render()},
 more(){dlg.innerHTML=`<h2 style="margin-top:0">Více</h2><nav aria-label="Další části">${NAV[S.role].filter(x=>!bot().includes(x)).map(([h,l])=>row(`<b>${l}</b>`,'',b('Otevřít','go',h))).join('')}${row('<b>Typ domu</b>',TYP[S.typ][0],b('Otevřít','go','typ'))}${row('<b>Zákony</b>','',b('Otevřít','go','zakony'))}${row('<b>Co vyzkoušet a připomínky</b>','',b('Otevřít','go','pruvodce'))}</nav><label for="role2" style="margin-top:18px">Dívám se jako<select id="role2" data-role="1">${roleOpts()}</select></label><div class="bar">${b('Vrátit demo na začátek','reset')}${b('Zavřít','close')}</div>`;dlg.showModal()},
 note(){open('Připomínka k obrazovce '+NAME(),'<label for="d-t">Co tu chybí, překáží nebo je potřeba jinak?<textarea id="d-t" name="t" rows="4" required></textarea></label><p class="s">Uloží se k ostatním. Všechny najednou je pak pošlete z části Co vyzkoušet.</p>','note')},
 delnote(v){S.notes=S.notes.filter(x=>x.id!=v);render()},copyfb(){copy(fbText())},sharefb(){navigator.share({title:'Připomínky k demu pro správu domu',text:fbText()}).catch(e=>{if(e.name!=='AbortError')copy(fbText())})},
 edc(v){S.ed=v;render();$('#c-'+v)?.focus()},comall(){comments().forEach(c=>S.com[c.id]??='a');S.ed='';render();toast('Všechny zbývající připomínky půjdou firmě.')},go(v){if(dlg.open)dlg.close();go(v)},reset(){const k={role:S.role,fb:S.fb,notes:S.notes,wel:S.wel};try{for(const t in TYP)localStorage.removeItem(KEY+'-'+t)}catch{}S={...start(S.typ),...k};q='';dlg.open&&dlg.close();toast('Demo je zase na začátku.');render(1)},
 tab(v){const[k,t]=v.split(':');S.tab[k]=t;render()},domtab(v){S.tab.dum=v;go('dum')},sch(v){S.tab.sch=v;go('schuze')},flat(v){go('byt-'+v)},
 tpl(v){S.msg={tpl:v,to:'all',sub:'',body:''};go('zpravy')},dun(v){S.msg={tpl:'upominka',to:v,sub:'',body:''};go('zpravy')},
 order(v){const r=S.rev.find(x=>x.id==v),c=S.craft.find(x=>x.id===r.c),t=`Dobrý den,\n\nobjednáváme u vás: ${r.n}, dům Lipová 12, Vzorov. Termín je ${cz(next(r))}${next(r)<TODAY?', tedy už po lhůtě, prosíme o nejbližší možné datum':''}. Napište nám prosím dva možné termíny a cenu.\n\n${W('Výbor','Představenstvo')}, ${HN()}`;
  open(esc(r.n),`<p>${c?`Naposledy ji dělal ${esc(c.n)}, ${esc(c.tel)}.`:'V adresáři na to zatím nikdo není. Text pošlete dvěma až třem firmám.'}</p><div class="doc">${esc(t)}</div><div class="bar">${b('Kopírovat objednávku','copytxt',t,'p')}${b('Zpráva už je hotová','revdone',v)}</div>`,'')},
 copytxt(v){copy(v)},
 revdone(v){const r=S.rev.find(x=>x.id==v);open('Zapsat zprávu: '+esc(r.n),fld('Datum revize','d',`type="date" required value="${TODAY}" max="${TODAY}"`)+fld('Soubor se zprávou','file','type="file" accept=".pdf,.doc,.docx,image/*"')+'<p class="s">V demu soubor neopustí váš prohlížeč, uloží se jen název.</p>'+'<label for="d-z">Závada ze zprávy<textarea id="d-z" name="z" rows="2" placeholder="Nechte prázdné, když je vše v pořádku"></textarea></label><p class="s">Z vyplněné závady se rovnou založí úkol.</p>','rev',v,'Uložit zprávu')},
 report(){const own=S.role!=='vybor';open('Nahlásit závadu',fld('Co se stalo','t','required')+fld('Kde','kde',`required value="${own?'Byt '+me():''}"`)+'<p class="warn">Teče voda nebo je cítit plyn? Volejte hned havarijní službu, číslo je na nástěnce v přízemí.</p>','fault','','Nahlásit')},
 assign(v){const f=S.fault.find(x=>x.id==v);open('Přiřadit: '+esc(f.t),`<label for="d-c">Komu zavolat<select id="d-c" name="c">${S.craft.map(c=>opt(c.id,`${c.obor}: ${c.n}, výjezd ${kc(c.vyj)}`,/dveř/i.test(f.t)?4:/světl/i.test(f.t)?2:1)).join('')}</select></label>`,'assign',v,'Přiřadit')},
 fixed(v){open('Oprava je hotová',fld('Cena včetně DPH','k','type="number" min="0" required')+'<label for="d-h">Spokojenost<select id="d-h" name="h"><option value="5">5, výborné</option><option value="4">4, dobré</option><option value="3">3, ujde to</option><option value="2">2, slabé</option><option value="1">1, už nevolat</option></select></label>','fixed',v)},
 newcraft(){open('Přidat řemeslníka',fld('Obor','obor','required')+fld('Jméno nebo firma','n','required')+fld('Telefon','tel','required')+fld('Cena výjezdu','vyj','type="number" min="0" required value="0"')+'<label for="d-sos" class="ck"><input type="checkbox" id="d-sos" name="sos">Jezdí i na havárie</label>','craft')},
 contract(){open('Smlouva na úklid',`<p>${S.smlouvy[0].x} Dnes platíte ${kc(2800)} měsíčně.</p><label for="d-r">Co s ní<select id="d-r" name="r"><option value="Prodlužuje se o rok.">Prodloužit o rok</option><option value="Vypovězená, konec 31. 1. 2027. Je potřeba najít nový úklid.">Vypovědět</option></select></label>`,'contract','','Zapsat rozhodnutí')},
 newzak(v){const f=S.fault.find(x=>x.id==v),src=f?'Závada: '+f.t:'';open('Založit zakázku',fld('Název','n',`required placeholder="Například oprava střechy" value="${esc(f?f.t:'')}"`)+`<label for="d-src">Odkud podnět přišel<select id="d-src" name="src">${(f?[src]:[]).concat('Nápad '+W('výboru','představenstva'),'Podnět '+W('vlastníků','členů'),'Usnesení schůze','Revize').map(x=>opt(x,x,src)).join('')}</select></label><label for="d-cil">Co se má udělat<textarea id="d-cil" name="cil" rows="3" required>${esc(f?f.t+', '+f.kde+'.':'')}</textarea></label>`+fld('Nejvyšší cena včetně DPH','strop','type="number" min="1" required')+fld('Hotovo nejpozději','termin','required placeholder="Například září 2027"')+'<p class="s">Soubory nahrajete hned v dalším kroku.</p>','newzak','','Založit')},
 zstep(v){S.tab.z1=v;go('zakazka-1')},nodraft(v){S.ai.done['pod'+v]=1;render();toast('Poptávka je připravená ze šablony.')},
 delfile(v){const[i,k,n]=v.split(':');zk(i).files[k].splice(n,1);render()},delfirm(v){const[i,n]=v.split(':');zk(i).firms.splice(n,1);render()},
 addfirm(v){open('Přidat firmu',fld('Název firmy','n','required list="dl-f"')+`<datalist id="dl-f">${S.craft.map(c=>`<option value="${esc(c.n)}">${esc(c.obor)}</option>`).join('')}</datalist>`+fld('E-mail','mail','type="email" required')+'<p class="s">Při psaní se nabídnou firmy z adresáře.</p>','addfirm',v,'Přidat')},
 sendbrief(v){const z=zk(v);if(!z.firms.length)return toast('Nejdřív přidejte aspoň jednu firmu.');if(!(z.dl>TODAY))return toast('Termín pro nabídky musí být v budoucnu.');open('Odeslat poptávku',`<p>Dostanou ji: ${z.firms.map(f=>esc(f.n)).join(', ')}. Každá zvlášť, o ostatních se nedozví.</p><div class="doc">${esc(brief(z))}</div><p class="s">Přílohy: ${z.files.zad.map(esc).join(', ')||'žádné'}. Demo nic doopravdy neodešle.</p>`,'sendbrief',v,'Odeslat '+pl(z.firms.length,'firmě','firmám','firmám'))},
 replies(v){const z=zk(v);z.sim=1;z.firms.filter(f=>!f.st).forEach((f,i)=>{if(i===0)Object.assign(f,{st:'n',file:'nabidka.pdf',d:TODAY,via:'přišla e-mailem na adresu zakázky'});else if(i<3)f.st=i===1?'?':'q'});render();toast('Jedna nabídka se přiřadila sama. S ostatními pomůžete vy.')},
 isfirm(v){const[i,n]=v.split(':');Object.assign(zk(i).firms[n],{st:'n',file:'cenova-nabidka-lipova.pdf',d:TODAY,via:'přišla na obecnou adresu domu, zařadila Jana Nováková'});render();toast('Nabídka je u zakázky.')},
 notfirm(v){const[i,n]=v.split(':');zk(i).firms[n].st='';render();toast('E-mail zůstane v obecné schránce domu.')},
 qfirm(v){open('Odpovědět na dotaz','<p>„Kde můžeme uložit materiál a jak je dům přístupný?“</p><label for="d-a">Odpověď<textarea id="d-a" name="a" rows="3" required>Materiál se dá uložit na dvoře. Klíče předá paní Nováková.</textarea></label><p class="s">Odpověď dostanou všechny oslovené firmy, aby měly stejné informace.</p>','qfirm',v,'Odpovědět všem')},
 delitem(v){S.m.items=S.m.items.filter(i=>i.id!=v);delete S.m.done[v];if(S.m.cur==v)S.m.cur=S.m.items[0]?.id;render();toast('Bod je odebraný.')},
 vm(v){if(v&&!quorum())return toast('Nejdřív je potřeba víc než 50 % hlasů.');S.vm=v?1:0;render()},
 att(v){if(S.m.closed)return toast('Zápis je uzavřený.');const x=vote2(S.m.att,v);block(v).forEach(n=>S.m.att[n]=x);if(!quorum())S.vm=0;render()},
 vote(v){const i=S.m.cur;if(S.m.done[i])return toast('Výsledek je zapsaný. Nejdřív zvolte Opravit výsledek.');if(!S.m.att[v])return toast('Byt '+v+' není přítomen.');const o=S.m.votes[i]??={},x=vote2(o,v);block(v).forEach(n=>o[n]=x);render()},
 demoatt(){S.m.att={};[1,2,3,4,6,8,10,11,13,14,16,17,19,20,22,25,26,27,29].forEach(n=>S.m.att[n]=[6,17,25].includes(n)?2:1);block(1).length>1&&block(1).forEach(n=>S.m.att[n]=1);render();toast('Prezence je vyplněná, tři byty poslaly plnou moc.')},
 record(v){const m=S.m,i=m.items.findIndex(x=>x.id==v),r=tally(m.items[i]);m.done[v]=r;toast(r.ok?'Zapsáno, usnesení bylo přijato.':'Zapsáno, usnesení nebylo přijato.');const n=m.items.find((x,j)=>j>i&&!m.done[x.id]);if(n)m.cur=n.id;render()},
 undone(v){delete S.m.done[v];render()},
 closem(){const m=S.m,k=m.items.filter(i=>m.done[i.id]);if(!k.length)return toast('Nejdřív zapište výsledek aspoň jednoho bodu.');m.closed=1;S.extra=k.filter(i=>i.task&&m.done[i.id].ok).map(i=>({t:i.task,d:addD(m.date,30)}));render();toast('Zápis je uzavřený, založili jsme '+pl(S.extra.length,'úkol','úkoly','úkolů')+'.')},
 copymin(){copy(minutes())},copy(){copy(S.msg.sub+'\n\n'+S.msg.body)},copybrief(v){copy(brief(S.zak.find(z=>z.id==v)))},copyletter(){copy(letter())},
 csv(){copy('Byt\tJméno\tPředpis\tDluh\n'+S.flats.map(f=>[f.n,f.o,due(f),f.debt*due(f)].join('\t')).join('\n'))},
 preview(){const m=S.msg;if(m.tpl==='upominka'&&m.to==='all')return toast('Upomínka jde vždy jen jednomu bytu. Vyberte ho v poli Komu.');if(m.tpl==='pozvanka'&&!S.m.sent&&!canInvite())return toast('Do schůze zbývá méně než '+INV()+' dní, pozvánka nejde odeslat.');if(!m.sub.trim()||!m.body.trim())return toast('Doplňte předmět a text.');const f=m.to==='all'?S.flats:[flat(+m.to)],e=f.filter(byMail).length;
  open('Náhled zprávy',`<p><b>${esc(m.sub)}</b></p><div class="doc">${esc(m.body)}</div><p>E-mailem: ${e}. Dopisem do schránky: ${f.length-e}. Demo nic doopravdy neodešle.</p>`,'send','',`Odeslat (${e+(f.length-e)})`)},
 pair(v){S.unm=S.unm.filter(u=>u.id!=v);render();toast('Platba je přiřazená.')},
 approve(v){const i=S.inv.find(x=>x.id==v);i.a.push('Jana Nováková');render();toast(i.a.length>1?'Schváleno oběma, faktura je k zaplacení.':'Schváleno, čeká se na druhého člena '+W('výboru.','představenstva.'))},
 hand(){const c=S.pod.filter(p=>!p.ok);if(c.length)return toast('Ještě chybí: '+c.map(p=>p.t.toLowerCase()).join(', ')+'.');S.handed=1;render();toast('Podklady jsou předané účetní.')},
 answer(){open('Odpověď účetní',`<p>${esc(S.ask.q)}</p><label for="d-a">Odpověď<textarea id="d-a" name="a" rows="3" required>Čištění okapů z října, závada nahlášená z bytu 26.</textarea></label>`,'answer','','Odpovědět')},
 docs(){open('Dokumenty domu','<ul>'+['Stanovy '+W('SVJ','družstva'),'Zápis ze schůze 2026','Účetní závěrka 2025',...S.rev.filter(r=>r.file).map(r=>r.file)].map(x=>`<li>${esc(x)}</li>`).join('')+'</ul><p class="s">V demu jsou jen názvy, soubory k nim nejsou.</p>','')},
 mine(){const f=flat(me());dlg.innerHTML='<h2 style="margin-top:0">Moje údaje</h2>'+contactForm(f)+'<div class="bar">'+b('Zrušit','close')+'</div>';dlg.showModal()},
 lock(){if(Object.values(S.wgt).reduce((a,b)=>a+b)!==100)return toast('Součet vah musí být 100 %.');S.lock=1;S.tab.z1='nabidky';render(1);toast('Kritéria jsou zamčená, nabídky otevřené.')},
 ai(v,el){const[k,c,t]=v.split('|'),e=aiBlock(c),[p,n,z]=c.split(':');if(e||S.ai.done[k])return e&&toast(e);el.disabled=true;el.textContent='Pracuje…';setTimeout(()=>{if(S.ai.done[k])return;S.ai.done[k]=1;S.ai.log.unshift({d:TODAY,t,k:p,n:+n||0,z:+z||0});render();toast(p?`Hotovo. K zakázce zbývá ${kon(p,left(p,z))}.`:'Hotovo.')},900)},
 aifull(){S.ai.full=S.ai.full?0:1;render()},
 okn(v){S.okn[v]=1;render()},com(v){const[i,x]=v.split(':');S.ed='';if(x)S.com[i]=x;else delete S.com[i];render()}};
const F={
 note(d){S.notes.push({id:++S.seq,p:NAME(),t:d.t.trim()});toast('Připomínka je uložená.')},
 contact(d,v){const f=flat(+v);Object.assign(f,{o:d.o.trim(),mail:d.mail.trim(),tel:d.tel.trim(),pers:+d.pers});toast('Údaje bytu '+v+' jsou uložené.')},
 item(d){const id=++S.seq;S.m.items.push({id,...d});toast('Bod je v programu.')},
 rev(d,v){if(d.d>TODAY)return toast('Datum revize nemůže být v budoucnu.'),1;const r=S.rev.find(x=>x.id==v);r.last=d.d;r.file=d.file.name;if(d.z.trim())S.fault.push({id:++S.seq,t:d.z.trim(),kde:'Z revize: '+r.n,d:d.d,st:'nová',c:0});toast('Uloženo. Další termín je '+cz(next(r))+(d.z.trim()?', závada má vlastní úkol.':'.'))},
 fault(d){S.fault.push({id:++S.seq,t:d.t,kde:d.kde,d:TODAY,st:'nová',c:0,own:S.role==='vybor'?0:me()});toast('Závada je nahlášená a je v přehledu domu.')},
 assign(d,v){Object.assign(S.fault.find(x=>x.id==v),{c:+d.c,st:'přiřazená'});const c=S.craft.find(x=>x.id==d.c);toast('Přiřazeno. Zavolejte: '+c.n+', '+c.tel+'.')},
 fixed(d,v){const f=S.fault.find(x=>x.id==v),c=S.craft.find(x=>x.id===f.c);f.st='hotovo';c.h.push(+d.h);c.last=f.t+', '+kc(+d.k);toast('Hotovo, cena a hodnocení jsou v adresáři.')},
 craft(d){S.craft.push({id:++S.seq,obor:d.obor,n:d.n,tel:d.tel,vyj:+d.vyj,sos:d.sos?1:0,h:[],last:'zatím nic'});toast('Řemeslník je v adresáři.')},
 contract(d){S.smlOk=1;S.smlouvy[0].x=d.r;S.smlouvy[0].do=d.r[0]==='P'?'2028-01-31':'2027-01-31';toast('Rozhodnutí je zapsané.')},
 addfirm(d,v){zk(v).firms.push({n:d.n.trim(),mail:d.mail.trim(),st:''});toast('Firma je přidaná.')},
 sendbrief(d,v){zk(v).sent=TODAY;S.tab['z'+v]='nabidky';setTimeout(()=>render(1));toast('V demu označeno jako odeslané. Nikomu nic neodešlo.')},
 qfirm(d,v){const[i,n]=v.split(':'),z=zk(i);z.ans=d.a.trim();z.firms[n].st='';toast('Odpověď je u všech firem.')},
 nab(d,v){const z=zk(v),n=d.n.trim(),o={st:'n',file:d.file,d:TODAY,via:'nahrála Jana Nováková'},f=z.firms.find(x=>x.n===n);f?Object.assign(f,o):z.firms.push({n,mail:'',...o});toast('Nabídka je u zakázky.')},
 newzak(d){const id=++S.seq;S.zak.push({id,n:d.n.trim(),cil:d.cil,strop:+d.strop,termin:d.termin,src:d.src,who:'Jana Nováková',d:TODAY,sent:'',dl:addD(TODAY,39),files:{zad:[],sml:[]},qa:['','',''],firms:[]});setTimeout(()=>go('zakazka-'+id))},
 zak(d,v){Object.assign(S.zak.find(z=>z.id==v),{cil:d.cil,strop:+d.strop,termin:d.termin});toast('Zadání je uložené.')},
 send(){const m=S.msg,f=m.to==='all'?S.flats:[flat(+m.to)],e=f.filter(byMail).length;S.sent.unshift({d:TODAY,s:m.sub,e,p:f.length-e,k:m.to==='all'?m.tpl:''});if(m.tpl==='pozvanka'&&m.to==='all'){S.m.sent=TODAY;S.nast.push({id:++S.seq,k:'sch',t:m.sub,x:`${S.m.time}, ${S.m.place}. Program najdete v pozvánce.`,d:TODAY,till:S.m.date})}toast('V demu označeno jako odeslané. Nikomu nic neodešlo.')},
 answer(d){S.ask.a=d.a;toast('Odpověď je u účetní.')},
 pick(d){const best=score()[0].k;if(d.k!==best&&!d.reason.trim())return toast('Napište důvod, proč nevybíráte firmu s nejvíc body.'),1;if(S.pick!==d.k){S.com={};S.comTxt={}}S.pick=d.k;S.reason=d.reason;S.tab.z1='smlouva';setTimeout(()=>render(1));toast('Rozhodnutí je zapsané. Firma poslala smlouvu.')}};
// Změna pole přijde mezi stiskem a puštěním tlačítka. Překreslit hned by klepnutí ztratilo.
let down=0,wait=0;const later=()=>{save();if(down)wait=1;else render()};
document.addEventListener('pointerdown',()=>down=1,true);
for(const n of['pointerup','pointercancel'])document.addEventListener(n,()=>{down=0;setTimeout(()=>{if(wait){wait=0;render()}})},true);
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(el)A[el.dataset.a](el.dataset.v,el)});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target,k=f.dataset.f;if(!k)return;if(F[k](Object.fromEntries(new FormData(f)),f.dataset.v))return;if(dlg.open)dlg.close();render()});
document.addEventListener('input',e=>{const t=e.target,d=t.dataset;
 if(t.id==='q'){q=t.value;$('#flist').innerHTML=flatList(find())}
 else if(t.id==='sub'||t.id==='body')S.msg[t.id]=t.value;else if(t.id==='note')S.m.note=t.value;
 else if(d.w){S.wgt[d.w]=+t.value;$('#o-'+d.w).textContent=t.value;$('#wsum').innerHTML=wsum(Object.values(S.wgt).reduce((a,b)=>a+b))}
 else if(d.c)S.comTxt[d.c]=t.value;else if(d.qa){const[i,n]=d.qa.split(':');zk(i).qa[n]=t.value}else if(t.id==='cotpl'){S.co.tpl=t.value;$('#unk').innerHTML=unk()}else if(d.cv){const[n,k]=d.cv.split(':');flat(n).v[k]=t.value;$('#cdoc').innerHTML=fill(S.co.tpl,n,1);$('#clead').innerHTML=najLead(n)}else if(d.fb)S.fb[d.fb]=t.value;else return;save()});
document.addEventListener('change',e=>{const t=e.target,d=t.dataset;
 if(d.role){S.role=t.value;if(dlg.open)dlg.close();return render(1)}
 if(d.up){const[i,k]=d.up.split(':'),z=zk(i),N=[...t.files].map(f=>f.name);if(!N.length)return;if(k==='nab')return open('Od koho nabídka je?',`<p>Soubor: <b>${esc(N[0])}</b></p><input type="hidden" name="file" value="${esc(N[0])}">`+fld('Firma','n','required list="dl-n"')+`<datalist id="dl-n">${z.firms.filter(f=>f.st!=='n').map(f=>`<option value="${esc(f.n)}">`).join('')}</datalist>${z.lead?'<p class="s">Nabídka se zapíše do seznamu. V demu se srovnávají jen tři připravené.</p>':''}`,'nab',i,'Přidat nabídku');z.files[k].push(...N);render();return toast(k==='sml'?'Soubor je u zakázky. V demu ho AI nečte.':'Soubor je u zadání.')}
 if(t.id==='tpl'){S.msg.tpl=t.value;loadTpl()}else if(t.id==='to'){S.msg.to=t.value;if(S.msg.tpl==='upominka')loadTpl()}
 else if(t.id==='md'){if(t.value)S.m.date=t.value}else if(t.id==='mt'){if(t.value)S.m.time=t.value}else if(t.id==='mp')S.m.place=t.value;else if(d.dl){if(t.value)zk(d.dl).dl=t.value}
 else if(t.id==='cur')S.m.cur=+t.value;else if(d.pod)S.pod[d.pod].ok=t.checked?1:0;else if(t.id!=='note'&&!d.c)return;later()});
Object.assign(A,CA);Object.assign(F,CF);
const calm=matchMedia('(prefers-reduced-motion:reduce)');
addEventListener('hashchange',()=>document.startViewTransition&&!calm.matches?document.startViewTransition(()=>render(1)):render(1));
const boot=d=>{S=start();try{const s=d?.flats?d:JSON.parse(localStorage.getItem(KEY));if(s?.flats)S=s.typ?{...start(s.typ),...s}:{...start(),fb:s.fb||['','','',''],notes:s.notes||[]}}catch{}render(1)};
const hot=window.claude?.hot;hot?.snapshot?.(()=>S);hot?.ready?hot.ready(boot):boot(hot?.data);
