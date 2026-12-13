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
 if(id==='maou')return s==='sp'?'chara/demon.webp':'chara/sk/maou_'+s+'.webp';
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
function crownReset(){if(typeof reignClear==="function")reignClear();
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
 if(charKey==='maou')return reignBolt(tg);if(!['captain','drak'].includes(charKey))return false;if(charKey==='drak')reignHold(.32);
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
  const a=from.clone().lerp(target,Math.min(1,105/Math.max(1,target.distanceTo(from))));
  const to=powerLanding(a.x,a.z)||new V3(from.x,powerGround(from.x,from.z),from.z);
  magicCircle(to,0x47e5ff,24,1.24);shock(gpos(from),0xc2ffff,9);
  crown.leap={from,to:to.clone().add(new V3(0,C.gOff,0)),t:0,K};P.inv=Math.max(P.inv,1.42);reignHold(1.45);sfx('whoosh');return true;
 }
 if(k==='iceFan'||k==='sunFan'){
  const ice=k==='iceFan';if(ice)reignHold(.85);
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
 if(charKey==='maou'&&(k==='thunder'||k==='gbeam')){reignMagic(k==='gbeam',K);return true;}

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
 reignTick(dt);for(const q of [...crown.jobs])if((q.t-=dt)<=0){crown.jobs.splice(crown.jobs.indexOf(q),1);if(q.owner===D.g&&q.stamp===POWERS.stamp)q.fn();}
 const l=crown.leap;
 if(l){
  const t=Math.min(1,(l.t+=dt)/1.22);P.pos.lerpVectors(l.from,l.to,t);P.pos.y+=Math.sin(Math.PI*t)*(DUN.on?12:CAVE.on?22:43);
  P.vy=0;P.vel.set(0,0,0);P.onGround=t>=1;D.g.position.copy(P.pos);
  if(t>.24&&t<.88)burst(P.pos,2,[0x47e5ff,0xcfffff],1.2,8,.33);if(t>.62&&!l.cut){l.cut=true;mixOnce(D.body.userData.mix,1.65);sfx('slash');}
  if(t>=1){crown.leap=null;reignHold(.24);shock(gpos(P.pos),0xc3ffff,34);slashAt(P.pos,P.yaw,0x59faff,19);crownImpact(gpos(P.pos),32,310*l.K,0x59eaff,15);}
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
 if(!POWERS.burrow){D.breach=1.55;surgeTrail({playerWorm:D.g},P.pos,true);sfx('roar');crownImpact(gpos(P.pos),25,81*SPM(),0xffce80,17);return;}
 if(q.t>.23&&Math.floor(q.t*12)!==Math.floor((q.t-dt)*12)){
  const a=gpos(P.pos);surgeTrail({playerWorm:D.g},a,false);smoke(a,4,5,1,0xbda07d,4);shock(a,0xe3b574,8);q.swept??=new Set();
  for(const e of powerEnemies(a,12))if(!q.swept.has(e)){q.swept.add(e);hitEnemy(e,83*SPM());}
 }
};}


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

