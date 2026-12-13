// 王国遠征　新規キャラは既存の兵団とは独立したセーブキーを使う
for(const id of ['captain','drak']){
 const ice=id==='drak',h=ice?6.4:4.8;
 const c=CH[id]={name:ice?'よろいの竜人':'王国の隊長',em:ice?'❄️':'👑',tag:ice?'跳躍・氷の斬撃':'指揮・黄金の斬撃',
 ds:ice?'遠くには氷の刃、近くでは大斧。飛び斬りで敵陣を割り、扇状の斬撃で追い打ち。':'金の刃を飛ばし、三個小隊を率いる。盾で攻撃をしのぎ、横一列の斬撃で道を開け。',
 hp:ice?520:410,spd:ice?26:22,turn:2.55,range:190,fly:false,gOff:h/2,camB:ice?26:23,camU:ice?11:10,
 model:{id,w:h*.7,h,d:h*.6,mouth:[0,.5,1.8]},stat:ice?[5,4,5]:[4,3,4],
 br:{mat:MAT.big,geo:'fire',size:1.6,spd:146,cd:ice?.83:.72,dmg:ice?74:55,life:1.7,splash:6,col:[ice?0x58eaff:0xffb43d]},
 mel:{r:ice?14:10,dmg:ice?107:68,cd:ice?.65:.45,ono:'ズバッ！'},dash:'guard',dashN:ice?'竜鱗防御':'盾構え',dashD:'1.3秒間、受けるダメージを8割減らす。',
 sp:ice?'iceLeap':'royalCall',spN:ice?'飛び斬り':'三隊招集',spD:ice?'前方の敵へ大きく跳び、着地と同時に周囲を斬る。':'三方向から各5人と大砲1門を呼ぶ。再使用で欠員を補充し、一斉砲撃。',
 sp2:ice?'iceFan':'sunFan',sp2N:ice?'氷牙三連':'黄金一閃',sp2D:ice?'氷の刃を扇状に三度放つ。':'黄金の斬撃を横一列に放ち、前方をなぎ払う。'};
 MOBILE_DEPS.characters[id]=ice?[id]:[id,'archer','soldier','cannon'];
 SKPOOL[id]=[c.sp,c.sp2];
 for(const slot of ['sp','sp2']){
  const k=c[slot];SKINFO[k]={n:c[slot+'N'],d:c[slot+'D'],img:crownIcon(id,slot)};
  ULTL[k]={iceLeap:'頭上が空いているぞ！',iceFan:'凍りつけ！',royalCall:'三個小隊、前へ！',sunFan:'道を開けろ！'}[k];
  ADVN[k]=[c[slot+'N']+'・改',c[slot+'N']+'・極'];
 }
}
function crownIcon(id,s){
 if(id==='captain'||id==='drak')return 'chara/sk/'+(s==='sp3'?'army_sp3':id==='captain'&&s==='sp'?'army_sp':s==='sp'?'hero_sp2':id==='drak'?'wyvern_sp':'hero_sp2')+'.webp';
 if(id==='ground'&&s==='sp2')return 'chara/sk/ground_sp.webp';
 if(id==='maou'&&s==='sp')return 'chara/maou.webp';
}
// CROWN_COMBAT
const crown={flags:[],jobs:[],boss:null,signal:null,leap:null,age:0};
function crownDescribe(id,ds,a,b){
 const c=CH[id];c.ds=ds;
 for(const [slot,pair] of [['sp',a],['sp2',b]]){
  c[slot+'N']=pair[0];c[slot+'D']=pair[1];POWER_SKILLS[id][c[slot]]=[...pair,slot];
 }
 document.querySelector('#cards [data-k="'+id+'"] .ds').textContent=ds;
}
crownDescribe('ground','潜って敵陣を突き抜け、飛び出した勢いで地面を砕く。咆哮のあとに二段の衝撃波。',['地中急襲','砂煙を引いて潜行。通り道の敵を巻き込み、真下から突き上げる。'],['大砂震','咆哮で敵を浮かせ、頭を振り下ろす。二段目は遠くの敵と建物にも届く。']);
crownDescribe('maou','魔物を従え、影を渡る。金の輪で牛魔、黒魔人へ変身するほど魔砲が太くなる。',['魔軍召喚','周囲の敵を勧誘し、足りない分は魔物を召喚。最大6体、22秒間共闘。'],['滅界魔砲','紫の魔法陣から貫通光線を放ち、着弾点で大爆発。']);
MOBILE_DEPS.characters.maou=[...new Set([...(MOBILE_DEPS.characters.maou||[]),'imp','ogre'])];
function crownLine(nm){
 return {'地中急襲':'足元がお留守だ！','大砂震':'地ごと揺らしてやる！','魔軍召喚':'来い、我が眷属よ！','滅界魔砲':'この光で、空ごと焼き払う。'}[nm];
}
function crownReset(){
 for(const f of crown.flags)if(!f.done)f.flag.end();
 crown.goal=null;crown.flags=[];crown.jobs=[];crown.boss=crown.signal=crown.leap=null;crown.age=0;
}
function crownLater(t,fn){crown.jobs.push({t,fn,stamp:POWERS.stamp,owner:D.g});}
function crownBlade(from,v,damage,size,ice){
 const n=PROJ.length;
 shoot(from,v,{from:'p',geo:'fire',mat:duelSun,size,r:size*1.65,splash:size*4,dmg:damage,life:1.85,col:[ice?0x58eaff:0xffb43d,0xffffff],duelBolt:ice?'frost':'sun'});
 if(PROJ.length>n){const p=PROJ.at(-1);p.m.lookAt(from.clone().add(v));p.duelBlade=duelMissile(p.m,ice);}
}
function crownRanged(tg){
 if(!['captain','drak'].includes(charKey))return false;
 const m=mouthPos().clone(),ice=charKey==='drak';
 P.fireCd=C.br.cd;mixOnce(D.body.userData.mix,1.35);
 slashAt(m,P.yaw,C.br.col[0],5);
 crownBlade(m,tg.clone().sub(m).normalize().multiplyScalar(146),C.br.dmg*POW(),1.6,ice);return true;
}
function crownImpact(at,r,n,col,loft=0){
 shock(at,col,r);burst(at,22,[col,0xffefda],2,24,.55);smoke(at,9,6,1.5,0x947969,r*.36);
 for(const e of powerEnemies(at,r)){hitEnemy(e,n);if(loft&&!e.dead&&!e.fly&&!e.boss&&!e.perch){e.vy=loft;e.mesh.position.y+=.6;}}
 for(const b of BLD)if(!b.dead&&b.box.distanceToPoint(at)<r)hitBld(b,n*.65);
 shake(.42);sfx('crash',at,.65);
}
function crownSkill(k){
 const f=POWER_FWD(),side=new V3(f.z,0,-f.x),from=P.pos.clone(),target=(autoTarget()||from.clone().addScaledVector(f,105)).clone(),dir=target.clone().sub(from).normalize(),K=SPM();
 if(k==='iceLeap'){
  if(crown.leap)return true;
  const a=from.clone().lerp(target,Math.min(1,58/Math.max(1,target.distanceTo(from))));
  const to=powerLanding(a.x,a.z)||new V3(from.x,powerGround(from.x,from.z),from.z);
  magicCircle(to,0x47e5ff,17,.83);shock(gpos(from),0xc2ffff,9);
  crown.leap={from,to:to.clone().add(new V3(0,C.gOff,0)),t:0,K};P.inv=Math.max(P.inv,1);sfx('whoosh');return true;
 }
 if(k==='iceFan'||k==='sunFan'){
  const ice=k==='iceFan';
  for(let j=0;j<(ice?3:1);j++)crownLater(j*.21,()=>{
   const m=mouthPos().clone();slashAt(m,P.yaw,C.br.col[0],12);sfx('slash',m,.65);mixOnce(D.body.userData.mix,1.7);
   for(let i=ice?-1:-3;i<=(ice?1:3);i++){
    const v=dir.clone().applyAxisAngle(new V3(0,1,0),i*(ice?.17:.05)).multiplyScalar(151);
    crownBlade(m.clone().addScaledVector(side,i*(ice?1:5)),v,(ice?102:146)*K,ice?2.4:3,ice);
   }
  });return true;
 }
 if(k==='royalCall'){
  for(let i=0;i<3;i++)addSquad('army');
  const squads=PETS.filter(p=>p.squad&&p.id==='army');
  squads.forEach((p,i)=>{
   p.hp=p.max;for(const u of p.units){u.hp=88;u.m.visible=true;}
   magicCircle(p.g.position.clone(),0xffcc51,7,.9);
   crownLater(.2+i*.23,()=>{
    if(!PETS.includes(p))return;
    const m=p.armyGun.getWorldPosition(new V3()).add(new V3(0,2,0));
    const dest=target.clone().addScaledVector(side,(i-1)*8);
    shoot(m,lob(m,dest,115,14),{from:'p',geo:'fire',mat:MAT.ball,size:1.8,r:2.5,splash:16,dmg:142*K,grav:14,life:3,col:[0xffaa44]});glowFlash(m,0xffcb67,9);sfx('crash',m,.55);
   });
  });banner('三個小隊、展開！　総員15名・砲3門',1.85);return true;
 }
 if(charKey==='ground'&&k==='boulder'){
  const at=gpos(from).clone();D.erupt=.56;sfx('roar');crownImpact(at,24,86*K,0xffbc5a,19);
  crownLater(.49,()=>{D.cast=.52;fxQuake(at,1);crownImpact(at,51,190*K,0xffdf97,11);});return true;
 }
 if(charKey==='maou'&&k==='thunder'){
  if(!maouGiant()&&maouRecruitTargets(P.pos).length)maouRecruitStart();
  crownLater(maouGiant()?.1:MAOU_RECRUIT.windup+.12,()=>{
   const old=POWERS.allies.filter(q=>q.kind==='maou');for(const q of old)q.t=22;
   for(let i=old.length;i<6;i++){
    const a=P.yaw+i*Math.PI/3,at=powerLanding(from.x+13*Math.sin(a),from.z+13*Math.cos(a))||gpos(from).clone();
    const mid=i%2?'imp':'ogre';powerAlly('maou',{},at,{mid,h:i%2?3.7:5.3,t:22});magicCircle(at,0xcb77ff,4,.84);
   }
   banner('魔軍召喚　六体の眷属',1.45);
  });return true;
 }
 if(charKey==='maou'&&k==='gbeam'){
  const m=mouthPos().clone(),d=target.clone().sub(m).normalize(),width=4+(D.mf||0)*1.5;
  magicCircle(m,0xcc77ff,10,.9,d);sfx('charge',m,.6);
  crownLater(.34,()=>{
   const end=m.clone().addScaledVector(d,220),ray=new THREE.Line3(m,end);
   for(const b of BLD)if(!b.dead&&b.box.intersectsBox(new THREE.Box3().setFromPoints([m,end]).expandByScalar(width))){
    const c=b.box.getCenter(new V3());if(b.box.distanceToPoint(ray.closestPointToPoint(c,true,new V3()))<width)hitBld(b,180*K);
   }
   for(const e of powerEnemies(m,230)){const c=cpos(e);if(ray.closestPointToPoint(c,true,new V3()).distanceTo(c)<width+e.r)hitEnemy(e,242*K);}
   for(const [r,col,op] of [[1.5,0x7827eb,.32],[1,0xae48ff,.76],[.43,0xffeaff,1]]){
    const o=new THREE.Mesh(new THREE.CylinderGeometry(1,1,220,24,1,true),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:op,depthWrite:false,side:THREE.DoubleSide}));
    o.position.lerpVectors(m,end,.5);o.quaternion.setFromUnitVectors(new V3(0,1,0),d);
    fxAdd(o,1.12,(o,t)=>{o.scale.x=o.scale.z=r*width*Math.min(1,t*11,(1-t)*5);o.material.opacity=op*(1-t*t);});
   }
   crownImpact(target,21,119*K,0xbc5aff);smoke(target,18,13,2.2,0x534062,14);
  });return true;
 }
 return false;
}

