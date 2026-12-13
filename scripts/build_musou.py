from pathlib import Path
import re,sys
R=Path(__file__).resolve().parent.parent;src=Path(sys.argv[1]) if len(sys.argv)>1 else R/'source/game.html';out=Path(sys.argv[2]) if len(sys.argv)>2 else R/'musou.html'
s=src.read_bytes().decode('utf8');assert 'MUSOU_EDITION_1118' not in s
def change(a,b):
 global s
 assert s.count(a)==1,a;s=s.replace(a,b,1)
change('function scnHas(n){return !!SCK[n]', 'function scnHas(n){return Number(n)!==1&&!!SCK[n]')
change('function setScn(n){SCN=scnHas(n)?n:1;', 'function setScn(n){SCN=scnHas(n)?Number(n):2;')
for key in ['save','scn','best','easy']:s=s.replace("'dragon_"+key+"'","'dragon_musou_"+key+"_v1'")
head='''<!-- MUSOU_EDITION_1118 -->
<script>/* Preserve the original save; migrate only an existing non-story campaign. */
try{const n=Number(localStorage.getItem('dragon_scn')||1);if(n>=2&&n<=12&&!localStorage.getItem('dragon_musou_migrated_v1')){for(const key of ['save','scn','best','easy']){const old=localStorage.getItem('dragon_'+key),next='dragon_musou_'+key+'_v1';if(old!==null&&localStorage.getItem(next)===null)localStorage.setItem(next,old);}localStorage.setItem('dragon_musou_migrated_v1','1');}}catch(_){}
</script><style>#musouEntryLink{text-decoration:none;text-align:center}#select .select-menu{flex-wrap:wrap}</style>
'''
change('<head>','<head>'+head)
s=re.sub(r'<title>.*?</title>','<title>無双編｜俺がドラゴン。</title>',s,count=1,flags=re.S)
foot='''<script>/* MUSOU_ENTRY_1118 */
const musouEntryLink=document.createElement('a');musouEntryLink.id='musouEntryLink';musouEntryLink.href='index.html';musouEntryLink.className='btn sm';musouEntryLink.textContent='本編・無双編の入口へ';document.querySelector('.select-menu')?.appendChild(musouEntryLink);
</script>'''
roster,combat=(R/'scripts/crown.js').read_text('utf8').split('// CROWN_COMBAT')
anchor="{const box_=$('cards');for(const k of ['dragon','wyvern','ground','hero','army','golem'"
change(anchor,roster+anchor.replace("'army','golem'", "'captain','drak','army','golem'"))
change("function powersSkill(k){","function powersSkill(k){if(crownSkill(k))return true;")
change("function breathe(tg){","function breathe(tg){if(crownRanged(tg))return;")
change("function clearWorld(){","function clearWorld(){if(typeof crownReset==='function')crownReset();")
change("updEnemies(dt);updProj(dt);","updEnemies(dt);crownTick(dt);updProj(dt);")
change("arcFrame();R.render(scene,cam);","arcFrame();crownRender();R.render(scene,cam);")
change("e.thrower=true;e.val=120;return e;","e.crownKnight=true;e.val=120;return e;")
change("thinWave();armyMore();fuAuto();cineWave();","thinWave();armyMore();fuAuto();crownWave();cineWave();")
change("function skvMedia(k,s){","function skvMedia(k,s){if(typeof crownIcon==='function'&&crownIcon(k,s))return {image:crownIcon(k,s)};")
change("if(!target){banner(POWERS.allies.some(q=>q.kind==='maou')?'影渡りには届く場所の手下が必要':'先に敵を勧誘しよう',1.25);return;}","if(!target)return maouBlinkCast();")
change("if(!maouGiant()||DUN.on||CAVE.on)return null;","if(charKey!=='maou'||DUN.on||CAVE.on)return null;")
change("if(!maouGiant()||q.body!==D.body){maouShadowClean();","if(charKey!=='maou'||q.body!==D.body){maouShadowClean();")
a=s.index("if(!playerAttackBlocked('skill')&&ultT<=0&&skillGap()>=SKGAP&&!maouRecruitTargets(P.pos).length){")
s=s[:a]+s[s.index('}',a)+1:]
change("lines=tl&&combatWaveTalk(tl,ti);","lines=crownDialogue()||(tl&&combatWaveTalk(tl,ti));")
change('function frame(now){','function frame(now){if(typeof crownRender!=="function"){requestAnimationFrame(frame);return;}')
change("$('select').querySelector('.gos').append(test);","test.hidden=true;")
change("function maouTest1213(){return new URLSearchParams(location.search).get('debug')==='maou';}","function maouTest1213(){return false;}")
change("return k===P.sp?'slam':k===P.sp2?'sweep':null;", "return k===P.sp?'slam':null;")
change("function skvExampleAttrs(k,s){","function skvExampleAttrs(k,s){if(crownIcon(k,s))return '';")
change("}else if(!maouShadowTarget())blocked('手下が必要');return result;", "}else if((DUN.on||CAVE.on)&&!maouShadowTarget())blocked('手下が必要');return result;")
change("maouGiant()?DUN.on||CAVE.on:!POWERS.allies.some(q=>q.kind==='maou')","maouGiant()?DUN.on||CAVE.on:(DUN.on||CAVE.on)&&!maouShadowTarget()")
s=s.replace('前方の黒い手下と位置を交換。交換の前後は短く無敵。ゲージ12、再使用まで4秒。','前方の手下と位置交換。手下がいない屋外では前方へ転移。ゲージ12、再使用まで4秒。')
change("else banner('円の中に勧誘できる敵がいない',1.05);","else sfx('charge',q.origin,.4);")
change("s5Easy(n5);banner(w.msg,3);","s5Easy(n5);if(!kingdomChapter())banner(w.msg,3);")
change("function skIc(b,nm,fb){","function skIc(b,nm,fb){if(['sk_iceLeap','sk_iceFan','sk_royalCall','sk_sunFan'].includes(nm)){b.dataset.ic=nm;b.style.backgroundImage='url('+fb+')';return;}")
change("function cinePose(){","function cinePose(){if(typeof crownPose==='function'&&crownPose())return;")
change("function ult(nm,line,fire){","function ult(nm,line,fire){line=crownLine(nm)||line;")