// 王国編のプレイヤーにも本編と同じ巨体・潜行・魔法陣を使用。
const reignHeight=14.2*MSC.sc;
Object.assign(MAOUF[0],{w:15,h:reignHeight,d:12,spd:23,nm:'魔王'});
delete RFORMS.maou;
Object.assign(CH.maou,{hp:920,range:235,dashN:'転移',dashD:'前方へ瞬間移動。消えている間は無敵。',tag:'飛行・魔軍と魔砲',portrait:'chara/demon.webp'});
Object.assign(CH.ground,{hp:1120,camB:45,camU:18,range:170,dashN:'潜る',dashD:'地中を移動し、もう一度押すと飛び出して周囲を吹き飛ばす。'});
Object.assign(CH.ground.mel,{r:19,dmg:128});
Object.assign(CH.maou.br,{dmg:82,cd:.58,spd:169,splash:10,size:2.5});
SKDASH['転移']='dash_dodge';SKDASH['潜る']=SKDASH['浮上']='dash_charge';
crownDescribe('maou','空から紫の魔弾を放つ。転移で間合いを変え、眷属と共に敵陣を焼き払う。',['召喚・魔光線','魔物を6体呼び出し、紫のレーザーで援護する。'],['終焉の魔砲','金色のレーザーを6連射。最後に巨大な紫の光線で敵陣を貫く。']);
crownDescribe('ground','砂を噴き上げて地中を進む。敵の足元で浮上すると、巨体で周囲を突き上げる。',['地中急襲','敵の真下まで自動で潜行し、一気に跳ね上がる。'],['大砂震','咆哮とともに身を反らし、地面を叩き割る。']);
for(const id of ['ground','maou']){
 const c=CH[id],card=document.querySelector('#cards [data-k="'+id+'"]');
 card.querySelector('.tag').textContent=c.tag;
 SKPOOL[id]=[c.sp,c.sp2];
}
const reign={shot:null};
for(const key of ['town','castle','sea'])MOBILE_DEPS.stages[key]=[...new Set([...(MOBILE_DEPS.stages[key]||[]),'captain','soldier'])];
function reignDismiss(){
 const q=reign.shot;
 if(q?.guard){q.flag.end();rideRelease(q.guard);scene.remove(q.guard);q.guard=null;}
}
function reignGuard(q){
 const pos=powerLanding(P.pos.x+Math.sin(P.yaw)*26,P.pos.z+Math.cos(P.yaw)*26);
 if(!pos)return;
 const g=q.guard=new THREE.Group();g.position.copy(pos);g.rotation.y=P.yaw+Math.PI;
 for(const i of [-1,0,1]){
  const m=makeProxy(2.8,i?4.5:5.5,2.7,0x626479,false);
  attachModel(m,i?'soldier':'captain',0,true);
  const ax=i*3.8,az=i?-2.4:0;
  const x=pos.x+ax*Math.cos(g.rotation.y)+az*Math.sin(g.rotation.y),z=pos.z-ax*Math.sin(g.rotation.y)+az*Math.cos(g.rotation.y);
  m.position.set(ax,powerGround(x,z)-pos.y,az);g.add(m);
  const mix=m.userData.mix;
  if(mix){
   mix.mx.stopAllAction();
   if(mix.idle){mix.cur=mix.acts[mix.idle.name];mix.cur.reset().play();}
   else mix.mx.getRoot().traverse(o=>{if(o.isSkinnedMesh)o.skeleton.pose();});
   mix.mx.update(0);mix.silentRank1212=mix.royalStride1120=true;
  }
  m.userData.reignSole={mesh:m,party1120:{samples:dinoFootSamples(m)},floor:powerGround(x,z)};

 }
 scene.add(g);q.flag=squadStandard({mesh:g},0,POWER_FWD());q.flag.tick(0);
}

