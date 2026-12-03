/* ============ Picstar · oyun içi sosyal medya uygulaması (akış, hikayeler, profil, mesajlar, bildirimler) ============ */
const APPN={ig:'Picstar',tt:'Loopz',x:'Chirp',yt:'TubeX'};
function smS(){if(!S.sm)S.sm={posts:[],feed:[],dm:[],nt:[],npc:{},heat:0,lastSong:0,st:{},liked:{}};const m=S.sm;['posts','feed','dm','nt'].forEach(k=>{if(!m[k])m[k]=[]});if(!m.npc)m.npc={};if(!m.st)m.st={};if(!m.liked)m.liked={};return m}
const smTr=s=>String(s).toLowerCase().replace(/ç/g,'c').replace(/ğ/g,'g').replace(/ı/g,'i').replace(/İ/g,'i').replace(/ö/g,'o').replace(/ş/g,'s').replace(/ü/g,'u').replace(/[^a-z0-9]+/g,'');
function smHash(s){let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h}
function smRnd(seed){let x=smHash(seed)||1;return()=>{x^=x<<13;x>>>=0;x^=x>>17;x^=x<<5;x>>>=0;return x/4294967296}}
/* NPC görünüşü: isimden sabit, her açılışta aynı */
function smLook(g,seed){const r=smRnd(seed),P=a=>a[Math.floor(r()*a.length)];
 const nat=['siyah','kahve','kumral','sari','kizil','siyah','kahve'];
 if(g==='k')return{g:'k',skin:Math.floor(r()*5),hair:P(['k_duz','k_bob','k_dalga','k_kuyruk','k_afro','k_topuz','k_orgu','k_pixie','k_kivircik','k_kahkul','k_lob']),hairColor:P(nat.concat(['platin','bal','bordo'])),beard:'yok',outfit:P(Object.keys(typeof KBODY!=='undefined'?KBODY:{tisort:1})),oc:{},acc:[]};
 return{g:'e',skin:Math.floor(r()*5),hair:P(['m_buzz','m_quiff','m_slick','m_side','m_messy','m_curtain','m_mullet','m_twist','m_dread','skinfade','undercut','bukle','kel']),hairColor:P(nat),beard:P(['yok','kirli','cerceve','gur','keci','biyik','yok']),outfit:P(Object.keys(typeof MBODY!=='undefined'?MBODY:{kas:1})),oc:{},acc:[]}}
/* Kişi kaydı */
function smNpc(key){const m=smS();let n=m.npc[key];if(n)return n;
 const [t,id]=key.split(':');let name='',g='e',kind=t,age=26,h='';
 if(t==='f'){const f=S.friends.find(x=>String(x.id)===id);if(!f)return null;name=f.name;g=f.g}
 else if(t==='p'){if(!S.partner)return null;name=S.partner.name;g=S.partner.g}
 else if(t==='fam'){const p=S.fam.find(x=>String(x.id)===id);if(!p)return null;name=p.name;g=p.rel==='Annen'?'k':p.rel==='Baban'?'e':(ch(.5)?'k':'e');age=Math.max(40,S.age+25)}
 else if(t==='r'){name=id;g=smHash(id)%2?'k':'e'}
 else if(t==='b'){name=id;h=smTr(id)+'.official'}
 else if(t==='m'){name=(S.manager&&S.manager.n)||'Menajerin';g=smHash(name)%2?'k':'e'}
 else if(t==='fan'||t==='hat'){name=id;h=id;g=smHash(id)%2?'k':'e';age=18+smHash(id)%14}
 if(!h){const r=smRnd(name);h=smTr(name)+(r()<.4?'':r()<.5?'.'+['official','music','art','tr'][Math.floor(r()*4)]:Math.floor(r()*90+10))}
 n=m.npc[key]={n:name,h,g,age,kind};return n}
const smLk=key=>{const n=smNpc(key);return n?smLook(n.g,key+n.n):null};
function smAvatar(key,sz,ring){const n=smNpc(key);const lk=key==='me'?S.look:smLk(key);const age=key==='me'?Math.max(S.age,1):(n?n.age:26);
 const inner=lk?`<div class="smavi">${AV(lk,age)}</div>`:'';return `<div class="smav ${ring||''}" style="width:${sz}px;height:${sz}px">${inner}</div>`}
const smName=key=>key==='me'?smMyH():(smNpc(key)||{}).h||'?';
const smMyH=()=>smTr((S.first||'')+(S.last||''))||'ben';
const smVer=key=>key==='me'?S.fame>=40:key.startsWith('r:')||key.startsWith('b:')||(key.startsWith('f:')&&((S.friends.find(x=>'f:'+x.id===key)||{}).fame||0)>=40);
const smLastSong=()=>released().sort((a,b)=>(b.ra||0)-(a.ra||0)||b.id-a.id)[0];
const smCity=()=>S.city||(typeof C0==='function'?C0().cities[0][0]:'İstanbul');
const smGain=k=>Math.max(5,Math.round(fol('ig')*k+R(5,40)));
function smFill(t,c){return String(t).replace(/\{song\}/g,(c&&c.song)||((smLastSong()||{}).t)||'yeni şarkın').replace(/\{city\}/g,(c&&c.city)||smCity()).replace(/\{me\}/g,S.first||'').replace(/\{brand\}/g,(c&&c.brand)||pick(BRANDS)).replace(/\{rival\}/g,(c&&c.rival)||pick(ARTISTS2)).replace(/\{amt\}/g,(c&&c.amt)?fmtS(c.amt):'')
 .replace(/\{evlat\}/g,S.g==='k'?'Kızım':'Oğlum').replace(/\{abi\}/g,S.g==='k'?'Abla':'Abi')}
function smNt(ic,t,key){const m=smS();m.nt.unshift({ic,t,key:key||'',q:S.qt,u:1});if(m.nt.length>60)m.nt.length=60}

/* ---------- Gönderi türleri ve kalıp açıklamalar ---------- */
const SMPT=[
 {k:'kombin',n:'Kombin',ic:'👗',m:1,cap:['Bugünün havası 🖤','Stil konuşur.','Yeni sezon, yeni ben ✨'],c:()=>true},
 {k:'selfie',n:'Selfie',ic:'🤳',m:.8,cap:['Günaydın ☀️','Sadece ben.','Bugün iyi hissediyorum'],c:()=>true},
 {k:'studyo',n:'Stüdyo',ic:'🎙',m:1.1,cap:['Stüdyodayız… yakında 👀','Gece 3, hâlâ kayıttayız','Yeni bir şey pişiyor 🔥'],c:()=>!!S.genre},
 {k:'sarki',n:'Şarkı duyurusu',ic:'🎵',m:1.3,cap:['"{song}" yayında! 🎧','"{song}" çıktı, yorumları bekliyorum','Bu şarkı benim için çok özel: "{song}"'],c:()=>!!smLastSong()},
 {k:'konser',n:'Konser',ic:'🎤',m:1.25,cap:['{city}, harikaydınız! 🙏','Sahne benim evim.','Ses sistemi değil, sizin sesiniz duyuldu'],c:()=>S.fame>=10},
 {k:'tatil',n:'Tatil',ic:'🌴',m:.9,cap:['Kafa izni 🌴','Telefonu kapatıyorum, görüşürüz','Biraz güneş, biraz sessizlik'],c:()=>S.age>=16},
 {k:'sevgili',n:'Sevgilinle',ic:'❤️',m:1.15,cap:['O 💕','Her şeyim.','Yanımda olduğun için'],c:()=>!!S.partner}];
