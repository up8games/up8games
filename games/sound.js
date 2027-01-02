// Sound for all of UP8games: music, small effects, the voice, and the two mute buttons.
// Everything starts switched on. Browsers hold sound back until the first tap or key, so it begins right there.
// A mute lasts for this visit only; the home page and the games share it.
const Sound=(()=>{
const synth=window.speechSynthesis;
let set={music:true,sound:true};
try{const s=JSON.parse(sessionStorage.getItem('up8')||'{}');set={music:s.music!==false,sound:s.sound!==false}}catch{}
if(/-m/.test(location.hash))set.music=false;
if(/-s/.test(location.hash))set.sound=false;

// ---------- The two buttons: <button data-sound="sound"> and <button data-sound="music">
const ICON={
  sound:['<path d="M4 9v6h4l5 4V5L8 9Z"/><path d="M17 9c1.500 2 1.500 4 0 6M20 6c3 4 3 8 0 12"/>','<path d="M4 9v6h4l5 4V5L8 9Z"/>'],
  music:['<path d="M9 18V6l10-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>','<path d="M9 18V6l10-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>']};
const CROSS='<path d="M3.500 3.500l17 17" stroke="#ffd9df" stroke-width="7"/><path d="M3.500 3.500l17 17" stroke="#e0213f" stroke-width="3.400"/>';
function show(){
  document.querySelectorAll('[data-sound]').forEach(b=>{const k=b.dataset.sound,on=set[k],t=k==='music'?'Music':'Sound';
    b.innerHTML=`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICON[k][on?0:1]}${on?'':CROSS}</svg>`;
    b.classList.toggle('off',!on);b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',`${t} is ${on?'on':'off'}`);b.title=`${t} ${on?'on':'off'}`});
  document.body.classList.toggle('silent',!set.sound);
}
function change(s,from){
  set={...set,...s};try{sessionStorage.setItem('up8',JSON.stringify(set))}catch{}
  show();if(!set.sound)hush();wake();
  if(!from&&parent!==window)parent.postMessage({up8:set},'*');
}
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-sound]');if(!b)return;const k=b.dataset.sound;change({[k]:!set[k]});if(set.sound)fx('click')});
addEventListener('message',e=>{if(e.data?.up8&&e.source!==window&&e.source!==parent)change(e.data.up8,true)});

// ---------- Made by the browser itself, nothing is downloaded
let ac,fxb,vob,noise;
function wake(e){
  if(document.hidden||resting){ac?.suspend();if(document.hidden)tape?.pause();return}
  if(!ac){
    const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
    try{ac=new C()}catch{return} // a computer that cannot make sound: the game goes on without
    const all=ac.createDynamicsCompressor();all.connect(ac.destination);
    [fxb,vob]=[0,0].map(()=>{const g=ac.createGain();g.connect(all);return g});
    noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    setInterval(tick,120);
  }
  if(ac.state!=='running')ac.resume().catch(()=>{});
  if(e?.type&&set.music)roll(); // right inside the tap: some browsers only let music start there
}
// The home page rests while a game is open
let resting=false;
const rest=on=>{resting=on;if(on){hush();ac?.suspend()}else wake()};
for(const e of ['pointerdown','touchend','keydown','click'])document.addEventListener(e,wake,{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(ac)wake();if(document.hidden)hush()});

const hz=m=>440*2**((m-69)/12);
// For the effects: a soft wooden note, a bubble and a puff of air
function note(m,t,vol,len,to=fxb){
  for(const [k,v] of [[1,1],[4,.16]]){
    const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=hz(m)*k;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol*v,t+.008);g.gain.exponentialRampToValueAtTime(.0005,t+len/k**.5);
    o.connect(g).connect(to);o.start(t);o.stop(t+len)}
}
function bubble(a,b,t,vol,len,to=fxb){
  const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+len);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.01);g.gain.exponentialRampToValueAtTime(.0005,t+len);
  o.connect(g).connect(to);o.start(t);o.stop(t+len);
}
function air(a,b,t,vol,len,to=fxb,type='bandpass',q=.9){
  const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noise;s.loop=true;f.type=type;f.Q.value=q;f.frequency.setValueAtTime(a,t);f.frequency.exponentialRampToValueAtTime(b,t+len);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+Math.min(.02,len*.3));g.gain.exponentialRampToValueAtTime(.0005,t+len);
  s.connect(f).connect(g).connect(to);s.start(t,Math.random()*.5);s.stop(t+len);
}