# Match the story rigs and keep the action bindings shared between touch and keyboard.
change("scale:1.26});","scale:1.85});worm.surge=true;")
change("burrow:Math.max(bury,D.wormBuried1120?.8:0),ground,covered:play?1:0","burrow:Math.max(bury,D.wormDepth1120||0),length:2.42,ground,covered:play?1:0")
change("-(D.wormDepth1120||0)*5;","-(D.wormDepth1120||0)*7.6;")
change("emerge:play?(D.erupt>0?", "emerge:play?(D.breach>0?1.42*Math.sin(Math.PI*rigSm((1-D.breach/1.55)**.64)):D.erupt>0?")
change("button.hidden=state!=='play'||PAUSED||LVUP;", "button.hidden=true;")
change("g.position.y=sandwormFloor1120(here)+.24;", "g.position.y=(e.playerWorm?wormArenaFloor1120(here.x,here.z):sandwormFloor1120(here))+.24;")
change("if(!CAVE.on||e.dead){o.visible=false;return;}","if((e.playerWorm?e.playerWorm!==D.g:!CAVE.on)||e.dead){o.visible=false;return;}")
change("function act(){if(storyBanterHold()", "function act(){if(charKey==='ground'&&D?.worm)return wormArenaToggle1120();if(storyBanterHold()")
change("if(D?.landing)return blocked('着陸中');","if(D?.worm){cool(D.wormToggleCd1120||0,.4);return result;}if(D?.landing)return blocked('着陸中');")
change("function melee(){if(ufoMech()", "function melee(){if(charKey==='drak')reignHold(.36);if(ufoMech()")
change("P.vy-=(TER.gimmickDrift?21:50)*dt;", "P.vy-=(TER.gimmickDrift?21:50)*dt;if(charKey==='drak'&&(D.brace>0||crown.leap||P.melT>0||ultT>0)){P.vel.x=P.vel.z=0;}")
change("if(charKey!=='bomber'&&charKey!=='airship'&&charKey!=='cube'&&P.melCd", "if(charKey!=='maou'&&charKey!=='bomber'&&charKey!=='airship'&&charKey!=='cube'&&P.melCd")
change("function playerAttackBlocked(mode='skill'){","function playerAttackBlocked(mode='skill'){if(D?.reignCast||crown.leap||mode!=='skill'&&D?.brace>0)return true;")
change("if(maouGiant())return maouBlinkCast();","return maouBlinkCast();")
a=s.index(" const target=maouShadowTarget();",s.index('function maouShadowCast()'))
s=s[:a]+s[s.index('\n}',a):]
change("CH.maou.dashN=i>0?'前方転移':'影渡り';","CH.maou.dashN='転移';")
s=s.replace("前方の手下と位置交換。手下がいない屋外では前方へ転移。ゲージ12、再使用まで4秒。","前方へ瞬間移動。移動中は無敵。ゲージ12、再使用まで4秒。")
change("const from=P.pos,f=POWER_FWD(),L=D.mf===2?44:33;","const from=P.pos,f=POWER_FWD(),L=54;")
change("if(charKey!=='maou'||DUN.on||CAVE.on)return null;","if(charKey!=='maou')return null;")
change("if(DUN.on||CAVE.on||!powerOpen(to.x,to.z,4.6)||to.y>237)return false;", "if(!powerOpen(to.x,to.z,4.6)||to.y>237)return false;")
change("if(!nuraSlidePath(from,to))return false;", "if(!DUN.on&&!CAVE.on&&from.y>powerGround(from.x,from.z)+C.gOff+4)return true;if(!nuraSlidePath(from,to))return false;")