const SMC_FAN=['Efsane 🔥','Kral 👑','Yeni şarkı ne zaman??','Bu ne güzellik 😍','Sen bambaşkasın','Kombin 10/10','Sabaha kadar dinledim','Gurur duyuyoruz 🙌','Yılın sanatçısı, tartışmasız','Bir selam ver ne olur 🥺','Ağladım resmen 😭','{city} seni bekliyor!','Seni ilk günden beri dinliyorum'];
const SMC_HAT=['Eskiden daha iyiydin','Bence abartılıyor','Şarkıların hep aynı','Bu kombin ne ya 😂','Reklamdan müzik kalmadı','Takipçi mi aldın?','Sıkıcı.','Kim bu?','Sesin stüdyo hilesi'];
const SMC_T={sarki:['"{song}" döngüde 🔁','Nakarat beynime kazındı','"{song}" yılın şarkısı'],konser:['Dün gece {city} yıkıldı!','Ses tellerine sağlık','Bir daha gel lütfen'],sevgili:['Çok yakışıyorsunuz 💕','Kıskandım 😭','Allah mutlu etsin'],studyo:['Yeni albüm mü geliyor 👀','Sabırsızlanıyoruz!'],tatil:['Kafa dinle, hak ettin','Neresi burası?'],kombin:['Bu ceketi nereden aldın?','Stil ikonu']};
function smFanH(){const r=Math.random(),me=smTr(S.first||'star');return pick([`${me}.fanpage`,`${me}_hayrani${R(1,99)}`,`${smTr(pick(NM_K))}${R(10,99)}`,`${smTr(pick(NM_E))}.${R(1,9)}${R(0,9)}`,`${me}army`,`${smTr(pick(NM_K))}_${smTr(pick(SURN))}`])}
function smHatH(){return pick(['anonim_dinleyici','gercekci_yorumcu',`user${R(1000,99999)}`,'muzik_polisi','elestirmen_34','kimseyi_begenmem','x_x_x_'+R(10,99)])}
function smComments(type,nn,hr){const out=[];for(let i=0;i<nn;i++){const hat=Math.random()<hr;const pool=hat?SMC_HAT:(SMC_T[type]&&ch(.45)?SMC_T[type]:SMC_FAN);out.push({h:hat?smHatH():smFanH(),t:smFill(pick(pool)),hat:hat?1:0})}return out}

/* ---------- Kendi paylaşımın ---------- */
ACT.smPost=(k,ci)=>{const m=smS();S.smc=S.smc||{};if((S.smc.ig||0)>=4){toast('Bu çeyrekte Picstar\'da yeterince paylaştın.');return}
 const T=SMPT.find(x=>x.k===k);if(!T||!T.c())return;S.smc.ig=(S.smc.ig||0)+1;
 const song=smLastSong(),st=typeof stil==='function'?stil():0,F=S.fol;
 let g=Math.round((30+F*RF(.002,.006)*(1+st/40))*T.m);
 const hr=clamp((.1+(m.heat||0)+(S.happy<30?.08:0)-(S.fame>60?.03:0))*100,3,60)/100;
 const likes=Math.max(R(8,40),Math.round(fol('ig')*RF(.03,.09)*(1+st/60)*T.m));
 const post={id:S.nid++,k,cap:smFill(T.cap[ci]||T.cap[0],{song:song&&song.t}),likes,q:S.qt,age:S.age,look:JSON.parse(JSON.stringify(S.look)),cm:smComments(k,R(4,7),hr),pk:S.partner?'p:'+S.partner.id:''};
 if(k==='sarki'&&song){song.pot*=1.08;post.song=song.t}
 if(k==='sevgili'&&S.partner){S.partner.yak=clamp(S.partner.yak+5)}
 if(k==='tatil')add('happy',3);
 const viral=ch(.06+(S.star?.5:0));if(viral){g=Math.round(g*4);post.likes*=5;post.viral=1}
 m.posts.unshift(post);m.feed.unshift({id:post.id,key:'me',k,cap:post.cap,likes:post.likes,q:S.qt,cm:post.cm,mine:1});if(m.feed.length>40)m.feed.length=40;
 addF(g,'ig');log(`${APPN.ig}'da ${T.n.toLowerCase()} paylaştın. +${num(g)} takipçi${viral?' · keşfete düştü! 🚀':''}`,viral?'gold':'');
 const fr=S.friends.filter(f=>f.yak>40);smNt('❤️',`${fr.length?smNpc('f:'+pick(fr).id).h+' ve ':''}${num(post.likes)} kişi gönderini beğendi`,'me');
 if(viral)smNt('🚀','Gönderin keşfete düştü!','me');
 /* paylaşıma tepki olarak mesaj gelebilir */
 if(ch(.45))smGen(k==='sevgili'?'p_post':k==='sarki'?'song':'post');
 SMV={t:'post',id:post.id};smDraw()};

/* ---------- Akışa NPC gönderileri ---------- */
const SMNP={sevgili:['Biz 💕','En güzel anlar seninle','Pazar keyfi ☕'],selfie:['Günaydın ☀️','Bugün böyle'],kombin:['Yeni sezon 🖤','Bugünün havası','Stil bir tavırdır'],studyo:['Stüdyodayız… 👀','Yeni şarkı yolda 🎧','Kayıt günü'],konser:['{city} teşekkürler! 🙏','Dün gece unutulmazdı','Sahne özlemi'],tatil:['Kafa izni 🌴','Deniz, kum, güneş','Biraz uzaklaştım'],single:['Yeni single bu gece 00:00\'da 🎧','Çıktı! Linki profilde 🔥','Yeni klip yayında 🎬'],spor:['Antrenman bitti 💪','Disiplin her şeydir'],is:['Yeni proje, yeni heyecan','Toplantıdan toplantıya'],aile:['Pazar kahvaltısı 🍳','Aile her şeydir ❤️']};
function smNpcPost(key){const n=smNpc(key);if(!n)return;let k='kombin';const f=key.startsWith('f:')?S.friends.find(x=>'f:'+x.id===key):null;
 if(key.startsWith('r:')||(f&&f.type==='sanatci'))k=pick(['single','studyo','konser','kombin']);else if(f&&['sporcu','futbolcu'].includes(f.type))k=pick(['spor','kombin','tatil']);else if(f&&['isinsani','avukat','doktor'].includes(f.type))k=pick(['is','tatil','kombin']);else if(key.startsWith('fam:'))k='aile';else if(key.startsWith('p:'))k=pick(['sevgili','kombin','tatil','sevgili']);else k=pick(['kombin','tatil','kombin','selfie']);
 const fame=key.startsWith('r:')?R(40,90):f?(f.fame||R(1,15)):R(1,8);const likes=Math.round((fame>20?1500*Math.pow(fame/10,2.2):R(30,900))*RF(.6,1.5));
 const m=smS();m.feed.unshift({id:S.nid++,key,k,cap:smFill(pick(SMNP[k])),likes,q:S.qt,cm:[]});if(m.feed.length>40)m.feed.length=40;m.st[key]=S.qt}

/* ---------- Mesaj kalıpları ----------
   who: kimden · on: ne zaman tetiklenir (q=her çeyrek, song=şarkı çıkınca, post=paylaşımdan sonra, p_post=sevgili paylaşımı)
   m: gelen mesaj seçenekleri · ch: [cevabın, etkisi, karşı tarafın dönüşü]  */