// ---------- Music: a playlist of small sound files (made with tools/songs), so the computer hardly has to work for it.
// Every song is played once before one comes back, also when the player goes to another game
const HOME=(document.currentScript?.src||'').replace(/[^/]*$/,''), LOUD=.74, SOFT=.12; // softer while the voice reads
const SONGS={fun:['sunny-side','hop-along','island-bus','clap-clap','train-to-the-beach','jelly-bounce','bubble-pop','kangaroo'],calm:['moon','clouds','look-up']};
let mood='fun',song=null,last=-1,tape=null,knob=null,level=0,fails=0,swap=false;
function pickSong(){
  const all=SONGS[mood],k='up8-songs-'+mood;let left=[];
  try{const q=JSON.parse(sessionStorage.getItem(k)||'{}');left=(q.left||[]).filter(i=>i<all.length);last=q.last??last}catch{}
  if(!left.length){left=all.map((_,i)=>i);for(let i=left.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[left[i],left[j]]=[left[j],left[i]]}if(left.length>1&&left[0]===last)left.push(left.shift())}
  last=left.shift();try{sessionStorage.setItem(k,JSON.stringify({left,last}))}catch{}
  return all[last];
}
// An iPhone does not let a page change how loud a file is, so there the music goes through the mixer
function setLevel(v){level=Math.max(0,Math.min(1,v));if(knob)knob.gain.value=level;else tape.volume=level}
function makeTape(){
  tape=new Audio();tape.preload='auto';tape.volume=.5;
  if(tape.volume!==.5&&ac){knob=ac.createGain();ac.createMediaElementSource(tape).connect(knob).connect(ac.destination)}
  setLevel(0);tape.onplaying=()=>{fails=0};tape.onended=()=>setTimeout(()=>{song=null},1200);
  tape.onerror=()=>{if(tape.getAttribute('src')){fails++;song=null}}; // the file did not come: try another song, and stop after three
}
function roll(){
  if(fails>2||swap||mood==='off')return;
  if(!tape)makeTape();
  if(!song){song=pickSong();tape.src=HOME+'music/'+song+'.mp3'}
  if(tape.paused&&!tape.ended)tape.play().catch(()=>{});
}
// Called a few times a second. Plays, pauses and slides the music to the right loudness
function tick(){
  const quiet=document.hidden||resting||!set.music||swap||mood==='off',to=quiet?0:talking()?SOFT:LOUD;
  if(tape&&level!==to)setLevel(Math.abs(to-level)<.06?to:level+(to-level)*.45);
  if(quiet){if(tape&&!tape.paused&&(level<.02||document.hidden))tape.pause();if(swap&&level<.02){swap=false;song=null}return}
  if(ac.state==='running')roll();
}
// The kind of music: fun, calm for bedtime and for the weather, or off for a game where the child makes the music
function music(kind){if(kind===mood)return;mood=kind;if(song)swap=true}