// Wave-specific tactics. All clocks run in simulation time.
const crownPlan={
 town:['城下の防衛線','塔の射手を落とせ','援軍の砲列を崩せ','重騎士の金の刃をかわせ','左右の護衛車を破壊せよ'],
 castle:['王城包囲戦','城壁の砲台を沈黙させろ','騎士団の包囲を突破せよ','巨大化に備えろ','勇者の護衛を引き離せ','踏みつけの外へ逃げろ'],
 sea:['最後の艦隊','船団の側面を突け','飛竜の群れを迎え撃て','一斉砲撃をすり抜けろ','空中戦艦の真下を離れろ']
};
const crownLines={
 siegecart:['王国の技師','左右の二両で挟め！　中央、照準を合わせろ！','左右から挟む？　なら、片方ずつ潰すまでだ。'],
 walker:['王','城門を破ったつもりか？　今度は城がお前を踏み潰す！','あの巨体だ。足を上げたら、次に踏む場所が分かる。'],
 battleship:['艦長','全艦、横列を組め！　逃げ道ごと海に沈めろ！','砲列が光った。隙間を抜けるぞ！'],
 bigairship:['空中戦艦の将軍','ここが王国最後の空だ。主砲、地上を掃け！','海も空も、もう逃げ場はない。ここで決める！']
};
const crownHud=document.createElement('div');
crownHud.style.cssText='position:fixed;top:clamp(88px,15vh,148px);left:50%;transform:translateX(-50%);text-align:center;pointer-events:none;z-index:11;white-space:nowrap;font:800 clamp(11px,1.5vw,16px) system-ui;letter-spacing:.06em;text-shadow:0 2px 3px #000;display:none';
crownHud.innerHTML='<div style="padding:5px 24px;color:#ffdf98;background:linear-gradient(90deg,transparent,#0d172ae8 16% 84%,transparent);border-bottom:1px solid #e6b86688"></div><div style="color:white;padding:3px"></div>';
document.body.appendChild(crownHud);
function crownWave(){
 if(!kingdomChapter())return;
 for(const f of crown.flags)if(!f.done)f.flag.end();
 crown.flags=[];crown.signal=null;crown.age=0;
 const alive=EN.filter(e=>!e.dead),key=STAGES[stage].key;
 const knights=alive.filter(e=>e.crownKnight);
 knights.forEach((e,i)=>e.duelCd=1.3+i*1.2);
 const units=[...knights,...alive.filter(e=>e.type==='soldier'&&!e.crownKnight&&!e.perch)];
 for(let i=0;i<Math.min(units.length,3);i++){
  const e=units[Math.floor(i*units.length/3)];
  crown.flags.push({e,flag:squadStandard(e,i,new V3(0,0,1))});
 }
 const b=crown.boss=alive.find(e=>e.boss&&crownLines[e.type])||null;
 if(b){
  b.crownTime=3.6;b.crownPhase=0;
  if(b.type==='siegecart')b.escorts=alive.filter(e=>e!==b&&e.type==='siegecart');
 }
 crown.goal=crownPlan[key][wave+1]||curWaves()[wave].name;
}
function crownWarning(b){
 const sea=STAGES[stage].key==='sea',walker=b.type==='walker',sky=b.type==='bigairship';
 const base=P.pos.clone().addScaledVector(P.vel,.22),v=base.clone().sub(cpos(b));v.y=0;v.normalize();
 const axis=sky?v:new V3(v.z,0,-v.x),r=walker?20:sky?12:9;
 const spots=(walker?[0]:b.crownPhase?[-2,-1,0,1,2]:[-1,0,1]).map(i=>{
  const at=base.clone().addScaledVector(axis,i*r*2.15);
  at.y=Math.max(sea?WATER:-Infinity,floorAt(at.x,at.z))+.42;return at;
 });
 const delay=EASY?2.25:1.75,col=sky?0xba75ff:walker?0xffa230:0xff4731;
 const sig=crown.signal={spots,alt:base.y,delay,t:0,r,col,name:walker?'震脚':sky?'縦列爆撃':sea?'艦隊一斉射':'三連砲撃'};
 sfx('charge',cpos(b),.68);
 for(const at of spots){
  const ring=new THREE.Mesh(new THREE.RingGeometry(.89,1,64),new THREE.MeshBasicMaterial({color:col,transparent:true,side:THREE.DoubleSide,depthWrite:false}));
  ring.rotation.x=-Math.PI/2;ring.position.copy(at);ring.scale.setScalar(r);
  fxAdd(ring,delay+.15,(o,t)=>{o.visible=crown.signal===sig;o.material.opacity=.7+.29*Math.sin(t*29);});
  magicCircle(at,col,r,delay);
  const a=cpos(b).clone(),end=at.clone().add(new V3(0,Math.max(0,base.y-at.y),0));
  if(end.y-at.y>9)magicCircle(end,col,r,delay);
  const path=new THREE.Line(new THREE.BufferGeometry().setFromPoints([a,end]),new THREE.LineBasicMaterial({color:col,transparent:true,opacity:.65}));
  fxAdd(path,delay+.15,o=>o.visible=crown.signal===sig);
  const m=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),addMat(col));
  fxAdd(m,delay+.25,o=>{o.visible=crown.signal===sig;const p=Math.min(1,sig.t/delay);o.position.lerpVectors(a,end,p);o.position.y+=28*Math.sin(Math.PI*p);o.scale.setScalar(1.6+p);});
 }
}
function crownTick(dt){
 if(state!=='play'||PAUSED||LVUP||!(dt>0)||P.hp<=0)return;
 for(const q of [...crown.jobs])if((q.t-=dt)<=0){crown.jobs.splice(crown.jobs.indexOf(q),1);if(q.owner===D.g&&q.stamp===POWERS.stamp)q.fn();}
 const l=crown.leap;
 if(l){
  const t=Math.min(1,(l.t+=dt)/.85);P.pos.lerpVectors(l.from,l.to,t);P.pos.y+=Math.sin(Math.PI*t)*(DUN.on?8:21);
  P.vy=0;P.vel.set(0,0,0);P.onGround=t>=1;D.g.position.copy(P.pos);
  if(t>.57&&!l.cut){l.cut=true;mixOnce(D.body.userData.mix,1.65);sfx('slash');}
  if(t>=1){crown.leap=null;slashAt(P.pos,P.yaw,0x59faff,19);crownImpact(gpos(P.pos),23,265*l.K,0x59eaff,15);}
 }
 if(!kingdomChapter())return;
 crown.age+=dt;
 for(const f of crown.flags)if(!f.done){if(f.e.dead||!f.e.mesh.parent){f.flag.end();f.done=true;}else f.flag.tick(crown.age);}
 for(const e of EN)if(e.crownKnight&&!e.dead&&(!EASY||e===EN.find(q=>q.crownKnight&&!q.dead)))duelCast(e,dt,P.pos.distanceTo(e.mesh.position),false);
 const b=crown.boss;
 if(!b||b.dead){
  if(b?.dead&&!b.crownBroken){
   b.crownBroken=true;const p=cpos(b).clone();smoke(p,18,15,2.6,0x504547,14);shock(gpos(p),0xffc459,32);
   for(let i=0;i<5;i++)crownLater(i*.14,()=>{const q=p.clone().add(new V3(Math.sin(i*3)*10,i*2,Math.cos(i*3)*8));glowFlash(q,0xffb342,16);burst(q,18,[0xffcc61,0xff6531],3,24,.8);});
  }
  crown.signal=null;return;
 }
 if(!b.crownPhase&&b.hp<b.maxHp*.5){
  b.crownPhase=1;b.crownTime=Math.min(1.7,b.crownTime);shake(.6);smoke(cpos(b),14,9,2,0x483d39,10);
  banner('装甲破損！　攻撃間隔が短くなる',1.8);
 }
 if(!crown.signal&&(b.crownTime-=dt)<0&&!BTK.on&&!CINE.k)crownWarning(b);
 const s=crown.signal;
 if(s&&(s.t+=dt)>=s.delay){
  let hit=false;
  for(const a of s.spots){
   if(Math.hypot(a.x-P.pos.x,a.z-P.pos.z)<s.r&&Math.abs(P.pos.y-s.alt)<s.r+7)hit=true;
   pillar(a,s.col,4,36,.48);shock(a,s.col,s.r);smoke(a,8,8,1.5,0x615247,6);burst(a,12,[s.col,0xffe579],2,24,.7);
  }
  if(hit&&!(P.inv>0))hurt(EASY?9:21,false);
  shake(.46);sfx('crash');b.crownTime=b.crownPhase?4.6:7;crown.signal=null;
 }
}
function crownRender(){
 const enabled=state==='play'&&kingdomChapter()&&wave>=0&&!PAUSED&&!LVUP&&!BTK.on&&!TK.cur&&ultT<=0&&crown.goal;
 crownHud.style.display=enabled?'block':'none';if(!enabled)return;
 const intro=CINE.k===2,small=innerWidth<650;
 crownHud.style.top=intro?'auto':small?'27%':'clamp(86px,16vh,150px)';
 crownHud.style.bottom=intro?'16%':'auto';
 crownHud.style.fontSize=intro?'clamp(15px,2.3vw,27px)':'clamp(11px,1.5vw,16px)';
 if(!intro&&!crown.signal&&(bannerT>0||CINE.k)){crownHud.style.display='none';return;}
 const s=crown.signal,b=crown.boss,esc=b?.escorts?.filter(e=>!e.dead).length;
 const title=intro?curWaves()[wave].name:crownPlan[STAGES[stage].key][0]+'　'+combatWaveNumber(wave)+' / '+combatWaveNumber(curWaves().length-1);
 const msg=s?s.name+'　範囲外へ　'+Math.max(0,s.delay-s.t).toFixed(1)+'秒':b?.dead?'残敵を掃討せよ':b?.escorts&&!esc?'中央の砲車に集中攻撃':crown.goal;
 const a=crownHud.firstChild,d=crownHud.lastChild;
 if(a.textContent!==title)a.textContent=title;
 if(d.textContent!==msg){d.textContent=msg;d.style.background=s?'#931923de':'linear-gradient(90deg,transparent,#0a1027ba,transparent)';}
}
{const hit=hitEnemy;hitEnemy=function(e,n){
 if(e===crown.boss&&e.escorts?.some(o=>!o.dead))n*=.65;
 return hit.apply(this,[e,n,...Array.from(arguments).slice(2)]);
};}
{const tick=powerBurrowTick;powerBurrowTick=function(dt){
 const q=POWERS.burrow;tick(dt);if(!q||!D.worm)return;
 if(!POWERS.burrow){sfx('roar');crownImpact(gpos(P.pos),25,81*SPM(),0xffce80,17);return;}
 if(q.t>.23&&Math.floor(q.t*12)!==Math.floor((q.t-dt)*12)){
  const a=gpos(P.pos);smoke(a,4,5,1,0xbda07d,4);shock(a,0xe3b574,8);q.swept??=new Set();
  for(const e of powerEnemies(a,12))if(!q.swept.has(e)){q.swept.add(e);hitEnemy(e,83*SPM());}
 }
};}