const fY=(c,n)=>{if(c.f)c.f.yak=clamp(c.f.yak+n);if(c.p)c.p.yak=clamp(c.p.yak+n);if(c.fam)c.fam.yak=clamp(c.fam.yak+n)};
const smYk=n=>(n>0?'Yakınlık +':'Yakınlık ')+n;
const SMT=[
 /* ---- Hayranlar ---- */
 {id:'fan_selfie',who:'fan',on:'q',w:3,c:()=>S.fame>=8,m:['{city} konserine geliyorum, selfie çekilebilir miyiz?? 😭','Ön sıradayım, bir selam verir misin? 🥺','Seni canlı görmek hayalim, imzalı fotoğraf alabilir miyim?'],
  ch:[['Tabii, sahne arkasına gel ❤️',c=>{const g=smGain(.003);addF(g,'ig');add('happy',2);return `+${num(g)} takipçi · mutluluk +2`},['AAAA ciddi misin 😭😭 teşekkürler!!','Hayatımın en güzel günü olacak 🥹']],
      ['Görürüz 🙂',c=>'Bir şey değişmedi',['🥹']],
      ['Yoğunum, kusura bakma',c=>{if(ch(.3)){const g=smGain(.002);addF(-g,'ig');return `Mesajın ekran görüntüsü yayıldı · −${num(g)} takipçi`}return 'Bir şey değişmedi'},['Anladım… 💔']]]},
 {id:'fan_song',who:'fan',on:'song',w:4,c:()=>!!smLastSong(),m:['"{song}" bir haftadır döngüde, nasıl yazdın bunu? 🔁','"{song}" beni ağlattı, hikayesi ne?','"{song}" nakaratı aklımdan çıkmıyor 😭'],
  ch:[['Kendi hikayemden, dinlediğin için sağ ol 🙏',c=>{add('happy',3);return 'Mutluluk +3'},['Daha çok dinleyeceğim o zaman 🔁']],
      ['Beğendiysen paylaş 😉',c=>{const s=smLastSong();if(s)s.pot*=1.04;return 'Şarkıya ilgi biraz arttı'},['Herkese attım bile 🚀']],
      ['Sır 🤫',c=>'Bir şey değişmedi',['Merak ettim ama 😅']]]},
 {id:'fan_advice',who:'fan',on:'q',w:2,c:()=>S.fame>=15,m:['Ben de müzik yapıyorum, bana bir tavsiye verir misin? 🎤','{abi} nasıl başladın? Ben de bu yolda ilerlemek istiyorum'],
  ch:[['Hiç bırakma, her gün yaz ✍️',c=>{add('happy',2);return 'Mutluluk +2'},['Bu mesajı çerçeveleteceğim!']],
      ['Önce iyi bir prodüktör bul',c=>{add('happy',1);return 'Mutluluk +1'},['Not aldım, çok teşekkürler 🙏']],
      ['Şu an cevap veremem',c=>'Bir şey değişmedi',['Tamam, yine de teşekkürler']]]},
 {id:'fan_art',who:'fan',on:'q',w:2,c:()=>S.fame>=20,m:['Sana bir çizim yaptım, profilime bakar mısın? 🎨','Senin için hayran sayfası açtık, 10 bin olduk! 🎉'],
  ch:[['Paylaşıyorum, harika olmuş! 😍',c=>{const g=smGain(.004);addF(g,'ig');return `Hayranların coştu · +${num(g)} takipçi`},['Öldüm şu an 😭😭']],
      ['Çok tatlısınız ❤️',c=>{add('happy',2);return 'Mutluluk +2'},['Seni seviyoruz! 💜']]]},
 /* ---- Hater ---- */
 {id:'hat_trash',who:'hat',on:'post',w:3,c:()=>S.fame>=12,m:['"{song}" çöp olmuş, eskiden daha iyiydin','Takipçi satın aldığın belli 😂','Sen sanatçı değilsin, reklam panosusun','Sesin tamamen stüdyo hilesi'],
  ch:[['😂 "Yine de dinlemişsin ama"',c=>{if(ch(.55)){const g=smGain(.01);addF(g,'ig');return `Cevabın viral oldu! +${num(g)} takipçi`}return 'Pek ilgi görmedi'},['…']],
      ['🔥 Sert cevap ver',c=>{if(ch(.4)){const g=smGain(.008);addF(g,'ig');return `Hayranların arkanda durdu · +${num(g)} takipçi`}const g=smGain(.006);addF(-g,'ig');add('happy',-6);smS().heat+=.1;return `Polemik büyüdü, linç yedin · −${num(g)} takipçi · mutluluk −6`},['Ooo alındın galiba 😏']],
      ['🚫 Engelle',c=>{add('happy',1);c.thread.blk=1;return 'Engellendi · mutluluk +1'},null]]},
 /* ---- Arkadaşlar (genel) ---- */
 {id:'f_hal',who:'f',on:'q',w:4,c:()=>true,m:['Naber {me}, uzun zamandır görüşemedik 🙂','Kanka nerelerdesin, bir kahve içelim mi? ☕','Bu hafta boş musun? Özledik seni'],
  ch:[['Hemen buluşalım ☕',c=>{fY(c,8);add('happy',3);return `${smYk(8)} · mutluluk +3`},['Süper, yarın akşam? 🙌']],
      ['Sen stüdyoya gel 🎧',c=>{fY(c,5);return smYk(5)},['Geliyorum, yanımda tatlı getiririm 😄']],
      ['Bu ara çok yoğunum',c=>{fY(c,-4);return smYk(-4)},['Tamam… haber ver o zaman']]]},
 {id:'f_tebrik',who:'f',on:'song',w:5,c:()=>!!smLastSong(),m:['"{song}" efsane olmuş, tebrikler! 🔥','"{song}"yi arabada 10 kere dinledim 😂','Yeni şarkın her yerde çalıyor, gurur duydum!'],
  ch:[['Sağ ol kanka, sende de emeğin var 🙏',c=>{fY(c,6);return smYk(6)},['Ne demek, hep arkandayım 💪']],
      ['Daha iyisi geliyor 😎',c=>{fY(c,2);return smYk(2)},['Bekliyoruz o zaman 👀']],
      ['😉',c=>{fY(c,1);return smYk(1)},null]]},
 {id:'f_post',who:'f',on:'post',w:3,c:()=>true,m:['Son fotoğrafın çok iyi olmuş 🔥','Bu kombini kim seçti? Çok yakışmış','Gönderin keşfete düşmüş, gördün mü? 😄'],
  ch:[['Teşekkürler 🖤',c=>{fY(c,3);return smYk(3)},['Hak ediyorsun 👑']],['Sen de bir gün gel, beraber çekelim 📸',c=>{fY(c,5);return smYk(5)},['Anlaştık!']]]},
 {id:'f_parti',who:'f',on:'q',w:3,c:c=>c&&c.f&&c.f.trait==='partici'&&S.age>=18,m:['Bu gece büyük parti var, geliyor musun? 🎉','Kulüpte VIP masa ayırttım, sen de gel! 🍾'],
  ch:[['Geliyorum! 🕺',c=>{fY(c,6);add('happy',5);add('health',-3);return `${smYk(6)} · mutluluk +5 · sağlık −3`},['Efsane olacak 🔥']],
      ['Yarın kayıt var, olmaz',c=>{fY(c,-3);return smYk(-3)},['Yine mi iş 🙄']]]},
 {id:'f_dedikodu',who:'f',on:'q',w:3,c:c=>c&&c.f&&c.f.trait==='dedikoducu'&&S.fame>=15,m:['Duydun mu, {rival} senin hakkında konuşuyormuş 👀','Kulislerde senin hakkında bir şey dönüyor, anlatayım mı? 🤫'],
  ch:[['Ne diyormuş?',c=>{fY(c,3);smS().beef=c.rival;return 'Rakiple aranız gerildi'},['"Şansla geldi" diyormuş… benden duymuş olma 🤐']],
      ['Beni ilgilendirmez',c=>{add('happy',1);return 'Mutluluk +1'},['Haklısın, boş ver 😅']]]},
 {id:'f_borc',who:'f',on:'q',w:2,c:c=>c&&c.f&&c.f.trait==='para'&&S.money>200000,amt:()=>Math.round(Math.max(20000,S.money*RF(.01,.03))/1000)*1000,m:['Kanka biraz sıkıştım, {amt} borç verebilir misin? 🙏','Ay sonu çok zor geçiyor, {amt} lazım… geri veririm söz'],
  ch:[['Tabii, gönderiyorum',c=>{S.money-=c.amt;fY(c,12);return `−${fmtS(c.amt)} · ${smYk(12)}`},['Hayatımı kurtardın, unutmam 🙏']],
      ['Şu an olmaz',c=>{fY(c,-6);return smYk(-6)},['Anladım… peki']]]},
 {id:'f_destek',who:'f',on:'scandal',w:4,c:()=>true,m:['Gündemi gördüm, iyi misin? Yanındayım 🫂','Boş ver o yorumları, sen bildiğin yoldan git'],
  ch:[['Sağ ol, iyi geldi 🙏',c=>{fY(c,6);add('happy',4);return `${smYk(6)} · mutluluk +4`},['Her zaman 💪']],['Konuşmak istemiyorum',c=>'Bir şey değişmedi',['Tamam, buradayım']]]},
 /* ---- Arkadaşlar (mesleğe göre) ---- */
 {id:'f_prod',who:'f',type:'produktor',on:'q',w:5,c:()=>!!S.genre,m:['Sana göre bir beat yaptım, dinlemek ister misin? 🎹','Dün gece çok sert bir beat çıktı, tam senlik 🔥'],
  ch:[['Gönder hemen!',c=>{S.prodB=Math.max(S.prodB||0,6);fY(c,5);return `Sıradaki kaydının kalitesi +6 · ${smYk(5)}`},['Mailine attım, kayıtta görüşürüz 🎧']],
      ['Şu an albüme odaklıyım',c=>{fY(c,-3);return smYk(-3)},['Peki, kenarda tutuyorum']]]},
 {id:'f_soz',who:'f',type:'soz',on:'q',w:5,c:()=>!!S.genre,m:['Kafamda bir nakarat var, senin sesine çok uyar ✍️','Sana bir şarkı sözü yazdım, okur musun?'],
  ch:[['Yaz bakalım!',c=>{S.lyB=Math.max(S.lyB||0,6);fY(c,5);return `Sıradaki şarkının kalitesi +6 · ${smYk(5)}`},['Hemen gönderiyorum 📝']],
      ['Ben kendi yazarım',c=>{fY(c,-3);return smYk(-3)},['Tamam, saygı duyarım']]]},
 {id:'f_yon',who:'f',type:'yonetmen',on:'q',w:4,c:()=>released().length>0,m:['Yeni klibin için bir fikrim var, konuşalım mı? 🎬','"{song}" için kafamda bir klip senaryosu var'],
  ch:[['Varım, anlat!',c=>{S.dirFree=1;fY(c,4);return `Sıradaki klibin ücretsiz çekilecek · ${smYk(4)}`},['Harika, storyboard hazırlıyorum 🎥']],
      ['Bütçem şu an yok',c=>{fY(c,-2);return smYk(-2)},['Olsun, aklında bulunsun']]]},
 {id:'f_duet',who:'f',type:'sanatci',on:'q',w:4,c:c=>!S.feat&&!!S.genre,m:['Beraber bir şey yapalım mı? Düet? 🎤','Yeni albümüme bir düet lazım, aklıma ilk sen geldin'],
  ch:[['Yapalım!',c=>{S.feat=c.f.name;S.featBoost=1+(c.f.fame||20)/90;fY(c,6);return `Sıradaki şarkın feat. ${c.f.name}`},['Harika, stüdyoda görüşürüz 🔥']],
      ['Şimdilik solo gideceğim',c=>{fY(c,-4);return smYk(-4)},['Anlıyorum, kapım açık']]]},
 {id:'f_dj',who:'f',type:'dj',on:'q',w:3,c:()=>!!smLastSong(),m:['Hafta sonu setimde ne çalayım? 🎧','Kulüpte bu cumartesi senin şarkını çalayım mı?'],
  ch:[['"{song}" çal!',c=>{const s=smLastSong();if(s)s.pot*=1.15;fY(c,3);return `"${s?s.t:''}" kulüplerde çalmaya başladı`},['Pist yıkılacak 🔥']],['Sen bilirsin 😄',c=>{fY(c,1);return smYk(1)},null]]},
 /* ---- Sevgili ---- */
 {id:'p_ozlem',who:'p',on:'q',w:5,c:()=>true,m:['Seni özledim… bu akşam erken gelir misin? 💕','Bugün aklım hep sendeydi 🥰','Bu hafta sonu ikimiz kaçalım mı? 🌊'],
  ch:[['Erkenden geliyorum ❤️',c=>{fY(c,8);add('happy',3);return `${smYk(8)} · mutluluk +3`},['Seni bekliyorum 😘']],
      ['Ben de seni özledim 🥰',c=>{fY(c,5);return smYk(5)},['❤️']],
      ['Stüdyodayım, geç kalacağım',c=>{const n=c.p&&c.p.trait==='kiskanc'?-9:-5;fY(c,n);return smYk(n)},['Yine mi… 😔']]]},
 {id:'p_kiskanc',who:'p',on:'post',w:4,c:c=>c&&c.p&&c.p.trait==='kiskanc',m:['Fotoğrafına kalp atan o kişi kim? 🤨','Yorumlarda sana yazan o kim, tanıyor musun?'],
  ch:[['Sadece seni seviyorum ❤️',c=>{fY(c,4);return smYk(4)},['Tamam… ben de seni 😌']],['Hiç tanımıyorum, sadece hayran',c=>{fY(c,-1);return smYk(-1)},['Umarım öyledir']],['Kıskançlık yapma lütfen',c=>{fY(c,-7);return smYk(-7)},['Peki, sen bilirsin 😒']]]},
 {id:'p_post',who:'p',on:'p_post',w:6,c:()=>true,m:['Fotoğrafımızı paylaşmışsın 🥹 çok mutlu oldum','Herkes bize ne kadar yakıştığımızı yazıyor 😍'],
  ch:[['Çünkü yakışıyoruz 😎',c=>{fY(c,5);return smYk(5)},['Seni seviyorum ❤️']],['Bir sürü daha çekeriz 📸',c=>{fY(c,4);return smYk(4)},['Anlaştık 💕']]]},
 {id:'p_turne',who:'p',on:'q',w:3,c:()=>S.fame>=25,m:['Yine mi turne? Hiç evde değilsin… 😞','Bazen ünlü olmasaydın diyorum, seni hiç göremiyorum'],
  ch:[['Bu turneden sonra tatile gidelim ✈️',c=>{fY(c,6);return smYk(6)},['Söz mü? 🥺']],['İşim bu, anlaman lazım',c=>{fY(c,-6);return smYk(-6)},['Anlıyorum ama zor…']],['Benimle gel!',c=>{fY(c,8);add('happy',2);return `${smYk(8)} · mutluluk +2`},['Valizimi hazırlıyorum 🧳']]]},
 /* ---- Aile ---- */
 {id:'fam_anne',who:'fam',on:'q',w:3,c:()=>true,m:['{evlat} nasılsın, yemek yiyor musun? 🍲','Seni televizyonda gördüm, çok gurur duydum 🥹','Bayramda geliyorsun değil mi?'],
  ch:[['İyiyim, seni seviyorum ❤️',c=>{fY(c,5);add('happy',3);return `${smYk(5)} · mutluluk +3`},['Ben de seni çok seviyorum 🤲']],['Hafta sonu geliyorum',c=>{fY(c,7);return smYk(7)},['Sevdiğin yemekleri yapıyorum 😊']],['Sonra ararım',c=>{fY(c,-3);return smYk(-3)},['Tamam {evlat}, kendine iyi bak']]]},
 /* ---- Rakip ---- */
 {id:'r_laf',who:'r',on:'q',w:2,c:()=>S.fame>=25&&!!S.genre,m:['Listelerde fazla rahatladın galiba 😏','"{song}" fena değil… benim eski şarkılarıma benziyor sadece 😏','Ödülü kim alacak sence? 😉'],
  ch:[['Sahada görüşürüz 🔥',c=>{smS().beef=c.name;const g=smGain(.006);addF(g,'x');return `Atışma başladı, gündemdesin · +${num(g)} takipçi`},['Bekliyorum 😈']],
      ['Tebrikler sana da 🤝',c=>{if(S.friends.length<16&&ch(.4)&&!S.friends.some(f=>f.name===c.name)){S.friends.push({id:S.nid++,name:c.name,g:smNpc(c.key).g,type:'sanatci',trait:pick(Object.keys(TRAITS)),yak:45,fame:R(40,85),genre:S.genre,done:0,fav:-1});return `Aranızdaki buz eridi · ${c.name} artık arkadaşın`}return 'Ortam yumuşadı'},['Saygılar 🤝']],
      ['Görmezden gel',c=>'Bir şey değişmedi',null]]},
 /* ---- Marka ---- */
 {id:'b_teklif',who:'b',on:'q',w:3,c:()=>S.fame>=20&&S.age>=16,m:['Merhaba! {brand} olarak yeni kampanyamız için seninle çalışmak isteriz 📩','{brand} ekibinden yazıyoruz, bir iş birliği teklifimiz var ✨'],
  ch:[['Detayları gönderin',c=>{const pay=Math.max(25000,Math.round(S.fol*RF(.3,.7)*(1+(typeof stil==='function'?stil():0)/30)*(S.manager?1.25:1)/1000)*1000);S.offers.push({id:S.nid++,k:'brand',n:c.brand,w:`${APPN.ig} paylaşımı`,m:0,pay});return `${c.brand} teklifi Teklifler'e düştü · ${fmtS(pay)}`},['Harika, teklifimizi ilettik! 🤝']],
      ['Şu an iş birliği yapmıyorum',c=>'Bir şey değişmedi',['Anlayışınız için teşekkürler']]]},
 /* ---- Menajer ---- */
 {id:'m_is',who:'m',on:'q',w:4,c:()=>!!S.manager,m:['Bu çeyrek biraz daha paylaşım yapmalıyız, takipçi artışı yavaş 📊','Yarın sabah radyo röportajı var, unutma 🎙','Bir festival seni istiyor, görüşmeye gireyim mi?'],
  ch:[['Tamam, hallederim',c=>{const g=smGain(.003);addF(g,'ig');return `+${num(g)} takipçi`},['Süper 👍']],['Bu ara biraz dinlenmek istiyorum',c=>{add('happy',4);return 'Mutluluk +4'},['Anlaşıldı, takvimi hafifletiyorum']]]}
];
/* tetikleyiciden mesaj üret */
function smPickWho(T){const fs=S.friends.filter(f=>!T.type||f.type===T.type);
 if(T.who==='f'){if(!fs.length)return null;const f=pick(fs);return{key:'f:'+f.id,f}}
 if(T.who==='p')return S.partner?{key:'p:'+S.partner.id,p:S.partner}:null;
 if(T.who==='fam'){const p=S.fam.filter(x=>x.alive!==false&&x.rel==='Annen')[0]||S.fam.filter(x=>x.alive!==false)[0];return p?{key:'fam:'+p.id,fam:p}:null}
 if(T.who==='r'){const pool=ARTISTS2.filter(n=>!S.friends.some(f=>f.name===n));const nm=(smS().beef&&ch(.5))?smS().beef:pick(pool.length?pool:ARTISTS2);return{key:'r:'+nm,name:nm}}
 if(T.who==='b'){const b=pick(BRANDS);return{key:'b:'+b,brand:b}}
 if(T.who==='m')return S.manager?{key:'m:1'}:null;
 if(T.who==='fan'){const h=smFanH();return{key:'fan:'+h}}
 if(T.who==='hat'){const h=smHatH();return{key:'hat:'+h}}
 return null}