// ---------- Effects
const FX={
  tick:(t,i)=>note([76,79,83,88][i%4],t,.045,.12,fxb),
  click:t=>{bubble(520,820,t,.12,.07)},
  pop:(t,i)=>{bubble(300+i*26,760+i*60,t,.17,.1);note([60,62,64,67,69,72,74,76,79,81][i%10],t+.03,.13,.28,fxb)},
  note:(t,i)=>note([60,67,72,76][i%4],t,.24,.45,fxb),
  open:t=>{air(500,2600,t,.05,.28);[67,72,76,79].forEach((m,i)=>note(m,t+.05+i*.07,.14,.35,fxb))},
  back:t=>{[76,72,67].forEach((m,i)=>note(m,t+i*.07,.11,.25,fxb))},
  drop:t=>{bubble(420,150,t,.22,.13);air(900,300,t,.05,.1)},
  whoosh:t=>air(400,3200,t,.09,.35),
  good:t=>[[72,0,.3,.17],[76,.09,.3,.17],[79,.18,.3,.17],[84,.27,.7,.2]].forEach(([m,d,l,v])=>note(m,t+d,v,l,fxb)),
  night:t=>[[79,0],[76,.32],[72,.64],[67,1]].forEach(([m,d])=>note(m,t+d,.9,.1,fxb)), // good night: falls softly
  no:t=>{bubble(300,210,t,.16,.16);bubble(250,170,t+.17,.16,.24)},
  win:t=>[[67,0,.3,.17],[72,.1,.3,.17],[76,.2,.3,.17],[79,.3,.3,.17],[76,.42,.25,.15],[79,.52,.3,.17],[84,.64,1,.22],[72,.64,1,.13]].forEach(([m,d,l,v])=>note(m,t+d,v,l,fxb)),
};
function fx(kind,i=0){if(!set.sound)return;wake();if(ac?.state==='running')FX[kind](ac.currentTime+.01,Math.max(0,i|0))}

// ---------- The voice. Recorded lines come in small files per game; the device's own voice only helps out when a line has no recording.
// A bar | in a line joins two recordings without a pause. Two bars || stand behind the last piece of a sentence: after that comes a pause again
const RECORDED=true; // true as soon as the folder voice/ holds the recordings (made with tools/record-voice.py)
const PACK={},WHERE={},files={};let made={},ready=null;
const cut=t=>(t.match(/[^.?!|]+[.?!]*\|*/g)||[]).filter(s=>/[a-z0-9]/i.test(s));
const key=s=>s.toLowerCase().replace(/[^a-z0-9?' ]+/g,' ').replace(/\s+/g,' ').trim()+(/\|\s*$/.test(s)?'|':'');
// A word in the middle of a line sounds different from the same word at the end. Is there no recording for the middle, then the other one will do
const known=k=>PACK[k]||WHERE[k],find=s=>{const k=key(s);return known(k)?k:k.replace('|','')};
const add=p=>Object.assign(PACK,p);
const load=f=>files[f]||=new Promise(r=>{const s=document.createElement('script');s.src=`voice/${f}.js`;s.onload=s.onerror=r;document.head.append(s)});
// The first file of a game has the lines it uses most, and says in which file the others are. Those come in quietly, one by one
const where=(game,list)=>list.forEach((keys,i)=>keys.forEach(k=>WHERE[k]??=`${game}-${i+2}`));
async function voice(...games){
  if(!RECORDED)return;
  await(ready=Promise.all(games.map(load)));ready=null;
  if(document.readyState!=='complete')await new Promise(r=>addEventListener('load',r,{once:true})); // pictures go first
  for(const f of new Set(Object.values(WHERE)))await load(f);
}
const within=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(r,ms))]);
// Can every part of this line be said with a recording? Always yes while there are no recordings at all
const can=t=>!RECORDED||cut(t).every(s=>known(find(s)));
const clip=k=>{if(Object.keys(made).length>90)made={};return made[k]||=ac.decodeAudioData(Uint8Array.from(atob(PACK[k]),c=>c.charCodeAt(0)).buffer)};
let reading=0,playing=[],until=0,heard; // reading goes up when something new is said, so an older line stops by itself
const talking=()=>!!(synth?.speaking||ac&&ac.currentTime<until);
function hush(){reading++;playing.forEach(s=>{try{s.stop()}catch{}});playing=[];until=0;if(heard){heard=null;synth.cancel()}}
const WARM=/natural|premium|enhanced|neural/i,KIND=/google uk english female|karen|natasha|matilda|samantha|sonia|libby|jenny|aria|ava|allison|serena|kate|moira|tessa|catherine|zira|hazel/i;
const ODD=/albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|ralph|junior|kathy|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|espeak|daniel|rishi|aman/i;
const voices=()=>{const rate=v=>{const l=v.lang.replace('_','-');return(WARM.test(v.name)?20:0)+(/google uk english female/i.test(v.name)?12:0)+(KIND.test(v.name)?8:0)+(l==='en-AU'?3:l==='en-GB'?2:0)};
  return(synth?.getVoices()||[]).filter(v=>/^en/i.test(v.lang)&&!ODD.test(v.name)).sort((a,b)=>rate(b)-rate(a))};