function crownDialogue(){
 if(!kingdomChapter())return null;
 const b=EN.find(e=>!e.dead&&e.boss&&crownLines[e.type]);if(!b)return null;
 const [who,line,reply]=crownLines[b.type];return [[who,line],['ME',reply]];
}

// Begin close to the battle line, then lift to reveal the formation.
function crownPose(){
 if(CINE.k!==2||!kingdomChapter()||!crown.goal||CINE.tg.fort)return false;
 const b=crown.boss&&!crown.boss.dead?crown.boss:null,T=CINE.tg;
 if(!Number.isFinite(T.x+T.y+T.z+T.r))return false;
 const center=b?cpos(b).clone():new V3(T.x,T.y,T.z),u=CINE.t/CINE.d;
 const a=Math.atan2(P.pos.x-center.x,P.pos.z-center.z)+(u-.5)*.84;
 const r=(b?Math.max(32,b.r*3.6):Math.max(54,T.r*1.5))*Math.max(1,1/Math.max(.48,cam.aspect));
 const dist=r*(b?1.24-.37*u:.88+.28*u);
 const eye=center.clone().add(new V3(Math.sin(a)*dist,dist*(b?.22+.12*u:.35+.45*u),Math.cos(a)*dist));
 eye.y=Math.max(eye.y,floorAt(eye.x,eye.z)+6,WATER+5);
 if(cineBlock(eye,center)>0)return false;
 CINE.p.copy(eye);CINE.l.copy(center);CINE.fov=49;return true;
}