function smCtx(th){const c={thread:th,key:th.key,song:th.song,city:th.city,brand:th.brand,rival:th.rival,amt:th.amt,name:(smNpc(th.key)||{}).n};
 const [t,id]=th.key.split(':');if(t==='f')c.f=S.friends.find(x=>String(x.id)===id);if(t==='p'&&S.partner&&String(S.partner.id)===id)c.p=S.partner;if(t==='fam')c.fam=S.fam.find(x=>String(x.id)===id);if(t==='b')c.brand=id;return c}
function smGen(on,force){const m=smS();const pool=SMT.filter(T=>T.on===on);let tries=0;
 while(tries++<12){const T=wpick(pool);if(!T)return false;const who=smPickWho(T);if(!who)continue;
  let th=m.dm.find(x=>x.key===who.key);if(th&&(th.pend||th.blk))continue;
  const kind=who.key.split(':')[0];if((kind==='r'||kind==='b')&&m.dm.some(x=>x.pend&&x.key.split(':')[0]===kind))continue;
  const tmp={key:who.key,song:(smLastSong()||{}).t,city:smCity(),brand:who.brand,rival:pick(ARTISTS2.filter(n=>n!==who.name)),amt:T.amt?T.amt():0};
  const c=Object.assign(smCtx(tmp),who);if(!T.c(c))continue;
  if(!smNpc(who.key))continue;
  if(!th){th={key:who.key,msgs:[],u:0};m.dm.unshift(th)}else{m.dm.splice(m.dm.indexOf(th),1);m.dm.unshift(th)}
  Object.assign(th,{song:tmp.song,city:tmp.city,brand:tmp.brand,rival:tmp.rival,amt:tmp.amt,pend:T.id,u:1,q:S.qt});
  th.msgs.push({me:0,t:smFill(pick(T.m),tmp)});if(th.msgs.length>40)th.msgs.splice(0,th.msgs.length-40);
  if(m.dm.length>40)m.dm.length=40;smNt('💬',`${smName(who.key)} sana mesaj gönderdi`,who.key);return true}
 return false}