synth?.getVoices();
function device(t,me,done){
  if(!synth)return setTimeout(()=>{if(me===reading)done?.()},1200);
  const u=heard=new SpeechSynthesisUtterance(t),v=voices()[0];let went=false;
  const go=()=>{if(went)return;went=true;clearTimeout(tm);if(me===reading)done?.()},tm=setTimeout(go,2500+t.length*130);
  if(v)u.voice=v;u.lang=v?v.lang:'en-AU';u.rate=.9;u.pitch=1.04;u.onend=go;synth.speak(u);
}
function utter(t,me,done,turn=0){
  const mine=f=>()=>{if(me===reading)f()},parts=cut(t),keys=parts.map(find),need=keys.filter(k=>!PACK[k]&&WHERE[k]).map(k=>load(WHERE[k]));
  if(turn<2&&(ready||need.length))return within(Promise.all([ready,...need]),6000).then(mine(()=>utter(t,me,done,turn+1)));
  const help=()=>{Sound.missing?.(t);device(t.replace(/\|/g,' ').replace(/\s+/g,' '),me,done)};
  if(!keys.length||!keys.every(k=>PACK[k]))return help();
  // The browser still holds the sound back: give it a moment, and leave the line out if it stays quiet
  if(ac?.state!=='running'){wake();return setTimeout(mine(()=>ac?.state==='running'?utter(t,me,done,2):setTimeout(mine(()=>done?.()),800)),400)}
  Promise.all(keys.map(clip)).then(b=>{
    if(me!==reading)return;let w=ac.currentTime+.03;
    b.forEach((x,i)=>{const s=ac.createBufferSource();s.buffer=x;s.connect(vob);s.start(w);playing.push(s);w+=x.duration+(/[^|]\|$/.test(parts[i])?0:.3)});
    until=w-.3;setTimeout(mine(()=>done?.()),(until-ac.currentTime)*1000)},mine(help));
}
function speak(t,done){hush();if(!t||!set.sound)return;utter(t,reading,done)}
// Reads lines one by one and tells the game which one, so it can light up the picture. Works with the sound off too
function readAll(list,on,done){
  hush();const me=reading;
  const step=i=>{
    if(me!==reading)return;if(i>=list.length)return done?.();on?.(i);
    const go=()=>setTimeout(()=>step(i+1),220);set.sound?utter(list[i],me,go):setTimeout(()=>{if(me===reading)go()},1600)};
  setTimeout(()=>step(0),80);
}
// For games with their own sounds: null while the sound is off or the browser still blocks it
const out=()=>set.sound&&ac?.state==='running'?{ac,to:fxb}:null;
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',()=>{show();wake()}):setTimeout(()=>{show();wake()});
return{show,music,fx,speak,readAll,hush,wake,rest,out,add,where,voice,key,can,talking,recorded:RECORDED,get on(){return{...set}},get state(){return ac?.state},get song(){return song},get tape(){return tape}};
})();