function reignClear(){reignDismiss();
 if(D){if(D.reignCast)D.reignCast.on=false;D.reignCast=null;D.brace=0;D.breach=0;}
 reign.shot=null;
}
function reignHold(t){D.brace=Math.max(t,D.brace||0);P.vel.x=P.vel.z=0;}
function reignMuzzle(){
 const f=POWER_FWD();
 return P.pos.clone().addScaledVector(f,11).add(new V3(0,4,0));
}
function reignBolt(tg){
 const m=reignMuzzle(),v=tg.clone().sub(m).normalize().multiplyScalar(C.br.spd);
 shoot(m,v,{from:'p',geo:'bolt',mat:C.br.mat,size:2.6,r:3,dmg:82*POW(),splash:10,life:1.7,col:[0xae4dff,0xffbaff],trail:[0xc460ff,0x7e25ff]});
 P.fireCd=.58;glowFlash(m,0xb84aff,7,.19);sfx('zap',m,.24);return true;
}
function reignSpawn(){
 for(const q of POWERS.allies.filter(q=>q.kind==='maou'))powerAllyRemove(q);
 for(let i=0;i<6;i++){
  const a=P.yaw+(i-2.5)*.56;
  const at=powerLanding(P.pos.x+25*Math.sin(a),P.pos.z+25*Math.cos(a)),air=!at||i%2===0;
  const p=air?P.pos.clone().add(new V3(24*Math.sin(a),-5,24*Math.cos(a))):at;
  maouGate1213(p.clone().add(new V3(0,3,0)),5,'call',1.05);
  powerAlly('maou',{},p,{mid:air?'imp':'ogre',h:air?5.8:9,fly:air,t:22});
 }
}
function reignAim(index=0){
 const m=reignMuzzle(),f=POWER_FWD();
 const list=powerEnemies(m,234).filter(e=>cpos(e).clone().sub(m).dot(f)>0);
 const target=list[index%list.length];
 return target?cpos(target).clone():autoTarget()?.clone()||gpos(m.clone().addScaledVector(f,130));
}
function reignMagic(big,K){
 if(D.reignCast)return;
 const U={t:0,cast:big?1.55:.64,second:big};
 const q=D.reignCast={on:true,playerAim:reignAim(),playerSource:reignMuzzle,e:{},ult:U,count:0,K};
 q.pos=P.pos.clone();q.axis=POWER_FWD();q.H=reignHeight;q.orb={visible:false};q.e.mesh=D.g;q.focus=q.playerAim.clone();
 poseSet(q.e,1);
 if(q.e.poseB?.LeftHand&&q.e.poseB.RightHand)q.playerSource=()=>duelOrigin(q);
 else q.e.poseB=null;
 if(!big)reignSpawn();
 maouDarkCharge1212(q,U);sfx('charge',P.pos,.7);
 P.inv=Math.max(P.inv,U.cast+.32);
}
function reignRay(q,gold){
 const U=q.ult,big=U.second&&!gold,at=q.playerAim.clone(),m=gold&&q.e.poseB?q.e.poseB[q.count%2?'RightHand':'LeftHand'].getWorldPosition(new V3()):q.playerSource(),v=at.clone().sub(m).normalize();
 const r=gold?1.75:big?8.2:3.7,finish=at.clone().addScaledVector(v,gold?3:18),ray=new THREE.Line3(m,finish);
 const g=new THREE.Group();g.name=gold?'sunLance':big?'imperialRay':'summonRay';
 const layers=gold?[[1.85,0xff9a00,.51],[1,0xffe020,1],[.45,0xffffde,1]]:[[1.42,0x6f0aea,.36],[1,0x9120ff,.96],[.63,0xe887ff,.94],[.31,0xfffaff,1]];
 for(const [w,col,opacity] of layers){
  const o=new THREE.Mesh(new THREE.CylinderGeometry(w,w,1,24,1,true),new THREE.MeshBasicMaterial({color:col,transparent:true,depthWrite:false,opacity,side:THREE.DoubleSide}));
  o.renderOrder=2+g.children.length;o.userData.alpha=opacity;g.add(o);
 }
 fxAdd(g,gold?.32:big?1.48:.92,(o,t)=>{
  if(!q.on||state!=='play'){o.visible=false;return;}
  const a=gold?m:q.playerSource(),d=finish.clone().sub(a),l=d.length()*Math.min(1,t*10);
  d.normalize();o.position.copy(a).addScaledVector(d,l/2);o.quaternion.setFromUnitVectors(new V3(0,1,0),d);
  const width=r*Math.min(1,t*15,(1-t)*4)*(1+.06*Math.sin(t*90));
  o.scale.set(width,l,width);o.children.forEach(h=>h.material.opacity=h.userData.alpha*Math.min(1,(1-t)*5));
 });
 if(!gold)maouDarkRelease1212(q,U);
 else for(let i=0;i<4;i++){
  const ring=new THREE.Mesh(new THREE.RingGeometry(.87,1,32),addMat(0xffff62));
  ring.quaternion.setFromUnitVectors(new V3(0,0,1),v);
  fxAdd(ring,.31,(o,t)=>{o.position.lerpVectors(m,at,(i*.25+t*1.6)%1);o.scale.setScalar(3.2*(1-t));});
 }
 for(const e of powerEnemies(m,270)){
  const c=cpos(e);if(ray.closestPointToPoint(c,true,new V3()).distanceTo(c)<r+e.r)hitEnemy(e,(gold?58:big?386:208)*q.K);
 }
 treeDamageBeam(m,finish,r,100*q.K);
 for(const b of BLD)if(!b.dead&&b.box.distanceToPoint(ray.closestPointToPoint(b.box.getCenter(new V3()),true,new V3()))<r)hitBld(b,(gold?40:230)*q.K);
 sfx('zap',m,gold?.36:.9);
 if(gold){glowFlash(at,0xffdf50,10,.26);burst(at,6,[0xffdd44,0xffed90],1.2,12,.31);}
 else{
  crownImpact(at,big?32:17,(big?177:87)*q.K,0xb849ff,14);smoke(at,big?34:14,15,2.4,0x574367,18);
  if(big){const ground=gpos(at);shock(ground,0xdb90ff,43);debris(ground,30,[0x655561,0xb68472,0x4d4651],2.4);}
 }
}
function reignTick(dt){reignDismiss();
 D.brace=Math.max(0,(D.brace||0)-dt);
 if(D.worm){
  D.breach=Math.max(0,(D.breach||0)-dt);
  const buried=wormArenaBuried1120(),name=buried?'浮上':'潜る';
  C.dashN=name;if($('tdash').textContent!==name)$('tdash').textContent=name;if($('sk0').dataset.nm!==name)$('sk0').dataset.nm=name;
  if(buried){
   D.ridge=(D.ridge||0)-dt;
   if(D.ridge<=0){D.ridge=.12;const at=gpos(P.pos);surgeTrail({playerWorm:D.g},at,false);debris(at,4,wormPalette1120,.8);smoke(at,3,4,.68,0xc99c67,3);}
  }
 }
 const q=D.reignCast;if(!q)return;
 const u=q.ult;u.t+=dt;
 if(u.second&&q.count<6&&u.t>=.1+q.count*.21){
  q.playerAim=reignAim(q.count++);reignRay(q,true);
 }
 if(!u.fired&&u.t>=u.cast){u.fired=true;q.playerAim=reignAim();reignRay(q,false);}
 if(u.t>=u.cast+(u.second?1.52:1.08)){D.reignCast=null;q.on=false;}
}
{const toggle=wormArenaToggle1120;wormArenaToggle1120=function(){
 if(!toggle())return false;
 const a=gpos(P.pos);
 if(D.wormBuried1120){D.breach=0;shock(a,0xc19565,12);sfx('whoosh',a,.6);}
 else{
  D.breach=1.55;P.inv=Math.max(P.inv,.72);
  surgeTrail({playerWorm:D.g},a,true);sfx('roar',a,.75);debris(a,22,wormPalette1120,2.1);
  crownImpact(a,23,112*POW(),0xffbc68,19);
 }
 return true;
};}
{const old=maouBlinkCast;maouBlinkCast=function(){
 const prev=MAOU_SHADOW.move,r=old.apply(this,arguments),s=MAOU_SHADOW.move;if(s===prev)return r;
 if(s?.blink){maouGate1213(s.from,17,'entry',.72);maouGate1213(s.to,17,'exit',.78);}
 return r;
};}