change("else if((DUN.on||CAVE.on)&&!maouShadowTarget())blocked('手下が必要');", "else if(result.state==='ready'&&!maouBlinkDestination())blocked('転移先なし');")
change("||(maouGiant()?DUN.on||CAVE.on:(DUN.on||CAVE.on)&&!maouShadowTarget())","||!maouBlinkDestination()")
change("function msfHand(S){","function msfHand(S){if(S.playerSource)return S.playerSource();")
change("o.position.copy(msfHand(S));o.lookAt(P.pos);","o.position.copy(msfHand(S));o.lookAt(S.playerAim||P.pos);")
change("const from=msfHand(S),to=P.pos.clone().add(new V3(0,2,0)),dir=","const from=msfHand(S),to=S.playerAim?S.playerAim.clone():P.pos.clone().add(new V3(0,2,0)),dir=")
change("squadFloor();rdStageCamera(rdt);duelLens();arcCamera(rdt);","squadFloor();rdStageCamera(rdt);duelLens();arcCamera(rdt);reignCamera();")
change("wvClear(W);if(mj)","wvClear(W);if(kingdomChapter()&&wave===W.length-1)reignExit();if(mj)")
change("if(!w.royalPatrol&&lines){talk(lines);","if(!w.royalPatrol&&lines){if(kingdomChapter())reignStart(lines);else talk(lines);")
change("if(BTW[STAGES[stage].key+':'+ti])btkStart();","if(!kingdomChapter()&&BTW[STAGES[stage].key+':'+ti])btkStart();")
change("function duelForward(S){","function duelForward(S){if(S.playerAim)return S.playerAim.clone().sub(P.pos).setY(0).normalize();")
change("arcFrame();crownRender();","arcFrame();reignView();crownRender();")
change("const src=key==='captain'&&SCN===1?", "const src=kingdomChapter()&&who==='ME'?(C.portrait||'chara/'+charKey+'.webp'):key==='captain'&&SCN===1?")
change("const scripted=presentationHold()&&(", "const scripted=presentationHold()&&(kingdomChapter()&&!!TK.cur||")
change("scale:1.85});worm.surge=true;", "scale:1.85});worm.surge=true;forgeWorm(worm);")
change("if(SCENE_REPAIR_1119.deathDepth||presentationHold())return;", "if(D?.worm?.jump||D?.reignCast||SCENE_REPAIR_1119.deathDepth||presentationHold())return;")
change("if(EN.length===0&&!orcWolfBusy()", "if(!D?.worm?.jump&&!D?.reignCast&&EN.length===0&&!orcWolfBusy()")
change("const y=ridge+Math.max(.12,r*.88)", "let y=ridge+Math.max(.12,r*.88)")
change("const basePitch=neck*", """let airPitch=0;
  if(worm.jump){
   const q=worm.jump,u=q.u-t*q.lag,a=clamp(u,0,1),lift=4*a*(1-a);
   y+=(lift-q.lift)*q.height/root.scale.x+lift*2.25*t;
   airPitch=Math.atan2(4*q.height*q.lag*(1-2*a),13.7*length*root.scale.x)*rigSm(lift*4);
  }
  const basePitch=airPitch+neck*""")
change("root.updateMatrixWorld(true);\n return worm;", "if(worm.armor)poseArmor(worm,time,bite,burrow);root.updateMatrixWorld(true);\n return worm;")
change("if(D?.reignCast||crown.leap", "if(D?.worm?.jump||D?.reignCast||crown.leap")
change("if(D.wormBuried1120){\n  const safe=", "if(D.worm.jump)return false;\n if(D.wormBuried1120){\n  const safe=")
change("if(!wormArenaBuried1120())bldBlock(dt);", "if(!wormArenaBuried1120()&&!D.worm?.jump)bldBlock(dt);")
change("if(!SEA_KING_MOVE.ride&&!wormArenaBuried1120())collide(dt);","if(!SEA_KING_MOVE.ride&&!wormArenaBuried1120()&&!D.worm?.jump)collide(dt);")
change("if(D.worm)D.worm.body.geometry.dispose();", "if(D.worm){D.worm.body.geometry.dispose();D.worm.armor?.dispose();}")
pos=s.rindex('</script>')
s=s[:pos]+combat+s[pos:]
change('</body>',foot+'</body>');out.parent.mkdir(parents=True,exist_ok=True);out.write_bytes(s.encode('utf8'));print(out)