function wpick(a){const t=a.reduce((s,x)=>s+(x.w||1),0);let r=Math.random()*t;for(const x of a){r-=(x.w||1);if(r<=0)return x}return a[0]}
ACT.smReply=(i,j)=>{const m=smS(),th=m.dm[i];if(!th||!th.pend)return;const T=SMT.find(x=>x.id===th.pend);if(!T)return;const C=T.ch[j];if(!C)return;
 const c=smCtx(th);th.msgs.push({me:1,t:smFill(C[0],c)});th.pend=null;th.u=0;let res='';try{res=C[1](c)||''}catch(e){res=''}
 if(C[2])th.msgs.push({me:0,t:smFill(pick(C[2]),c)});if(res)th.msgs.push({sys:1,t:res});calcFame();save();smDraw();
 setTimeout(()=>{const b=document.querySelector('.smthr');if(b)b.scrollTop=b.scrollHeight},20)};
ACT.smDbl=(id,el)=>{const m=smS();if(!m.liked[id])ACT.smLike(id);const i=el&&el.querySelector('.smpop');if(i){i.classList.remove('go');void i.offsetWidth;i.classList.add('go')}};
ACT.smLike=id=>{const m=smS(),p=m.feed.find(x=>x.id===id);if(!p||p.mine)return;if(m.liked[id]){delete m.liked[id];p.likes--}else{m.liked[id]=1;p.likes++;if(p.key.startsWith('f:')){const f=S.friends.find(x=>'f:'+x.id===p.key);if(f&&!p.lk){f.yak=clamp(f.yak+1);p.lk=1}}}smDraw()};

/* ---------- Çeyrek sonu: akış + hikayeler + mesajlar ---------- */
function smTick(){if(!S.alive||S.age<12)return;const m=smS();m.heat=Math.max(0,(m.heat||0)*.6-.01);
 const keys=[];S.friends.forEach(f=>keys.push('f:'+f.id));if(S.partner)keys.push('p:'+S.partner.id);if(S.fame>=20)for(let i=0;i<3;i++)keys.push('r:'+pick(ARTISTS2));
 const np=Math.min(keys.length,R(2,4));for(let i=0;i<np;i++)smNpcPost(pick(keys));
 const song=smLastSong();if(song&&song.id!==m.lastSong){m.lastSong=song.id;smGen('song');if(ch(.6))smGen('song')}
 let n=1+(S.fol>5000?1:0)+(S.fame>30?1:0)+(ch(.4)?1:0);for(let i=0;i<n;i++)smGen('q');
 if(m.heat>.15&&ch(.6))smGen('scandal');}
{const _aq=ageUpQ;ageUpQ=function(){const was=S&&S.alive;_aq.apply(this,arguments);try{if(was&&S.alive&&S.age>=12)smTick()}catch(e){}}}
const smUnread=()=>{const m=S&&S.sm;if(!m)return 0;return m.dm.filter(x=>x.u&&!x.blk).length};
const smNtUnread=()=>{const m=S&&S.sm;if(!m)return 0;return m.nt.filter(x=>x.u).length};

