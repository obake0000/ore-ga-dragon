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

pos=s.rindex('</script>')
s=s[:pos]+combat+s[pos:]
change('</body>',foot+'</body>');out.parent.mkdir(parents=True,exist_ok=True);out.write_bytes(s.encode('utf8'));print(out)
