// Shared by the UP8games games: start page, header, voice, music, sound effects, answers and reward stars.
// A game calls Kit.init({...}) once, then uses the helpers it returns.
const Kit=(()=>{
const SPRITES=`<symbol id="dim" viewBox="0 0 100 100"><path d="M50 6C54 6 56 9 58 13L66 31 86 34C95 35 97 43 91 49L77 62 81 82C82 91 75 95 67 91L50 81 33 91C25 95 18 91 19 82L23 62 9 49C3 43 5 35 14 34L34 31 42 13C44 9 46 6 50 6Z" fill="#dcd8e8"/></symbol><symbol id="pal" viewBox="0 0 100 100"><path d="M50 6C54 6 56 9 58 13L66 31 86 34C95 35 97 43 91 49L77 62 81 82C82 91 75 95 67 91L50 81 33 91C25 95 18 91 19 82L23 62 9 49C3 43 5 35 14 34L34 31 42 13C44 9 46 6 50 6Z" fill="#ffca2c" stroke="#fff" stroke-width="7" stroke-linejoin="round" paint-order="stroke"/><path d="M69 90C74 92 82 90 81 82L77 62 91 49C97 43 95 35 86 34 84 58 78 78 62 88Z" fill="#f5ab12"/><ellipse cx="39" cy="48" rx="5" ry="6.500" fill="#2b1a5a"/><ellipse cx="61" cy="48" rx="5" ry="6.500" fill="#2b1a5a"/><circle cx="40.500" cy="45.500" r="1.800" fill="#fff"/><circle cx="62.500" cy="45.500" r="1.800" fill="#fff"/><path d="M40 58C43 69 57 69 60 58Z" fill="#a51d45" stroke="#2b1a5a" stroke-width="2.500" stroke-linejoin="round"/><circle cx="30" cy="57" r="4.500" fill="#ff8f7a"/><circle cx="70" cy="57" r="4.500" fill="#ff8f7a"/></symbol><symbol id="oh" viewBox="0 0 100 100"><path d="M50 6C54 6 56 9 58 13L66 31 86 34C95 35 97 43 91 49L77 62 81 82C82 91 75 95 67 91L50 81 33 91C25 95 18 91 19 82L23 62 9 49C3 43 5 35 14 34L34 31 42 13C44 9 46 6 50 6Z" fill="#ffca2c" stroke="#fff" stroke-width="7" stroke-linejoin="round" paint-order="stroke"/><path d="M69 90C74 92 82 90 81 82L77 62 91 49C97 43 95 35 86 34 84 58 78 78 62 88Z" fill="#f5ab12"/><ellipse cx="39" cy="48" rx="5" ry="6.500" fill="#2b1a5a"/><ellipse cx="61" cy="48" rx="5" ry="6.500" fill="#2b1a5a"/><circle cx="40.500" cy="45.500" r="1.800" fill="#fff"/><circle cx="62.500" cy="45.500" r="1.800" fill="#fff"/><ellipse cx="50" cy="63" rx="5.500" ry="6.500" fill="#a51d45" stroke="#2b1a5a" stroke-width="2.500"/><path d="M32 38Q37 33 43 36M68 38Q63 33 57 36" fill="none" stroke="#2b1a5a" stroke-width="3" stroke-linecap="round"/><circle cx="30" cy="57" r="4.500" fill="#ff8f7a"/><circle cx="70" cy="57" r="4.500" fill="#ff8f7a"/></symbol><symbol id="star" viewBox="0 0 100 100"><path d="M50 10 62 37 91 40 69 60 76 89 50 74 24 89 31 60 9 40 38 37Z" fill="#ff5a5f" stroke="#fff" stroke-width="13" stroke-linejoin="round" paint-order="stroke"/><path class="d" d="M50 10 62 37 91 40 69 60 76 89 50 74Z" fill="#e23d4f"/><path class="d" d="M43 42 49 29" stroke="#ffd0cb" stroke-width="6" stroke-linecap="round"/></symbol><symbol id="apple" viewBox="0 0 100 100"><path d="M50 32C36 20 10 26 11 54 12 78 30 94 42 90 48 88 52 88 58 90 70 94 88 78 89 54 90 26 64 20 50 32Z" fill="#e8313f" stroke="#fff" stroke-width="11" stroke-linejoin="round" paint-order="stroke"/><path class="d" d="M50 30C49 20 52 13 57 7" fill="none" stroke="#5b3216" stroke-width="6" stroke-linecap="round"/><path class="d" d="M58 20C64 8 76 7 84 10 80 21 70 26 58 20Z" fill="#8fd14a" stroke="#fff" stroke-width="3"/><path class="d" d="M23 54C22 44 27 38 34 36" fill="none" stroke="#ffb7b5" stroke-width="6" stroke-linecap="round"/></symbol><symbol id="fish" viewBox="0 0 100 100"><path d="M8 52C20 24 50 20 70 44L92 26C88 42 88 62 92 78L70 60C50 84 20 80 8 52Z" fill="#ff7a1a" stroke="#fff" stroke-width="11" stroke-linejoin="round" paint-order="stroke"/><path class="d" d="M44 30C52 44 52 60 44 74" fill="none" stroke="#fff" stroke-width="7"/><circle class="d" cx="26" cy="46" r="5.5" fill="#24143f"/></symbol><symbol id="car" viewBox="0 0 100 100"><path d="M8 70V52C8 47 12 45 18 44L30 26C32 23 34 22 38 22H62C66 22 68 23 70 26L81 44C89 45 92 48 92 54V70Z" fill="#1684e0" stroke="#fff" stroke-width="11" stroke-linejoin="round" paint-order="stroke"/><path class="d" d="M30 44 39 30H47V44ZM53 30H62L71 44H53Z" fill="#d9f1ff"/><g class="d" fill="#24143f" stroke="#fff" stroke-width="5"><circle cx="28" cy="71" r="11"/><circle cx="72" cy="71" r="11"/></g></symbol><symbol id="flower" viewBox="0 0 100 100"><circle cx="50" cy="22" r="23" fill="#fff"/><circle cx="74" cy="36" r="23" fill="#fff"/><circle cx="74" cy="64" r="23" fill="#fff"/><circle cx="50" cy="78" r="23" fill="#fff"/><circle cx="26" cy="64" r="23" fill="#fff"/><circle cx="26" cy="36" r="23" fill="#fff"/><circle cx="50" cy="22" r="18" fill="#e0358a"/><circle cx="74" cy="36" r="18" fill="#e0358a"/><circle cx="74" cy="64" r="18" fill="#e0358a"/><circle cx="50" cy="78" r="18" fill="#e0358a"/><circle cx="26" cy="64" r="18" fill="#e0358a"/><circle cx="26" cy="36" r="18" fill="#e0358a"/><circle cx="50" cy="50" r="17" fill="#ffca2c"/></symbol><symbol id="ball" viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="#7442e8" stroke="#fff" stroke-width="7"/><path d="M22 26C44 40 44 60 22 74M78 26C56 40 56 60 78 74" fill="none" stroke="#ffca2c" stroke-width="9"/></symbol><symbol id="circle" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#e8313f" stroke="#fff" stroke-width="8"/></symbol><symbol id="square" viewBox="0 0 100 100"><rect x="13" y="13" width="74" height="74" rx="13" fill="#1684e0" stroke="#fff" stroke-width="8"/></symbol><symbol id="triangle" viewBox="0 0 100 100"><path d="M50 15 88 83H12Z" fill="#ffc21f" stroke="#fff" stroke-width="20" stroke-linejoin="round" paint-order="stroke"/><path d="M50 15 88 83H12Z" fill="#ffc21f" stroke="#ffc21f" stroke-width="6" stroke-linejoin="round"/></symbol><symbol id="heart" viewBox="0 0 100 100"><path d="M50 86C10 58 8 42 12 30 18 12 42 12 50 30 58 12 82 12 88 30 92 42 90 58 50 86Z" fill="#a02bd1" stroke="#fff" stroke-width="13" stroke-linejoin="round" paint-order="stroke"/></symbol><symbol id="tall" viewBox="0 0 100 100"><rect x="12" y="78" width="30" height="17" rx="4" fill="#e6305c" stroke="#2b1a5a" stroke-width="3"/><rect x="12" y="59" width="30" height="17" rx="4" fill="#e6305c" stroke="#2b1a5a" stroke-width="3"/><rect x="12" y="40" width="30" height="17" rx="4" fill="#e6305c" stroke="#2b1a5a" stroke-width="3"/><rect x="12" y="21" width="30" height="17" rx="4" fill="#e6305c" stroke="#2b1a5a" stroke-width="3"/><rect x="12" y="2" width="30" height="17" rx="4" fill="#e6305c" stroke="#2b1a5a" stroke-width="3"/><rect x="58" y="78" width="30" height="17" rx="4" fill="#fff" stroke="#2b1a5a" stroke-width="3"/><rect x="58" y="59" width="30" height="17" rx="4" fill="#fff" stroke="#2b1a5a" stroke-width="3"/></symbol><symbol id="short" viewBox="0 0 100 100"><rect x="12" y="78" width="30" height="17" rx="4" fill="#fff" stroke="#2b1a5a" stroke-width="3"/><rect x="12" y="59" width="30" height="17" rx="4" fill="#fff" stroke="#2b1a5a" stroke-width="3"/><rect x="12" y="40" width="30" height="17" rx="4" fill="#fff" stroke="#2b1a5a" stroke-width="3"/><rect x="12" y="21" width="30" height="17" rx="4" fill="#fff" stroke="#2b1a5a" stroke-width="3"/><rect x="12" y="2" width="30" height="17" rx="4" fill="#fff" stroke="#2b1a5a" stroke-width="3"/><rect x="58" y="78" width="30" height="17" rx="4" fill="#e6305c" stroke="#2b1a5a" stroke-width="3"/><rect x="58" y="59" width="30" height="17" rx="4" fill="#e6305c" stroke="#2b1a5a" stroke-width="3"/></symbol><symbol id="hand" viewBox="0 0 100 100"><path d="M38 52V18a9 9 0 0 1 18 0v24l22 5c8 2 11 8 10 15l-3 20c-1 7-6 11-13 11H52c-6 0-10-2-14-7L20 64c-7-9 3-18 11-12Z" fill="#fff" stroke="#2b1a5a" stroke-width="6" stroke-linejoin="round"/></symbol>`;
const W=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];
for(let i=21;i<30;i++)W.push('twenty-'+W[i-20]);
W.push('thirty');
const cap=s=>s[0].toUpperCase()+s.slice(1), $=i=>document.getElementById(i);
const pic=(id,cls='')=>`<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true"><use href="#${id}"/></svg>`;
const ICON={
  home:'<path d="M3.500 11.500 12 4l8.500 7.500M6 10v9.500h12V10M10 19.500v-5h4v5"/>',
  back:'<path d="M19 12H5M11 5.500 4.500 12 11 18.500"/>',
  games:'<rect x="4" y="4" width="6.500" height="6.500" rx="1.500"/><rect x="13.500" y="4" width="6.500" height="6.500" rx="1.500"/><rect x="4" y="13.500" width="6.500" height="6.500" rx="1.500"/><rect x="13.500" y="13.500" width="6.500" height="6.500" rx="1.500"/>',
  ear:'<path d="M6.500 9.500a6 6 0 0 1 12 0c0 3-1.700 4-2.800 5.300-1 1.200-.7 2.400-1.300 3.700a3.400 3.400 0 0 1-6.300-.6"/><path d="M9.800 10a2.700 2.700 0 0 1 5.400 0c0 1.900-2.400 2-2.400 4"/>',
  full:'<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
  again:'<path d="M20 12a8 8 0 1 1-2.500-5.800"/><path d="M20 3v5h-5"/>',
  undo:'<path d="M9 5 4 10l5 5"/><path d="M4 10h10a5 5 0 0 1 0 10h-3"/>',
  up:'<path d="M12 20V5M5 11.500 12 4.500l7 7"/>',
  shift:'<path d="M12 4 4.500 12H9v7h6v-7h4.500Z"/>',
  rub:'<path d="M9 5h11v14H9l-6-7Z"/><path d="m12 9.500 5 5M17 9.500l-5 5"/>',
  tick:'<path d="M4.500 12.500 10 18 20 6.500"/>',
  next:'<path d="M4 12h15M13 6l6 6-6 6"/>'};
// Any emoji as a picture that scales like the drawn ones
const em=(e,cls='')=>typeof Pics!=='undefined'&&Pics.has(e)?Pics.svg(e,cls):`<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true"><text x="50" y="53" font-size="80" text-anchor="middle" dominant-baseline="central">${e}</text></svg>`;
const icon=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// A bag gives every value once before any repeats, and never the same twice running. It remembers what was shown, also the next day.
// bag.peek() tells what comes next, so a game can fetch its picture in time
const SEEN='up8-seen';let seen={},bags=0;try{seen=JSON.parse(localStorage.getItem(SEEN))||{}}catch{}
function bag(list,name=bags++){
  const id=`${document.title}/${name}/${list.length}`,all=list.map((_,i)=>i);let last,next=-1;
  const choose=()=>{
    let rest=all.filter(i=>!seen[id]?.includes(i));
    if(!rest.length){ // all shown: start again. In a long list, the half that came last stays away the longest
      const n=all.length;seen[id]=n>5?seen[id].slice(-(n>>1)):[];
      rest=all.filter(i=>n>5?!seen[id].includes(i):i!==last||n<2)}
    return rest[Math.random()*rest.length|0]};
  const take=()=>{last=next<0?choose():next;next=-1;(seen[id]||=[]).push(last);try{localStorage.setItem(SEEN,JSON.stringify(seen))}catch{}return list[last]};
  take.peek=()=>list[next<0?next=choose():next];
  return take;
}

// Music, effects, the voice and the two mute buttons live in sound.js, which the home page uses too
const {hush,wake,readAll,out}=Sound, speak=t=>Sound.speak(t);
// Every new move that is not a miss takes the "Oops" card away
const fx=(n,v)=>{if(n!=='no')noOops();Sound.fx(n,v)};
// Letters by their name only, so never "capital T"
const LETTER={a:'ay',b:'bee',c:'see',d:'dee',e:'ee',f:'eff',g:'jee',h:'aitch',i:'eye',j:'jay',k:'kay',l:'ell',m:'em',n:'en',o:'oh',p:'pee',q:'cue',r:'ar',s:'ess',t:'tee',u:'you',v:'vee',w:'double you',x:'ex',y:'why',z:'zed'};
const letter=c=>LETTER[c.toLowerCase()]||c;

const CHEER=['Great job!','Well done!','You did it!','Super!']; let cheers=0;
const cheer=()=>CHEER[cheers++%CHEER.length];

let G,left=null,total=5,stars=0,line='',onRead=null,quiet=0,inGame=false,scored=false,redo=false,cur=null,open=null,earned={};
const guard=(ms=350)=>{const t=performance.now();if(t<quiet)return false;quiet=t+ms;return true};

// pic: what the students see. text: one short line for the adult. said: what the voice reads
function ask(picture,text,said,quietly){$('ask').innerHTML=picture;$('cap').textContent=text;line=said||text;wait();if(!quietly)speak(line)}
// Half a minute without a tap: the question is read once more, as the ear button does. Only once, until the next tap, so it never nags
let idle,told=false;const wait=tap=>{if(tap)told=false;clearTimeout(idle);if(!told)idle=setTimeout(()=>{if(inGame&&!document.hidden&&$('party').hidden&&$('splash').hidden&&$('next').disabled){told=true;$('ear').click()}},30000)};
for(const e of ['pointerdown','keydown'])document.addEventListener(e,wait);
function showStars(){$('stars').hidden=total<2;$('stars').innerHTML=Array.from({length:total},(_,i)=>`<i class="${i<stars?'on':''}">${pic(i<stars?'pal':'dim')}</i>`).join('');$('stars').setAttribute('aria-label',`${stars} of ${total} stars`)}

// ---------- The start page: a scene of the topic, with the choices standing in it as big things.
// picks: {id, label, art (a drawing) or html, k and k2 (colours of the name plate), levels, start, sub}. sub: a second row of choices for that pick
const keyOf=(p,s)=>p.id+(s?'/'+s.id:''), most=x=>x.levels||1;
// Small stars on a name plate: one for every level that was finished since the game was opened
function plateStars(p,s){if(G.plain)return'';
  const n=s||!p.sub?most(s||p):p.sub.length, got=s||!p.sub?earned[keyOf(p,s)]||0:p.sub.filter(x=>earned[keyOf(p,x)]).length;
  return got?`<span class="earned" aria-label="${got} of ${n}">${Array.from({length:n},(_,i)=>`<i class="${i<got?'on':''}">${pic(i<got?'pal':'dim')}</i>`).join('')}</span>`:'';
}
const pickCard=(x,i,p)=>`<button class="pick" data-t="${i}" aria-label="${x.label}" style="--k:${x.k};--k2:${x.k2}"><span class="thing ${x.art?'':'flat'}">${x.art||x.html}</span><span class="plate">${x.label}</span>${p?plateStars(p,x):plateStars(x)}</button>`;
function home(pick){
  hush();noKeys();noOops();noSure();inGame=false;onRead=null;G.leave?.();open=pick?.sub?pick:null;
  $('home').hidden=false;$('game').hidden=true;$('party').hidden=true;document.body.classList.remove('play');
  $('home').classList.toggle('sub',!!open);
  $('sign').innerHTML=Art.sign(open?open.label:G.title,G.colors.sign);
  $('up').hidden=!open;$('house').hidden=!!open||!fromSite;
  const list=open?open.sub:G.picks;
  $('picks').innerHTML=(open?`<div class="chosen"${open.big>=0?` data-t="${open.big}"`:''}>${open.art}</div>`:'')+`<div class="row" data-n="${list.length}">${list.map((x,i)=>pickCard(x,i,open)).join('')}</div>`;
  line=open?open.say||open.label+'.':G.pickSay;Art.fitSigns();
}
const fromSite=location.hash.startsWith('#site');
function start(pick,sub,level,splash,had=0){
  const t=(sub||pick).total||G.total||5;cur={pick,sub,level};total=t[level-1]||t;inGame=true;redo=false;stars=Math.min(had,total);showStars();
  $('home').hidden=true;$('party').hidden=true;$('game').hidden=false;document.body.classList.add('play');
  clear();$('stage').innerHTML='';$('ask').innerHTML='';$('cap').textContent='';
  if(had&&stars===total)return party();
  const go=()=>{$('splash').hidden=true;if(inGame&&cur.pick===pick)G.play(pick.id,level,sub?.id)};
  if(!splash)return go();
  $('splash').innerHTML=Art.sign(splash,G.colors.sign);$('splash').hidden=false;Art.fitSigns();fx('open');setTimeout(go,1150);
}
// What comes after this one: the next level, the next choice of this pick, or the next pick when the picks get harder one by one
function nextUp(){
  const {pick,sub,level}=cur;
  if(level<most(sub||pick))return[pick,sub,level+1,`Level ${level+1}`];
  if(sub){const n=pick.sub[pick.sub.indexOf(sub)+1];if(n)return[pick,n,n.start||1,n.label]}
  else if(G.ladder){const n=G.picks[G.picks.indexOf(pick)+1];if(n)return[n,null,n.start||1,n.label]}
  return null;
}
// ---------- All stars earned: level up, play again, or another game
const end=(id,ic,t,c)=>`<button id="${id}" class="big${c}"><svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICON[ic]}</svg>${t}</button>`;
function party(){
  const k=keyOf(cur.pick,cur.sub);earned[k]=Math.max(earned[k]||0,cur.level);G.leave?.(1);noOops();noSure();
  $('picks').innerHTML=''; // the drawings on the start page have the same names inside as the one on the More button; home() makes them again
  // The Fun Zone: Another game goes back to the Fun Zone itself, and More shows the other cars, songs or pictures of this game (swap: in the place of Play again when there is a next level). The maths ladders have one kind of play, so they go to the site too
  const up=!G.plain&&nextUp(),s=G.colors.sign,out=fromSite&&(G.ladder||G.more),more=(!up||G.swap)&&fromSite&&G.more,all=cur.sub?cur.pick.sub:G.picks,beside=all[(all.indexOf(cur.sub||cur.pick)+1)%all.length];
  $('party').innerHTML=`<svg id="bits" viewBox="0 0 1440 810" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${Array.from({length:46},(_,i)=>`<g transform="translate(${(i*173+40)%1440} ${-60-(i*97)%260})"><g class="bit" style="animation-delay:${-(i*.37%5)}s;animation-duration:${4.4+i%5*.6}s">${i%3?`<rect x="-9" y="-6" width="18" height="12" rx="3" fill="${['#ff5476','#ffbf24','#3fc457','#2f9bff','#9a5cf5'][i%5]}" transform="rotate(${i*40})"/>`:`<circle r="8" fill="${['#ffbf24','#2f9bff','#ff8420'][i%3]}"/>`}</g></g>`).join('')}</svg>
   <svg id="host" viewBox="-150 -205 300 400" aria-hidden="true"><g class="hop">${Art.bust(G.host)}${Art.cheer(G.host)}</g></svg>
   <div class="card"><div class="won">${Art.sign('Well done!',s)}${total<2?'':`<div class="five">${pic('pal').repeat(Math.min(5,total))}</div>`}</div>
   <div class="do">${up?end('lvl','up','Level up',' main'):''}${up&&more?'':end('re','again','Play again',up?'':' main')}${more?`<button id="more" class="big too"><span class="peek">${beside.art||beside.html}</span>${more}</button>`:''}${end('other','games','Another game',' alt')}</div></div>`;
  $('party').hidden=false;$('game').hidden=true;Art.fitSigns();fx('win');
  line=up&&more?'Well done! Do you want to level up, see more, or try another game?':up?'Well done! Do you want to level up, play again, or try another game?':more?'Well done! Do you want to play again, see more, or try another game?':'Well done! Do you want to play again, or try another game?';speak(line);
  if(up)$('lvl').onclick=()=>{if(guard(700))start(...up)};
  if($('re'))$('re').onclick=()=>{if(guard(700)){fx('open');start(cur.pick,cur.sub,cur.level)}};
  if(more)$('more').onclick=()=>{if(guard(700)){fx('back');home(cur.sub?cur.pick:null)}};
  $('other').onclick=()=>{if(!guard(700))return;fx('back');out?parent.postMessage('all-games','*'):home(cur.sub&&G.picks.length===1?cur.pick:null)};
  $(up?'lvl':'re').focus({preventScroll:true});
}
// Answer buttons. A wrong one fades out, so the choice gets easier and nobody gets stuck
function choose(list,right,wrong){
  $('choices').innerHTML=list.map((c,i)=>`<button class="choice" data-c="${i}" aria-label="${c.label}">${c.html}</button>`).join('');
  $('choices').onclick=e=>{
    const b=e.target.closest('[data-c]'); if(!b||b.disabled||!guard())return;
    const c=list[b.dataset.c];
    if(c.ok){$('choices').onclick=null;b.classList.add('yes');noOops();right(c)}
    else{b.disabled=true;b.classList.add('no');fx('no');wrong(c)}
  };
}
// A wrong try: a small card says "Oops! Try again." with the reason in a few easy words. It goes away by itself and never blocks the game
let oopsT;const noOops=()=>{clearTimeout(oopsT);$('oops').hidden=true};
// Start again: when a lot was done already, a small card asks first. It goes away by itself, and a tap anywhere else just goes on
let work=0,sureT;const noSure=()=>{clearTimeout(sureT);$('sure').hidden=true};
function anew(){noSure();fx('click');if(scored)redo=true;G.round(true)}
function sure(){const el=$('sure');noOops();el.hidden=false;el.classList.remove('in');void el.offsetWidth;el.classList.add('in');fx('open');speak('Start again?');clearTimeout(sureT);sureT=setTimeout(noSure,9000)}
function oops(why,said,head='Oops! Try again.'){
  const el=$('oops');el.innerHTML=`${pic(head[0]==='O'?'oh':'pal')}<p><b>${head}</b>${why?`<span>${why}</span>`:''}</p>`;el.hidden=false;el.classList.remove('in');void el.offsetWidth;el.classList.add('in');
  fx('no');clearTimeout(oopsT);oopsT=setTimeout(noOops,2600+(why||'').length*70);
  Sound.speak(`${head} ${said||why||''}`,()=>{clearTimeout(oopsT);oopsT=setTimeout(noOops,900)});
}
// For drag games: after two misses the right thing gets a green ring, so nobody gets stuck. ring(the right thing) at every miss, unring() at every hit
let misses=0;const ring=el=>{if(++misses>1)el?.classList.add('help')},unring=()=>{misses=0;document.querySelectorAll('#game .help').forEach(x=>x.classList.remove('help'))};
const clear=()=>{scored=false;misses=work=0;noOops();noSure();noKeys();$('choices').innerHTML='';$('choices').onclick=null;$('next').classList.remove('show');$('next').disabled=true};
// Round finished: one more reward star, and the Next button appears. Doing the same one again never takes a star away, and gives no second one. A bedtime scene can ask for its own soft sound
function won(snd){
  noOops();scored=true;if(!redo)stars=Math.min(total,stars+1);redo=false;showStars();$('stars').children[stars-1].classList.add('new');fx(typeof snd==='string'?snd:stars===total?'win':'good');ready();
}
// Shows Next without a star, for the middle of a round
function ready(){$('next').disabled=false;$('next').classList.add('show')}
// ---------- Typing and word cards, for the harder levels. Works with the real keyboard and by tapping the keys on the board
let keyFn=null;
function noKeys(){keyFn=null;document.body.classList.remove('typing','writing')}
document.addEventListener('keydown',e=>{
  if(!keyFn||e.metaKey||e.ctrlKey||e.altKey||!$('party').hidden)return;
  if(e.repeat&&e.key!=='Backspace')return;
  if(/^[a-z .,!?']$/i.test(e.key)||(document.body.classList.contains('writing')&&/^(Backspace|Enter)$/.test(e.key))){e.preventDefault();wake();work++;noSure();document.activeElement?.blur();keyFn(e.key)}
});
const rows=extra=>`<div class="keys">${['qwertyuiop','asdfghjkl','zxcvbnm'].map(r=>`<div>${[...r].map(c=>`<button class="key" data-k="${c}" aria-label="Letter ${c}">${c}</button>`).join('')}</div>`).join('')}${extra||''}</div>`;
const boxes=(list,at,wide)=>list.map((w,i)=>`<i class="${i<at?'full':i===at?'now':''}${i===at-1?' new':''}"${wide?` style="min-width:${(w.length*.56+.7).toFixed(1)}em"`:''}>${i<at?w:''}</i>`).join('');
// Type one word, letter by letter. After two misses the right key gets a green ring
function type(word,el,done){
  document.body.classList.add('typing');el.classList.add('boxes');el.style.setProperty('--n',Math.max(5,word.length));
  let at=0,miss=0,hit=0;const draw=()=>el.innerHTML=boxes([...word],at);
  const ring=()=>$('choices').querySelectorAll('.help').forEach(b=>b.classList.remove('help'));
  $('choices').innerHTML=rows();draw();
  keyFn=k=>{
    k=k.toLowerCase();if(!/[a-z]/.test(k))return;const b=$('choices').querySelector(`[data-k="${k}"]`);
    if(k!==word[at]&&k===word[at-1]&&performance.now()-hit<600)return; // the right key, tapped twice
    if(k!==word[at]){miss++;b.classList.remove('miss');void b.offsetWidth;b.classList.add('miss');
      oops('',`That is| ${letter(k)}. Listen. ${cap(word)}.`);if(miss>1)$('choices').querySelector(`[data-k="${word[at]}"]`).classList.add('help');return}
    miss=0;hit=performance.now();ring();fx('pop',at);at++;draw();
    if(at<word.length)return speak(letter(k)+'.');
    noKeys();$('choices').innerHTML='';done();
  };
  $('choices').onclick=e=>{const b=e.target.closest('[data-k]');if(b&&guard(120))keyFn?.(b.dataset.k)};
}
// Put word cards in order. Each empty box is as wide as its word
const bare=w=>w.replace(/[.?!]/g,'');
function order(text,el,done){
  const words=text.split(' ');let at=0,miss=0,mix;do mix=shuffle(words);while(mix.join(' ')===text);
  el.classList.add('boxes','words');const draw=()=>el.innerHTML=boxes(words,at,true);draw();
  $('choices').innerHTML=`<div class="chips">${mix.map((w,i)=>`<button class="chip" data-i="${i}">${w}</button>`).join('')}</div>`;
  $('choices').onclick=e=>{
    const b=e.target.closest('[data-i]');if(!b||b.classList.contains('used')||!guard(250))return;const w=mix[b.dataset.i];
    if(w!==words[at]){miss++;b.classList.remove('miss');void b.offsetWidth;b.classList.add('miss');
      const why=at===0?'The first word has a capital letter.':at===words.length-1?'Look for the last word.':'What comes next?';oops(why,`That says| ${bare(w)}. ${why}`);
      if(miss>1)[...$('choices').querySelectorAll('.chip')].find(x=>!x.classList.contains('used')&&mix[x.dataset.i]===words[at]).classList.add('help');return}
    miss=0;$('choices').querySelectorAll('.help').forEach(x=>x.classList.remove('help'));b.classList.add('used');fx('pop',at);at++;draw();
    if(at<words.length)return speak(bare(w));
    $('choices').onclick=null;$('choices').innerHTML='';done();
  };
}
// Free writing. bank: words to tap. Every first check only helps, with a card and a green ring on the key, and the second one fixes it, so nobody gets stuck. Nothing is saved.
// model: {text: a good sentence for this picture, ok: is this a real sentence}. Words in a strange order: the model is read, and green rings lead along its words
function write(bank,bankEl,el,done,model){
  document.body.classList.add('typing','writing');
  let t='',up=true,hint='',lead=null;const asked=new Set(),cards=[],key=k=>$('choices').querySelector(`[data-k="${k}"]`),split=x=>x.trim().split(/\s+/).filter(Boolean);
  // The green ring: the key from the hint, or the next word of the model
  const target=()=>{
    if(hint)return key(hint);if(!lead)return null;
    const w=split(t),want=split(lead),same=(x,i)=>want[i]&&(x===want[i]||x===bare(want[i])||i===w.length-1&&!t.endsWith(' ')&&want[i].startsWith(x));
    if(!w.every(same))return key('Backspace');
    if(w.length<want.length)return!t||t.endsWith(' ')?[...bankEl.children].find(b=>b.dataset.w===bare(want[w.length])):null;
    return key(/[.?!]$/.test(t.trim())?'Enter':'.')};
  const draw=()=>{
    el.innerHTML=(t?t.replace(/ /g,'&nbsp;<wbr>'):'')+'<b class="caret"></b>';el.scrollTop=1e5;key('Shift').setAttribute('aria-pressed',up);
    $('choices').querySelectorAll('.key[data-k]').forEach(b=>{if(/^[a-z]$/.test(b.dataset.k))b.textContent=up?b.dataset.k.toUpperCase():b.dataset.k});
    document.querySelectorAll('#choices .help,#bank .help').forEach(b=>b.classList.remove('help'));target()?.classList.add('help')};
  $('choices').innerHTML=rows(`<div><button class="key xl" data-k="Shift" aria-label="Capital letter">${icon('shift')}</button><button class="key space" data-k=" " aria-label="Space">space</button>${['.','?','!'].map(c=>`<button class="key" data-k="${c}">${c}</button>`).join('')}<button class="key xl" data-k="Backspace" aria-label="Rub out">${icon('rub')}</button><button class="key xl ok" data-k="Enter" aria-label="Done">${icon('tick')}</button></div>`);
  bankEl.innerHTML=bank.map(w=>`<button class="chip" data-w="${w}">${w}</button>`).join('');
  const once=(k,head,why)=>{if(asked.has(k))return false;asked.add(k);oops(why,'',head);return true};
  const show=()=>{asked.add('model');lead=model.text;if(!lead.startsWith(t.trim())){t='';up=true}else if(t&&!t.endsWith(' '))t+=' ';oops(lead,`Listen. ${lead}`,'Good try!');draw()};
  const check=()=>{
    let s=t.trim();hint='';
    if(split(s).length<3){if(model&&asked.has('few')&&!asked.has('model'))return show();asked.add('few');oops('Write a few more words.','','Good start!');return draw()}
    if(model&&!model.ok(s)){if(!asked.has('model'))return show();s=model.text}
    if(!/^[A-Z]/.test(s)&&once('cap','Good writing!','The first word needs a capital letter.')){hint='Shift';return draw()}
    if(!/[.?!]$/.test(s)&&once('end','Good writing!','What goes at the end?')){hint='.';return draw()}
    s=cap(s);if(!/[.?!]$/.test(s))s+='.';noKeys();$('choices').innerHTML='';done(s);
  };
  keyFn=(k,tapped)=>{
    if(k==='Enter')return check();
    if(k==='Shift'){if(hint===k){t=cap(t.trimStart());up=false;hint='';noOops();fx('pop',3)}else up=!up;return draw()} // after the hint the arrow does what was asked
    if(k==='Backspace'){const c=cards.at(-1);if(c?.to===t.length)t=cards.pop().was;else{t=t.slice(0,-1);if(c&&t.length<c.to)cards.pop()}fx('click')} // a word card goes in one go
    else if(t.length<90){if(k===' '&&(!t||t.endsWith(' ')))return;if(/[.?!,]/.test(k))t=t.trimEnd();t+=tapped&&up?k.toUpperCase():k;fx('click')}
    hint='';up=!t;draw();
  };
  bankEl.onclick=e=>{const b=e.target.closest('[data-w]');if(!b||!keyFn||!guard(200)||t.length>80)return;const was=t;t=(t.trimEnd()+' '+b.dataset.w).trimStart()+' ';cards.push({was,to:t.length});hint='';up=false;fx('pop',3);speak(b.dataset.w);draw()};
  $('choices').onclick=e=>{const b=e.target.closest('[data-k]');if(b&&guard(90))keyFn?.(b.dataset.k,true)};
  draw();
}
// ---------- Dragging with the mouse or a finger. A tap works too: on.tap(el). on.drop(el,x,y) answers true when the thing may stay there
// The thing can be gone before the finger goes up: another child was faster, or the next question came. Then that hand is simply empty again
const hands=new Set();for(const k of ['pointerup','pointercancel'])addEventListener(k,e=>{for(const f of [...hands])f(e)});
function drag(root,sel,on){
  let d=null;
  const free=()=>{if(!d)return;const {el}=d;d=null;el.classList.remove('drag');el.style.translate='';on.over?.(null)},lost=e=>{if(d&&e.pointerId!==d.id)return;free();hands.delete(lost)};
  root.onpointerdown=e=>{if(d&&(d.id===e.pointerId||!d.el.isConnected))free();const el=e.target.closest(sel);if(!el||d||el.disabled||on.can&&!on.can(el))return;e.preventDefault();d={el,x:e.clientX,y:e.clientY,id:e.pointerId,far:false};hands.add(lost);try{el.setPointerCapture(e.pointerId)}catch{}};
  root.onpointermove=e=>{
    if(!d||e.pointerId!==d.id)return;if(!d.el.isConnected)return free();const x=e.clientX-d.x,y=e.clientY-d.y;if(!d.far&&Math.hypot(x,y)<8)return;
    if(!d.far){d.far=true;d.el.classList.add('drag');on.start?.(d.el)}d.el.style.translate=`${x}px ${y}px`;on.over?.(d.el,e.clientX,e.clientY)};
  root.onpointerup=root.onpointercancel=e=>{
    if(!d||e.pointerId!==d.id)return;if(!d.el.isConnected)return free();const {el,far}=d,slip=Math.hypot(e.clientX-d.x,e.clientY-d.y)<Math.max(22,Math.min(el.offsetWidth||0,el.offsetHeight||0)*.22);d=null;el.classList.remove('drag');on.over?.(null);
    if(!far){if(e.type==='pointerup')on.tap?.(el);return}
    if(slip&&on.tap&&e.type==='pointerup'){el.style.translate='';return on.tap(el)} // a finger that slipped a little meant a tap
    if(e.type!=='pointerup'||!on.drop(el,e.clientX,e.clientY)){el.classList.add('back');el.style.translate='';setTimeout(()=>el.classList.remove('back'),350)}else el.style.translate=''};
  root.onclick=e=>{const el=e.target.closest(sel);if(el&&e.detail===0&&!el.disabled)on.tap?.(el)}; // the keyboard
}
const inside=(el,x,y)=>{const r=el.getBoundingClientRect();return x>r.left&&x<r.right&&y>r.top&&y<r.bottom};
// Sort cards into boxes: drag a card to its box, or tap the card and then the box. Four cards wait below, and a new one comes at once.
// cards: {html, label, in, yes, no}. bins: {html, label, k, k2}
function sort(cards,bins,done){
  const todo=cards.slice(),all=cards.length;let n=0,held=null;
  $('stage').innerHTML=`<div id="sort" style="--b:${bins.length}"><div class="bins">${bins.map((b,i)=>`<button class="bin" data-b="${i}" aria-label="${b.label}" style="--k:${b.k};--k2:${b.k2}"><span class="top">${b.html}<b>${b.label}</b></span><span class="in"></span></button>`).join('')}</div><div class="tray">${Array.from({length:Math.min(4,all)},()=>'<div class="slot"></div>').join('')}</div></div>`;
  const root=$('sort'),bin=[...root.querySelectorAll('.bin')],slots=[...root.querySelectorAll('.slot')];
  const fill=s=>{const c=todo.shift();s.innerHTML=c?`<button class="item in" aria-label="${c.label}">${c.html}<span>${c.label}</span></button>`:'';if(c)s.firstChild.card=c};
  slots.forEach(fill);
  // A card that went wrong twice: as long as it is in the hand, its own box has a green ring
  const help=el=>bin.forEach((b,k)=>b.classList.toggle('help',!!el&&el.card.miss>1&&el.card.in===k));
  const hold=el=>{held?.classList.remove('held');held=el;el?.classList.add('held');root.classList.toggle('hold',!!el);help(el)};
  const put=(el,k)=>{
    const c=el.card;
    // The wrong box: the card stays in the hand, so only the box has to change
    if(c.in!==k){c.miss=(c.miss||0)+1;oops(c.no);hold(el);el.classList.remove('miss');void el.offsetWidth;el.classList.add('miss');return false}
    hold(null);noOops();fx('drop');n++;const s=el.parentNode;bin[k].querySelector('.in').insertAdjacentHTML('beforeend',`<i>${c.html}</i>`);bin[k].classList.remove('got');void bin[k].offsetWidth;bin[k].classList.add('got');fill(s);
    if(n===all){root.classList.add('all');done(c.yes)}else speak(c.yes);return true};
  drag(root,'.item',{start:el=>{hold(null);help(el);fx('tick');speak(el.card.say||cap(el.card.label)+'.')},over:(el,x,y)=>bin.forEach(b=>b.classList.toggle('over',!!el&&inside(b,x,y))),
    drop:(el,x,y)=>{const k=bin.findIndex(b=>inside(b,x,y));if(k>=0)return put(el,k);hold(el);return false},
    tap:el=>{fx('tick');hold(el);speak(el.card.say||cap(el.card.label)+'.')}});
  bin.forEach((b,k)=>b.onclick=()=>{if(held)put(held,k);else speak(bins[k].say||bins[k].label+'.')});
}
// As large as fits: n pictures in a w x h space, trying the given numbers of columns
function best(w,h,n,cols){let s=0,c=1;for(const k of cols){const v=Math.min(w/k,h/Math.ceil(n/k));if(v>s+.5){s=v;c=k}}return{s:Math.floor(s),c}}

function init(game){
  G=game;G.host||='bear';G.colors.sign||=['#ff5476','#ffbf24'];total=game.total||10;document.body.classList.toggle('mid',!!game.mid);document.body.classList.toggle('line',!!game.line);Sound.music(game.music||'fun');Sound.voice('all',game.title.toLowerCase().replace(/ /g,'-'));
  const r=document.documentElement.style;for(const k of ['bg','ray','soft','deep','hill'])if(game.colors[k])r.setProperty('--'+k,game.colors[k]);
  const btn=(id,ic,t,x='')=>`<button id="${id}" class="btn round" aria-label="${t}" title="${t}" ${x}>${icon(ic)}</button>`,MUTE='<button class="btn round" data-sound="sound"></button><button class="btn round" data-sound="music"></button>';
  document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true">${SPRITES}</svg>
  <section id="home"><div id="scene" aria-hidden="true">${game.scene||`<svg id="rays" viewBox="0 0 1440 810" preserveAspectRatio="xMidYMid slice"><g transform="translate(720 380)">${Array.from({length:15},(_,i)=>`<path d="M0 0 1800-110V110Z" transform="rotate(${i*24})"/>`).join('')}</g></svg>`}</div>
   <div class="bar">${btn('house','home','All games','hidden')}${btn('up','back','Back','hidden')}<span class="gap"></span>${MUTE}${btn('full','full','Full screen')}</div>
   <h1 id="sign"></h1><div id="picks"></div></section>
  <section id="game" hidden><div class="bar">${btn('back','back','Back')}${btn('ear','ear','Hear it again')}<div class="title"><h1 id="ask"></h1><p id="cap" aria-live="polite"></p></div><div id="stars" role="img"></div>${MUTE}</div>
   <main id="stage"></main>
   <footer><div id="left">${btn('again','again','Start this one again')}${btn('undo','undo','Undo','hidden')}</div><div id="choices"></div><button id="next" disabled aria-label="Next">${icon('next')}</button></footer></section>
  <div id="splash" hidden></div><div id="oops" role="status" hidden></div><div id="sure" role="group" aria-label="Start again?" hidden><b>Start again?</b><button id="yes" class="btn">Yes</button><button id="no" class="btn">No</button></div><section id="party" role="dialog" aria-label="Well done" hidden></section>`);
  Art.mount();Sound.show();$('ear').classList.add('ear');
  $('ear').onclick=()=>onRead?onRead():speak(line);
  $('picks').onclick=e=>{
    const b=e.target.closest('[data-t]'),c=e.target.closest('.chosen');
    if(c&&!b&&guard(300)){fx('tick');speak(line);return c.firstElementChild.animate([{transform:'none'},{transform:'translateY(-3%)'},{transform:'none'}],280)} // the big picture only says hello
    if(!b||!guard(600))return;fx('open');const x=(open?open.sub:G.picks)[b.dataset.t];
    if(!open&&x.sub){home(x);return speak(line)}
    // The same button always does the same: the next level only comes after Level up. Only a back arrow by accident costs nothing: the same picture within a minute goes on with the same level and stars
    const p=open||x,q=open?x:null,l=left;left=null;l&&l.p===p&&l.q===q&&performance.now()-l.at<60000?start(p,q,l.level,'',l.stars):start(p,q,x.start||1)};
  $('up').onclick=()=>{fx('back');home()};
  $('back').onclick=()=>{if(guard(500)){if(cur&&stars<total)left={p:cur.pick,q:cur.sub,level:cur.level,stars,at:performance.now()};fx('back');home(cur?.sub?cur.pick:null)}};
  $('again').onclick=()=>{if(guard(600))work>4&&!scored&&!$('undo').offsetWidth?sure():anew()};
  $('yes').onclick=()=>{if(guard(400))anew()};$('no').onclick=()=>{hush();noSure();fx('click')};
  $('game').addEventListener('pointerdown',e=>{if(e.target.closest('#stage,#choices'))work++;if(!e.target.closest('#again'))noSure()},true);
  if(game.undo){$('undo').hidden=false;$('undo').onclick=()=>{if(guard()){fx('click');game.undo()}}}
  // 550: a double tap on Next must not do something in the next round already
  $('next').onclick=()=>{if($('next').disabled||!guard(550))return;if(stars<total){fx('click');return G.round()}G.bye?($('next').disabled=true,$('next').classList.remove('show'),G.bye(party)):party()};
  if(!document.fullscreenEnabled)$('full').hidden=true;
  $('full').onclick=()=>{const p=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();p?.catch(()=>{$('full').hidden=true})};
  $('house').onclick=()=>{hush();fx('back');parent.postMessage('all-games','*')};
  // An iPhone or iPad from before 2022 cannot measure the stage in the style itself (1cqw): there it gets the numbers from here
  if(!CSS.supports('width','1cqw'))new ResizeObserver(()=>{const r=document.documentElement.style,s=$('stage');r.setProperty('--cw',s.clientWidth/100+'px');r.setProperty('--ch',s.clientHeight/100+'px')}).observe($('stage'));
  new ResizeObserver(()=>{if(inGame)G.fit?.()}).observe($('stage'));
  document.fonts?.load('100px "Lilita One"').then(Art.fitSigns).catch(()=>{});document.fonts?.ready.then(Art.fitSigns);
  // Did the page have to load again in the middle of a game, then it goes on at the same part, with the same stars
  const k=Place.read('game'),p=k?.g===G.title&&k.on&&G.picks[k.i],s=p&&p.sub?.[k.j];
  if(k?.g===G.title)earned=k.e;
  home(k?.g===G.title&&G.picks[k.o]);
  if(p&&!p.sub===!s)start(p,s,Math.min(k.l,most(s||p)),'',k.s);
  Place.keep('game',()=>({g:G.title,e:earned,o:G.picks.indexOf(open),on:inGame,i:G.picks.indexOf(cur?.pick),j:cur?.sub?cur.pick.sub.indexOf(cur.sub):-1,l:cur?.level,s:stars-(redo?1:0)}));
}
return{test:(i,j,l)=>start(G.picks[i],G.picks[i].sub?.[j],l),ring,unring,parts:(i,j)=>{const x=G.picks[i],y=x?.sub?x.sub[j]:x;return y&&{sub:!!x.sub,levels:y.levels||1}},drag,inside,oops,letter,sort,type,order,write,em,out,readAll,hush,ready,init,ask,choose,clear,won,best,bag,shuffle,pic,cap,W,$,fx,speak,cheer,guard,say:t=>{line=t},onRead:f=>{onRead=f},get stars(){return stars},get total(){return total}};
})();