// 台詞とカメラの切り替えを同じ行に結び付ける。
const reignScript={
 town:[
 ['王国の隊長','門を閉めろ！　橋の向こうに、まだ村人がいる！','なら、橋を空けろ。俺が追っているのは王だ。','……弓隊、塔へ！　橋には一発も落とすな！','archer'],
 ['王国の技師','荷車がつかえた！　大砲が三門、まだ門の外です！','それで門を閉めないのか。親切だな。','笑うなよ。砲口は全部、お前を向いてる。','cannon'],
 ['王国の隊長','竜騎士、影を重ねろ！　空を見上げたところを俺が斬る！','教えてくれて助かった。先にあんたを倒す。','来い。王都までの道は、この一歩だ。','soldier'],
 ['王国の技師','竜ごろし、前進！　左右の護衛車、装甲をつなげ！','三両で一つか。じゃあ、端から剥がすぞ。','待て、そこはまだ試験中だ！','siegecart']],
 castle:[
 ['王','城門は開けておけ。庭まで招いてやろう。','ずいぶん物騒な出迎えだ。大砲が六つも見える。','七つだ。真上を見よ。','cannon'],
 ['王国の隊長','町の橋には傷一つなかった。約束を守ったな。','なら、そこを通してくれ。','それはできん。俺も一つ、王と約束をした。','soldier'],
 ['魔術師','兵を下げた。ここから先、相手は私一人だ。','一人で城門を塞ぐつもりか？','そのくらいの大きさには、なれる。','wizard'],
 ['勇者','王が港へ着くまで、あと少し。ここで止める！','おい。今、行き先を言ったぞ。','……聞かなかったことにしてくれ。','hero'],
 ['王','港まで歩くのは久しぶりだ。','城ごと歩く奴があるか！','足元に気をつけよ。次の一歩は、そこだ。','walker']],
 sea:[
 ['艦長','港の鎖が切れた！　陛下の船を沖へ逃がせ！','あの船だけ帆の色が違う。ずいぶん目立つな。','だから金色はやめろと申し上げたのに！','ship'],
 ['王国の隊長','今度は空も海も、こちらのものだ。','橋を守っていたあんたが、ずいぶん遠くまで来たな。','ここを抜かれたら、帰る場所がなくなるんでな。','dknight'],
 ['艦長','右舷、斉射用意！　砲声が一つになるまで待て！','一発目をしのげば、次を込める隙がある。','その一発で、海ごとひっくり返してやる！','battleship'],
 ['空中戦艦の将軍','陛下、雲の上なら安全です。地上の敵など……','上からだと、船底の穴は見えないらしいな。','総員、下を見ろ！　主砲、真下へ！','bigairship']]
};
const reignReplies={
 drak:['橋は斬らん。王のところまで、跳び越えてやる。','城壁の高さを自慢する前に、俺の跳躍を見ておけ。','帆柱を足場にすれば、空まで届く。'],
 ground:['橋は渡らん。俺は、その下を通る。','城の重さが分かるぞ。地面が震えてる。','波止場の下まで声が響いてるぞ、艦長。'],
 maou:['橋には触れぬ。余が欲しいのは、王の首だけだ。','この城にはよい眺めの部屋があるな。そこへ転移しよう。','旗など要らぬ。王の震える音で分かる。'],
 captain:['橋の民を先に逃がせ。俺たちも、かつては同じ旗の下にいた。','砲台の位置は知っている。ここで新兵を鍛えたのは俺だ。','金の帆は囮だ。陛下の癖は俺が一番よく知っている。']
};
function crownDialogue(){
 if(!kingdomChapter())return null;
 const row=reignScript[STAGES[stage].key]?.[wave];if(!row)return null;
 const [who,opening,answer,reply]=row;
 return [[who,opening],['ME',wave===0&&reignReplies[charKey]?.[stage]||answer],[who,reply]];
}
function reignStart(lines){
 const key=STAGES[stage].key,role=reignScript[key]?.[wave]?.[4];
 const alive=EN.filter(e=>!e.dead);
 const actor=alive.find(e=>e.boss&&e.type===role)||alive.find(e=>e.crownKnight&&role==='soldier')||alive.find(e=>e.type===role)||alive.find(e=>e.boss)||alive[0];
 reignDismiss();
 reign.shot={actor,lines,stage,wave};
 D.g.position.copy(P.pos);D.g.rotation.set(0,P.yaw,0,'YXZ');D.g.visible=true;
 if(D.worm){
  D.wormBuried1120=false;D.wormDepth1120=0;D.worm.root.position.y=-C.gOff;
  poseSandworm1120(D.worm,{time:0,emerge:.85,length:2.42,covered:1});
 }
 if(lines[0][0]==='王国の隊長'&&stage!==2)reignGuard(reign.shot);
 crownHud.style.display='none';
 TK.q.length=0;TK.cur=null;voStop();talk(lines);
}
function reignExit(){
 const lines=[
 [['王国の技師','竜ごろしが……鉄くずだ。もう撃てない。'],['ME','だったら、その車で怪我人を運べ。城へは俺だけで行く。']],
 [['勇者','遅かったな。王はもう海の上だ。'],['ME','そうか。なら、あの鐘を鳴らせ。'],['勇者','撤退の合図を？　……分かった。もう十分だ。']],
 [['王','……なぜ、とどめを刺さぬ。'],['ME','町の橋を直せ。あんたの兵が、命懸けで守った橋だ。'],['王','分かった。王の名において、ここに戦を終える。']]
 ][stage];
 if(lines){reignStart(lines);reign.shot.actor=null;}
}
function reignCamera(){
 const q=reign.shot,line=TK.cur;
 if(!q||q.stage!==stage||q.wave!==wave||!line||!q.lines.some(l=>l[1]===line[1]))return;
 const guard=q.guard;
 if(guard)q.flag.tick(TK.t);
 const me=line[0]==='ME'||!guard&&(!q.actor||q.actor.dead),e=q.actor;
 if(me){D.g.position.copy(P.pos);D.g.visible=true;}
 if(guard){
  guard.visible=!me;
  if(!me)for(const m of guard.children){
   const u=m.userData.reignSole;if(!u)continue;
   const low=squadSole(u);if(Number.isFinite(low))m.position.y+=u.floor-low;
   if(m.userData.mix?.idle)m.userData.mix.mx.setTime(TK.t);
  }
 }
 const tall=me?(D.worm?21:Math.max(4,2*C.gOff)):guard?5.5:Math.max(4.5,e.r*2.15,e.hc*2);
 const center=me?P.pos.clone():guard?guard.position.clone().add(new V3(0,2.75,0)):cpos(e).clone();
 if(me&&D.worm){center.y+=6;poseSandworm1120(D.worm,{time:TK.t,emerge:.85+.14*Math.sin(TK.t*2),bite:.5+.5*Math.sin(TK.t*9),length:2.42,covered:1});}
 const angle=me?P.yaw:Math.atan2(P.pos.x-center.x,P.pos.z-center.z);
 const k=clamp(TK.t/3,0,1),yaw=angle+(me?1:-1)*(.71-.33*k);
 const radius=(me?1.38:guard?1.37:2.1)*tall*Math.max(1,.72/cam.aspect)*(1.12-.16*k);
 const eye=center.clone().add(new V3(Math.sin(yaw)*radius,radius*(me?.12:guard?.09:.25),Math.cos(yaw)*radius));
 eye.y=Math.max(eye.y,floorAt(eye.x,eye.z)+2,WATER+2);
 center.y-=tall*.08;
 if(cineBlock(eye,center)>0)eye.y+=radius*.64;
 cam.position.copy(eye);cam.lookAt(center);cam.updateMatrixWorld();
}