/* ---------- Ekran ---------- */
let SMV={t:'home'};
ACT.smOpen=(t)=>{smS();if(S.age<12){toast('Sosyal medya hesabı açmak için en az 12 yaşında olmalısın.');return}SMV={t:t||'home'};let d=$('smapp');if(!d){d=document.createElement('div');d.id='smapp';document.body.appendChild(d)}d.classList.add('on');smDraw()};
ACT.smClose=()=>{const d=$('smapp');if(d){d.classList.remove('on');d.innerHTML=''}save();if(typeof ACT.phone==='function')ACT.phone();else{render()}};
ACT.smGo=(t,id)=>{SMV={t,id};if(t==='nt'){}smDraw();const b=document.querySelector('.smbody');if(b&&t!=='thread')b.scrollTop=0};
const smIc={home:'<svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"/></svg>',add:'<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke-width="2"/><path d="M12 8v8M8 12h8" stroke-width="2"/></svg>',dm:'<svg viewBox="0 0 24 24"><path d="M21.5 3 2.5 10.2l7.3 2.5L18 6.5l-6 7.3 2.5 7.2z" fill="none" stroke-width="1.9" stroke-linejoin="round"/></svg>',heart:'<svg viewBox="0 0 24 24"><path d="M12 20.5s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9.5c0 6-8 11-8 11z" fill="none" stroke-width="1.9"/></svg>',heartF:'<svg viewBox="0 0 24 24"><path d="M12 20.5s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9.5c0 6-8 11-8 11z" fill="#ff3040" stroke="#ff3040" stroke-width="1.9"/></svg>',cm:'<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-3.2-6.4A8 8 0 0 1 20 12zM20 12l1 7-5.5-2.3" fill="none" stroke-width="1.9" stroke-linejoin="round"/></svg>',save:'<svg viewBox="0 0 24 24"><path d="M6 3.5h12V21l-6-4.5L6 21z" fill="none" stroke-width="1.9" stroke-linejoin="round"/></svg>',search:'<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke-width="2"/><path d="M15.5 15.5 21 21" stroke-width="2.2"/></svg>',me:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="4" fill="none" stroke-width="1.9"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" fill="none" stroke-width="1.9"/></svg>',back:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke-width="2.2"/></svg>',x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" stroke-width="2.2"/></svg>'};
const smTick2=k=>smVer(k)?'<span class="smtick">✔</span>':'';
const smAgo=q=>{const d=(S.qt||0)-(q||0);return d<=0?'bu çeyrek':d<4?d+' çeyrek önce':Math.floor(d/4)+' yıl önce'};
function smHead(title,back){return `<div class="smhd">${back?`<button class="smib" onclick="ACT.smGo('${back}')">${smIc.back}</button>`:`<button class="smib" onclick="ACT.smClose()">${smIc.x}</button>`}<div class="smtt ${back?'':'logo'}">${title}</div>${back?'<span style="width:40px"></span>':`<div style="display:flex;gap:4px"><button class="smib" onclick="ACT.smGo('nt')">${smIc.heart}${smNtUnread()?'<i class="smdot"></i>':''}</button><button class="smib" onclick="ACT.smGo('dm')">${smIc.dm}${smUnread()?`<i class="smbadge">${smUnread()}</i>`:''}</button></div>`}</div>`}
function smNav(){const t=SMV.t,b=(k,ic,x)=>`<button class="${t===k?'on':''}" onclick="ACT.smGo('${k}')">${ic}${x||''}</button>`;
 return `<div class="smnav">${b('home',smIc.home)}${b('ex',smIc.search)}${b('new',smIc.add)}${b('dm',smIc.dm,smUnread()?'<i class="smdot"></i>':'')}${b('me',smAvatar('me',26))}</div>`}
function smEx(){const m=smS();const items=m.feed.filter(p=>!p.mine);let h=`<div class="smsrch">${smIc.search}<span>Ara</span></div><div class="smgrid ex">`;
 items.forEach((p,i)=>{h+=`<button class="${i%7===2?'big':''}" onclick="ACT.smGo('post',${p.id})">${smPicFor(p)}</button>`});if(!items.length)h+='<div class="smempty" style="grid-column:1/-1">Keşfet boş. Çeyrek geçtikçe dolacak.</div>';
 return `<div class="smbody">${h}</div></div>`+smNav()}
function smStories(){const m=smS();const ks=Object.keys(m.st).filter(k=>smNpc(k)&&(S.qt-m.st[k])<=1).sort((a,b)=>m.st[b]-m.st[a]).slice(0,12);
 const left=4-(S.smc&&S.smc.ig||0);
 let h=`<div class="smst"><button class="smsti" onclick="ACT.smStoryMe()">${smAvatar('me',62,m.myst===S.qt?'ring':'')}${m.myst===S.qt?'':'<i class="smplus">+</i>'}<span>Hikayen</span></button>`;
 ks.forEach(k=>{h+=`<button class="smsti" onclick="ACT.smStory('${k}')">${smAvatar(k,62,(m.seen||{})[k]===m.st[k]?'seen':'ring')}<span>${esc(smName(k))}</span></button>`});return h+'</div>'}
const SMSTX={def:['Stüdyo gecesi 🎧','Bugün çok güzeldi ☀️','Yolculuk ✈️','Kahve molası ☕','Antrenman 💪','Yeni bir şey geliyor 👀','Konser provası 🎤','Pazar keyfi 🛋'],};
ACT.smStory=k=>{const m=smS();m.seen=m.seen||{};m.seen[k]=m.st[k];const n=smNpc(k);
 $('smapp').insertAdjacentHTML('beforeend',`<div class="smstory" onclick="this.remove();smDraw()"><div class="smsbar"><i></i></div><div class="smshd">${smAvatar(k,32)}<b>${esc(smName(k))}</b>${smTick2(k)}<span>${smAgo(m.st[k])}</span></div><div class="smsimg">${AV(smLk(k),n.age)}</div><div class="smstxt">${smFill(pick(SMSTX.def))}</div><div class="smsrep">Mesaj gönder…</div></div>`)};
ACT.smStoryMe=()=>{S.smc=S.smc||{};if((S.smc.ig||0)>=4){toast('Bu çeyrekte Picstar\'da yeterince paylaştın.');return}S.smc.ig=(S.smc.ig||0)+1;const g=Math.round(20+S.fol*RF(.0015,.004));add('happy',1);addF(g,'ig');log(`Picstar'da kulis hikayesi paylaştın. +${num(g)} takipçi`);smS().myst=S.qt;toast(`Hikayen paylaşıldı · +${num(g)} takipçi`);smDraw()};
function smPicFor(p){const own=p.key==='me';const mp=own?smS().posts.find(x=>x.id===p.id):null;const lk=own?(mp&&mp.look)||S.look:smLk(p.key);const age=own?(mp?mp.age:S.age):(smNpc(p.key)||{}).age||26;
 let looks=[lk],ages=[age];if(p.k==='sevgili'){if(own&&mp&&mp.pk&&smNpc(mp.pk)){looks=[lk,smLk(mp.pk)];ages=[age,smNpc(mp.pk).age]}else if(!own&&p.key.startsWith('p:')){looks=[S.look,lk];ages=[S.age,age]}}
 return PIC(p.k,looks,ages,p.k==='selfie'?'selfie':'')}
function smPostCard(p){const own=p.key==='me';const liked=own||smS().liked[p.id];
 return `<div class="smpost"><div class="smph">${smAvatar(p.key,34,p.key!=='me'&&smS().st[p.key]===S.qt?'ring sm':'')}<div style="flex:1;min-width:0"><b>${esc(smName(p.key))}</b>${smTick2(p.key)} <span class="smdim">· ${smAgo(p.q)}</span>${p.k==='konser'||p.k==='tatil'?`<div class="smloc">${p.k==='tatil'?'Bodrum':esc(smCity())}</div>`:''}</div><span class="smdots">•••</span></div>
 <div class="smimg k-${p.k}" ondblclick="ACT.smDbl(${p.id},this)">${smPicFor(p)}${p.viral?'<i class="smviral">🚀 Keşfette</i>':''}<i class="smpop">${smIc.heartF}</i></div>
 <div class="smact"><button onclick="ACT.smLike(${p.id})">${liked?smIc.heartF:smIc.heart}</button><button onclick="ACT.smGo('post',${p.id})">${smIc.cm}</button><button>${smIc.dm}</button><span style="flex:1"></span><button>${smIc.save}</button></div>
 <div class="smtx"><b>${num(p.likes)} beğenme</b></div><div class="smtx"><b>${esc(smName(p.key))}</b> ${esc(p.cap)}</div>${p.cm&&p.cm.length?`<button class="smtx smdim" onclick="ACT.smGo('post',${p.id})">${p.cm.length} yorumun tümünü gör</button>`:''}</div>`}
function smHome(){const m=smS();let h=smStories();if(!m.feed.length)h+=`<div class="smempty">Akış boş. İlk gönderini paylaş ya da arkadaş edin; çeyrek geçtikçe arkadaşlarının ve rakiplerinin gönderileri burada akar.</div>`;
 m.feed.slice(0,20).forEach(p=>h+=smPostCard(p));return smHead(APPN.ig)+`<div class="smbody">${h}</div>`+smNav()}
function smNew(){const left=4-(S.smc&&S.smc.ig||0);let h=`<div class="smnote">Bu çeyrek <b>${Math.max(0,left)}/4</b> paylaşım hakkın var. Fotoğraf, şu anki kombininle çekilir.</div><div class="smprev">${PIC('kombin',[S.look],[Math.max(S.age,1)])}</div>`;
 SMPT.filter(T=>T.c()).forEach(T=>{h+=`<div class="smcard"><div class="smct">${T.ic} ${T.n}</div>`+T.cap.map((c,i)=>`<button class="smcap" ${left<=0?'disabled':''} onclick="ACT.smPost('${T.k}',${i})">${esc(smFill(c))}</button>`).join('')+`</div>`});
 return smHead('Yeni gönderi','home')+`<div class="smbody">${h}</div>`+smNav()}
function smMe(){const m=smS();const posts=m.posts;let h=`<div class="smprof">${smAvatar('me',86)}<div class="smstats"><div><b>${posts.length}</b><span>gönderi</span></div><div><b>${num(fol('ig'))}</b><span>takipçi</span></div><div><b>${S.friends.length+R(0,0)+ (S.fame>=20?Math.round(S.fame*3):12)}</b><span>takip</span></div></div></div>
 <div class="smbio"><b>${esc((S.first||'')+' '+(S.last||''))}</b>${smTick2('me')}<div class="smdim">${S.genre&&GENRES[S.genre]?GENRES[S.genre].n+' sanatçısı':'Hayalperest'} · ${esc(smCity())}</div>${smLastSong()?`<div>🎧 Yeni: "${esc(smLastSong().t)}"</div>`:''}</div>
 <div class="smrow"><button class="smbtn" onclick="ACT.smGo('new')">Gönderi paylaş</button><button class="smbtn" onclick="ACT.smClose()">Diğer uygulamalar</button></div>
 <div class="smhl">${[['🎤','Turne','konser'],['🎙','Stüdyo','studyo'],['🌴','Tatil','tatil'],['❤️','Aile','aile']].map(([i,n,k])=>`<div><div class="smhlc">${SCN(k)}<span>${i}</span></div><small>${n}</small></div>`).join('')}</div>
 <div class="smptabs"><span class="on">▦</span><span>▶︎</span><span>◫</span></div><div class="smgrid">`;
 posts.forEach(p=>{h+=`<button onclick="ACT.smGo('post',${p.id})">${smPicFor({id:p.id,key:'me',k:p.k})}</button>`});if(!posts.length)h+=`<div class="smempty" style="grid-column:1/-1">Henüz gönderin yok.</div>`;
 return smHead('@'+smMyH(),'home')+`<div class="smbody">${h}</div></div>`+smNav()}
function smPostV(){const m=smS();const p=m.feed.find(x=>x.id===SMV.id)||(()=>{const q=m.posts.find(x=>x.id===SMV.id);return q?{id:q.id,key:'me',k:q.k,cap:q.cap,likes:q.likes,q:q.q,cm:q.cm,viral:q.viral}:null})();if(!p)return smHome();
 let h=smPostCard(p)+`<div class="smcms">`+(p.cm||[]).map(c=>`<div class="smcm"><div class="smcav" style="background:hsl(${smHash(c.h)%360} 50% 40%)">${c.h[0].toUpperCase()}</div><div><b>${esc(c.h)}</b> ${esc(c.t)}</div></div>`).join('')+(p.cm&&p.cm.length?'':'<div class="smempty">Henüz yorum yok.</div>')+'</div>';
 return smHead('Gönderi','home')+`<div class="smbody">${h}</div>`+smNav()}
function smDm(){const m=smS();const list=m.dm.filter(x=>!x.blk);let h=`<div class="smsec">Mesajlar</div>`;
 if(!list.length)h+=`<div class="smempty">Henüz mesajın yok. Şarkı çıkardıkça, paylaştıkça ve ünlendikçe arkadaşların, hayranların, markalar ve rakiplerin yazacak.</div>`;
 list.forEach(th=>{const i=m.dm.indexOf(th);const last=th.msgs.filter(x=>!x.sys).slice(-1)[0]||{t:''};
  h+=`<button class="smdmr ${th.u?'u':''}" onclick="ACT.smGo('thread',${i})">${smAvatar(th.key,52)}<div class="smdmt"><b>${esc(smName(th.key))}${smTick2(th.key)}</b><span>${last.me?'Sen: ':''}${esc(last.t).slice(0,46)} · ${smAgo(th.q)}</span></div>${th.u?'<i class="smdot2"></i>':''}</button>`});
 return smHead(smMyH(),'home')+`<div class="smbody">${h}</div>`+smNav()}
const smKindN={f:'Arkadaşın',p:'Sevgilin',fam:'Ailen',r:'Sanatçı',b:'Marka',m:'Menajerin',fan:'Hayranın',hat:'Takipçi'};
function smThread(){const m=smS(),i=SMV.id,th=m.dm[i];if(!th)return smDm();th.u=0;const T=th.pend?SMT.find(x=>x.id===th.pend):null;const c=smCtx(th);
 let h=`<div class="smthd">${smAvatar(th.key,72)}<b>${esc((smNpc(th.key)||{}).n||'')}</b><span class="smdim">@${esc(smName(th.key))} · ${smKindN[th.key.split(':')[0]]||''}</span></div>`;
 th.msgs.forEach(x=>{h+=x.sys?`<div class="smsys">${esc(x.t)}</div>`:`<div class="smmsg ${x.me?'me':''}">${x.me?'':smAvatar(th.key,26)}<div class="smbub">${esc(x.t)}</div></div>`});
 let foot='';if(T){foot=`<div class="smrep">`+T.ch.map((C,j)=>`<button onclick="ACT.smReply(${i},${j})">${esc(smFill(C[0],c))}</button>`).join('')+`</div>`}else foot=`<div class="smrep"><div class="smdim" style="text-align:center;padding:8px">Yeni mesaj gelince cevap verebilirsin.</div></div>`;
 return `<div class="smhd"><button class="smib" onclick="ACT.smGo('dm')">${smIc.back}</button><div class="smtt" style="display:flex;align-items:center;gap:8px">${smAvatar(th.key,30)}${esc(smName(th.key))}${smTick2(th.key)}</div><span style="width:40px"></span></div><div class="smbody smthr">${h}</div>${foot}`}
function smNtV(){const m=smS();let h=`<div class="smsec">Bildirimler</div>`;if(!m.nt.length)h+=`<div class="smempty">Henüz bildirim yok.</div>`;
 m.nt.forEach(n=>{h+=`<div class="smntr ${n.u?'u':''}"><span class="smnti">${n.ic}</span><div>${esc(n.t)} <span class="smdim">${smAgo(n.q)}</span></div></div>`;n.u=0});
 return smHead('Bildirimler','home')+`<div class="smbody">${h}</div>`+smNav()}
function smDraw(){const d=$('smapp');if(!d||!d.classList.contains('on'))return;const t=SMV.t;
 d.innerHTML=`<div class="smwrap">${t==='ex'?smEx():t==='new'?smNew():t==='me'?smMe():t==='post'?smPostV():t==='dm'?smDm():t==='thread'?smThread():t==='nt'?smNtV():smHome()}</div>`;
 if(t==='thread'){const b=d.querySelector('.smthr');if(b)b.scrollTop=b.scrollHeight}}
/* stiller */
(function(){const css=`#smapp{position:fixed;inset:0;z-index:70;background:#000;display:none;color:#f5f5f5;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}
#smapp.on{display:block}#smapp .smwrap{max-width:520px;margin:0 auto;height:100%;display:flex;flex-direction:column;background:#000}
.smhd{display:flex;align-items:center;justify-content:space-between;padding:calc(env(safe-area-inset-top) + 6px) 8px 6px;border-bottom:1px solid #1c1c1e}
.smtt{font-weight:700;font-size:17px}.smtt.logo{font-family:"Brush Script MT","Snell Roundhand",cursive;font-size:30px;font-weight:600;letter-spacing:.5px;background:linear-gradient(90deg,#feda75,#fa7e1e,#d62976,#962fbf);-webkit-background-clip:text;background-clip:text;color:transparent}
.smib{position:relative;width:40px;height:40px;display:grid;place-items:center;background:none;border:0;color:#fff}.smib svg,.smnav svg,.smact svg{width:26px;height:26px;stroke:#fff;fill:none}.smnav .on svg{fill:#fff}
.smdot{position:absolute;top:8px;right:8px;width:8px;height:8px;border-radius:50%;background:#ff3040}.smbadge{position:absolute;top:2px;right:0;min-width:18px;height:18px;border-radius:9px;background:#ff3040;color:#fff;font:700 11px/18px sans-serif;font-style:normal;padding:0 4px}
.smbody{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding-bottom:12px}
.smnav{display:flex;justify-content:space-around;align-items:center;border-top:1px solid #1c1c1e;padding:8px 0 calc(env(safe-area-inset-bottom) + 8px)}.smnav button{position:relative;background:none;border:0;padding:6px 14px;color:#fff}.smnav .smdot{top:4px;right:10px}
.smav{border-radius:50%;overflow:hidden;flex:none;background:radial-gradient(circle at 50% 30%,#3a2d52,#1a1426 72%);position:relative}.smav .smavi{position:absolute;left:-30%;top:-4%;width:160%}.smav .smavi svg{width:100%;height:auto;display:block}
.smav.ring{box-shadow:0 0 0 2px #000,0 0 0 4.5px #d62976}.smav.seen{box-shadow:0 0 0 2px #000,0 0 0 3.5px #444}
.smst{display:flex;gap:14px;overflow-x:auto;padding:12px 12px 10px;border-bottom:1px solid #1c1c1e}.smsti{position:relative;background:none;border:0;color:#fff;display:flex;flex-direction:column;align-items:center;gap:6px;width:70px;flex:none;padding:4px 0}.smsti span{font-size:11.5px;max-width:70px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.smplus{position:absolute;right:2px;top:46px;width:22px;height:22px;border-radius:50%;background:#fff;color:#000;font:700 18px/21px sans-serif;font-style:normal;border:2px solid #000}
.smpost{border-bottom:1px solid #121212;padding-bottom:10px}.smph{display:flex;align-items:center;gap:8px;padding:10px 12px;font-size:14px}.smdim{color:#a8a8a8;font-weight:400}
.smimg{position:relative;aspect-ratio:4/5;overflow:hidden;background:#120f1c}.smpop{position:absolute;left:50%;top:50%;width:96px;height:96px;margin:-48px;opacity:0;pointer-events:none;font-style:normal}.smpop svg{width:96px;height:96px;filter:drop-shadow(0 4px 12px #0008)}.smpop.go{animation:smpp .8s ease-out}@keyframes smpp{0%{opacity:0;transform:scale(.3)}20%{opacity:1;transform:scale(1.15)}60%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1)}}.smloc{font-size:12px;color:#ddd}.smdots{color:#fff;letter-spacing:1px;padding:0 4px}.smav.ring.sm{box-shadow:0 0 0 1.5px #000,0 0 0 3px #d62976}
.smimg.k-studyo{background:linear-gradient(160deg,#1d2b3a,#0b0f16)}.smimg.k-konser{background:radial-gradient(circle at 50% 0,#c2185b,#2a0a1e 70%)}.smimg.k-tatil{background:linear-gradient(180deg,#4fc3f7,#ffe0b2)}.smimg.k-sevgili{background:linear-gradient(160deg,#5c1a33,#200814)}.smimg.k-sarki,.smimg.k-single{background:linear-gradient(160deg,#1b5e20,#081a0b)}.smimg.k-spor{background:linear-gradient(160deg,#37474f,#101417)}.smimg.k-aile{background:linear-gradient(160deg,#6d4c41,#1f1612)}
.smviral{position:absolute;left:10px;top:10px;background:#0009;padding:4px 8px;border-radius:8px;font-size:12px;font-style:normal}
.smact{display:flex;gap:6px;padding:6px 8px 2px}.smact button{background:none;border:0;padding:4px}.smtx{display:block;background:none;border:0;color:#f5f5f5;text-align:left;font-size:14px;padding:2px 12px;line-height:1.35}
.smtick{display:inline-grid;place-items:center;width:14px;height:14px;border-radius:50%;background:#3897f0;color:#fff;font-size:9px;margin-left:4px;vertical-align:1px}
.smempty{color:#a8a8a8;text-align:center;padding:40px 24px;font-size:14px;line-height:1.5}.smsec{font-weight:700;font-size:16px;padding:14px 16px 6px}
.smnote{margin:12px;padding:10px 12px;border-radius:12px;background:#121212;font-size:13.5px;color:#ddd}.smprev{width:58%;margin:4px auto 8px;aspect-ratio:4/5;border-radius:16px;overflow:hidden}
.smcard{margin:10px 12px;background:#121212;border-radius:14px;padding:10px}.smct{font-weight:700;margin:2px 4px 8px}.smcap{display:block;width:100%;text-align:left;background:#1f1f1f;border:0;color:#fff;border-radius:10px;padding:10px 12px;margin:6px 0;font-size:14px}.smcap:disabled{opacity:.35}
.smprof{display:flex;align-items:center;gap:20px;padding:16px}.smstats{flex:1;display:flex;justify-content:space-around;text-align:center}.smstats b{display:block;font-size:17px}.smstats span{font-size:12.5px;color:#ddd}
.smbio{padding:0 16px 10px;font-size:14px;line-height:1.45}.smrow{display:flex;gap:8px;padding:4px 16px 12px}.smbtn{flex:1;background:#1f1f1f;border:0;color:#fff;border-radius:9px;padding:9px 6px;font-weight:600;font-size:13px}
.smgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:2px}.smgrid button{aspect-ratio:4/5;border:0;padding:0;overflow:hidden;background:#120f1c}.smgrid.ex{grid-auto-flow:dense}.smgrid.ex button{aspect-ratio:1/1}.smgrid.ex button.big{grid-row:span 2;aspect-ratio:auto}.smsrch{display:flex;align-items:center;gap:8px;margin:10px 12px;background:#262626;border-radius:10px;padding:8px 12px;color:#a8a8a8}.smsrch svg{width:18px;height:18px;stroke:#a8a8a8;fill:none}.smhl{display:flex;gap:16px;padding:0 16px 12px}.smhl>div{display:flex;flex-direction:column;align-items:center;gap:4px}.smhlc{position:relative;width:62px;height:62px;border-radius:50%;overflow:hidden;box-shadow:0 0 0 2px #000,0 0 0 3.5px #3a3a3a}.smhlc .scn{width:100%;height:100%}.smhlc span{position:absolute;inset:0;display:grid;place-items:center;font-size:24px}.smhl small{font-size:12px}.smptabs{display:flex;border-top:1px solid #262626}.smptabs span{flex:1;text-align:center;padding:10px;color:#777;font-size:18px}.smptabs .on{color:#fff;box-shadow:inset 0 -1.5px 0 #fff}
.smcms{padding:6px 12px}.smcm{display:flex;gap:10px;padding:8px 0;font-size:14px;line-height:1.35}.smcav{width:30px;height:30px;border-radius:50%;flex:none;display:grid;place-items:center;font-weight:700;font-size:13px}
.smdmr{display:flex;align-items:center;gap:12px;width:100%;background:none;border:0;color:#fff;text-align:left;padding:8px 16px;position:relative}.smdmt{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.smdmt b{font-weight:500;font-size:14.5px}.smdmt span{font-size:13px;color:#a8a8a8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.smdmr.u .smdmt b,.smdmr.u .smdmt span{font-weight:700;color:#fff}.smdot2{width:9px;height:9px;border-radius:50%;background:#3897f0;flex:none}
.smthd{display:flex;flex-direction:column;align-items:center;gap:4px;padding:18px 0 14px}.smthd b{font-size:16px}
.smmsg{display:flex;align-items:flex-end;gap:8px;padding:3px 12px}.smmsg.me{justify-content:flex-end}.smbub{max-width:74%;padding:9px 13px;border-radius:20px;background:#262626;font-size:14.5px;line-height:1.35}.smmsg.me .smbub{background:linear-gradient(135deg,#7638fa,#d62976);color:#fff}
.smsys{text-align:center;font-size:12px;color:#c7c7c7;background:#151515;margin:8px auto;padding:6px 10px;border-radius:10px;max-width:84%}
.smrep{border-top:1px solid #1c1c1e;padding:8px 10px calc(env(safe-area-inset-bottom) + 10px);display:flex;flex-direction:column;gap:6px}.smrep button{background:#1f1f1f;border:1px solid #2c2c2e;color:#fff;border-radius:20px;padding:10px 14px;font-size:14px;text-align:left}
.smntr{display:flex;gap:12px;align-items:center;padding:10px 16px;font-size:14px;line-height:1.35}.smntr.u{background:#0d1b2a}.smnti{font-size:22px}
.smstory{position:absolute;inset:0;z-index:5;background:#111;display:flex;flex-direction:column}.smsbar{height:3px;background:#555;margin:calc(env(safe-area-inset-top) + 8px) 10px 0;border-radius:2px;overflow:hidden}.smsbar i{display:block;height:100%;width:100%;background:#fff;animation:smsb 5s linear}@keyframes smsb{from{width:0}}
.smshd{display:flex;align-items:center;gap:8px;padding:10px 12px;font-size:14px}.smshd span{color:#bbb;font-size:12.5px}.smsimg{flex:1;display:grid;place-items:center;overflow:hidden;background:linear-gradient(180deg,#3a2d52,#0d0a14)}.smsimg svg{height:100%;width:auto;max-width:100%}
.smstxt{position:absolute;left:0;right:0;bottom:120px;text-align:center;font-size:22px;font-weight:700;text-shadow:0 2px 8px #000}.smsrep{margin:10px 12px calc(env(safe-area-inset-bottom) + 14px);border:1px solid #666;border-radius:22px;padding:11px 16px;color:#bbb;font-size:14px}`;
 const s=document.createElement('style');s.textContent=css;document.head.appendChild(s)})();