function reignView(){
 const q=D?.reignCast,l=crown.leap;
 if(state!=='play'||(!q&&!l)||PAUSED||LVUP||presentationHold())return;
 let k,eye,look;
 if(q){
  const U=q.ult;
  q.pos.copy(P.pos);
  if(q.e.poseB)duelArms(q,q.e.poseB,U);
  k=rigSm(U.t/.33)*(1-rigSm((U.t-U.cast-(U.second?.92:.58))/.48));
  const v=q.axis,right=new V3(v.z,0,-v.x),narrow=cam.aspect<1;
  look=P.pos.clone().lerp(q.focus,narrow?.29:.36);look.y+=6;
  eye=look.clone().addScaledVector(right,narrow?58:73).addScaledVector(v,narrow?-97:-49);
  eye.y+=narrow?52:28;
 }else{
  const t=l.t/1.22;
  k=rigSm(t/.24)*(1-rigSm((t-.73)/.27));
  const f=POWER_FWD(),right=new V3(f.z,0,-f.x);
  look=P.pos.clone().lerp(l.to,.24);
  eye=P.pos.clone().addScaledVector(f,-35).addScaledVector(right,cam.aspect<1?12:25);
  eye.y+=18;
 }
 eye.y=Math.max(eye.y,Math.max(WATER,floorAt(eye.x,eye.z))+6);
 if(DUN.on||CAVE.on||window.CAMOV)return;
 const prev=cam.quaternion.clone();
 cam.position.lerp(eye,k);cam.lookAt(look);cam.quaternion.slerp(prev,1-k);cam.updateMatrixWorld();
}

