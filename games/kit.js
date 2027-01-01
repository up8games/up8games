// Shared by the UP8games games: start page, header, voice, music, sound effects, answers and reward stars.
// A game calls Kit.init({...}) once, then uses the helpers it returns.
const Kit=(()=>{
const SPRITES=`<symbol id="pal" viewBox="0 0 100 100"><path d="M50 6C54 6 56 9 58 13L66 31 86 34C95 35 97 43 91 49L77 62 81 82C82 91 75 95 67 91L50 81 33 91C25 95 18 91 19 82L23 62 9 49C3 43 5 35 14 34L34 31 42 13C44 9 46 6 50 6Z" fill="#ffca2c" stroke="#fff" stroke-width="7" stroke-linejoin="round" paint-order="stroke"/><path d="M69 90C74 92 82 90 81 82L77 62 91 49C97 43 95 35 86 34 84 58 78 78 62 88Z" fill="#f5ab12"/><ellipse cx="39" cy="48" rx="5" ry="6.500" fill="#2b1a5a"/><ellipse cx="61" cy="48" rx="5" ry="6.500" fill="#2b1a5a"/><circle cx="40.500" cy="45.500" r="1.800" fill="#fff"/><circle cx="62.500" cy="45.500" r="1.800" fill="#fff"/><path d="M40 58C43 69 57 69 60 58Z" fill="#a51d45" stroke="#2b1a5a" stroke-width="2.500" stroke-linejoin="round"/><circle cx="30" cy="57" r="4.500" fill="#ff8f7a"/><circle cx="70" cy="57" r="4.500" fill="#ff8f7a"/></symbol><symbol id="oh" viewBox="0 0 100 100"><path d="M50 6C54 6 56 9 58 13L66 31 86 34C95 35 97 43 91 49L77 62 81 82C82 91 75 95 67 91L50 81 33 91C25 95 18 91 19 82L23 62 9 49C3 43 5 35 14 34L34 31 42 13C44 9 46 6 50 6Z" fill="#ffca2c" stroke="#fff" stroke-width="7" stroke-linejoin="round" paint-order="stroke"/><path d="M69 90C74 92 82 90 81 82L77 62 91 49C97 43 95 35 86 34 84 58 78 78 62 88Z" fill="#f5ab12"/><ellipse cx="39" cy="48" rx="5" ry="6.500" fill="#2b1a5a"/><ellipse cx="61" cy="48" rx="5" ry="6.500" fill="#2b1a5a"/><circle cx="40.500" cy="45.500" r="1.800" fill="#fff"/><circle cx="62.500" cy="45.500" r="1.800" fill="#fff"/><ellipse cx="50" cy="63" rx="5.500" ry="6.500" fill="#a51d45" stroke="#2b1a5a" stroke-width="2.500"/><path d="M32 38Q37 33 43 36M68 38Q63 33 57 36" fill="none" stroke="#2b1a5a" stroke-width="3" stroke-linecap="round"/><circle cx="30" cy="57" r="4.500" fill="#ff8f7a"/><circle cx="70" cy="57" r="4.500" fill="#ff8f7a"/></symbol><symbol id="star" viewBox="0 0 100 100"><path d="M50 10 62 37 91 40 69 60 76 89 50 74 24 89 31 60 9 40 38 37Z" fill="#ff5a5f" stroke="#fff" stroke-width="13" stroke-linejoin="round" paint-order="stroke"/><path class="d" d="M50 10 62 37 91 40 69 60 76 89 50 74Z" fill="#e23d4f"/><path class="d" d="M43 42 49 29" stroke="#ffd0cb" stroke-width="6" stroke-linecap="round"/></symbol><symbol id="apple" viewBox="0 0 100 100"><path d="M50 32C36 20 10 26 11 54 12 78 30 94 42 90 48 88 52 88 58 90 70 94 88 78 89 54 90 26 64 20 50 32Z" fill="#e8313f" stroke="#fff" stroke-width="11" stroke-linejoin="round" paint-order="stroke"/><path class="d" d="M50 30C49 20 52 13 57 7" fill="none" stroke="#5b3216" stroke-width="6" stroke-linecap="round"/><path class="d" d="M58 20C64 8 76 7 84 10 80 21 70 26 58 20Z" fill="#8fd14a" stroke="#fff" stroke-width="3"/><path class="d" d="M23 54C22 44 27 38 34 36" fill="none" stroke="#ffb7b5" stroke-width="6" stroke-linecap="round"/></symbol><symbol id="fish" viewBox="0 0 100 100"><path d="M8 52C20 24 50 20 70 44L92 26C88 42 88 62 92 78L70 60C50 84 20 80 8 52Z" fill="#ff7a1a" stroke="#fff" stroke-width="11" stroke-linejoin="round" paint-order="stroke"/><path class="d" d="M44 30C52 44 52 60 44 74" fill="none" stroke="#fff" stroke-width="7"/><circle class="d" cx="26" cy="46" r="5.5" fill="#24143f"/></symbol><symbol id="car" viewBox="0 0 100 100"><path d="M8 70V52C8 47 12 45 18 44L30 26C32 23 34 22 38 22H62C66 22 68 23 70 26L81 44C89 45 92 48 92 54V70Z" fill="#1684e0" stroke="#fff" stroke-width="11" stroke-linejoin="round" paint-order="stroke"/><path class="d" d="M30 44 39 30H47V44ZM53 30H62L71 44H53Z" fill="#d9f1ff"/><g class="d" fill="#24143f" stroke="#fff" stroke-width="5"><circle cx="28" cy="71" r="11"/><circle cx="72" cy="71" r="11"/></g></symbol><symbol id="flower" viewBox="0 0 100 100"><circle cx="50" cy="22" r="23" fill="#fff"/><circle cx="74" cy="36" r="23" fill="#fff"/><circle cx="74" cy="64" r="23" fill="#fff"/><circle cx="50" cy="78" r="23" fill="#fff"/><circle cx="26" cy="64" r="23" fill="#fff"/><circle cx="26" cy="36" r="23" fill="#fff"/><circle cx="50" cy="22" r="18" fill="#e0358a"/><circle cx="74" cy="36" r="18" fill="#e0358a"/><circle cx="74" cy="64" r="18" fill="#e0358a"/><circle cx="50" cy="78" r="18" fill="#e0358a"/><circle cx="26" cy="64" r="18" fill="#e0358a"/><circle cx="26" cy="36" r="18" fill="#e0358a"/><circle cx="50" cy="50" r="17" fill="#ffca2c"/></symbol><symbol id="ball" viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="#7442e8" stroke="#fff" stroke-width="7"/><path d="M22 26C44 40 44 60 22 74M78 26C56 40 56 60 78 74" fill="none" stroke="#ffca2c" stroke-width="9"/></symbol><symbol id="circle" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#e8313f" stroke="#fff" stroke-width="8"/></symbol><symbol id="square" viewBox="0 0 100 100"><rect x="13" y="13" width="74" height="74" rx="13" fill="#1684e0" stroke="#fff" stroke-width="8"/></symbol><symbol id="triangle" viewBox="0 0 100 100"><path d="M50 15 88 83H12Z" fill="#ffc21f" stroke="#fff" stroke-width="20" stroke-linejoin="round" paint-order="stroke"/><path d="M50 15 88 83H12Z" fill="#ffc21f" stroke="#ffc21f" stroke-width="6" stroke-linejoin="round"/></symbol><symbol id="heart" viewBox="0 0 100 100"><path d="M50 86C10 58 8 42 12 30 18 12 42 12 50 30 58 12 82 12 88 30 92 42 90 58 50 86Z" fill="#a02bd1" stroke="#fff" stroke-width="13" stroke-linejoin="round" paint-order="stroke"/></symbol><symbol id="tall" viewBox="0 0 100 100"><rect x="12" y="78" width="30" height="17" rx="4" fill="#e6305c" stroke="#2b1a5a" stroke-width="3"/><rect x="12" y="59" width="30" height="17" rx="4" fill="#e6305c" stroke="#2b1a5a" stroke-width="3"/><rect x="12" y="40" width="30" height="17" rx="4" fill="#e6305c" stroke="#2b1a5a" stroke-width="3"/><rect x="12" y="21" width="30" height="17" rx="4" fill="#e6305c" stroke="#2b1a5a" stroke-width="3"/><rect x="12" y="2" width="30" height="17" rx="4" fill="#e6305c" stroke="#2b1a5a" stroke-width="3"/><rect x="58" y="78" width="30" height="17" rx="4" fill="#fff" stroke="#2b1a5a" stroke-width="3"/><rect x="58" y="59" width="30" height="17" rx="4" fill="#fff" stroke="#2b1a5a" stroke-width="3"/></symbol><symbol id="short" viewBox="0 0 100 100"><rect x="12" y="78" width="30" height="17" rx="4" fill="#fff" stroke="#2b1a5a" stroke-width="3"/><rect x="12" y="59" width="30" height="17" rx="4" fill="#fff" stroke="#2b1a5a" stroke-width="3"/><rect x="12" y="40" width="30" height="17" rx="4" fill="#fff" stroke="#2b1a5a" stroke-width="3"/><rect x="12" y="21" width="30" height="17" rx="4" fill="#fff" stroke="#2b1a5a" stroke-width="3"/><rect x="12" y="2" width="30" height="17" rx="4" fill="#fff" stroke="#2b1a5a" stroke-width="3"/><rect x="58" y="78" width="30" height="17" rx="4" fill="#e6305c" stroke="#2b1a5a" stroke-width="3"/><rect x="58" y="59" width="30" height="17" rx="4" fill="#e6305c" stroke="#2b1a5a" stroke-width="3"/></symbol><symbol id="hand" viewBox="0 0 100 100"><path d="M38 52V18a9 9 0 0 1 18 0v24l22 5c8 2 11 8 10 15l-3 20c-1 7-6 11-13 11H52c-6 0-10-2-14-7L20 64c-7-9 3-18 11-12Z" fill="#fff" stroke="#2b1a5a" stroke-width="6" stroke-linejoin="round"/></symbol>`;
const W=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];
for(let i=21;i<30;i++)W.push('twenty-'+W[i-20]);
W.push('thirty');
const cap=s=>s[0].toUpperCase()+s.slice(1), $=i=>document.getElementById(i);
const pic=(id,cls='')=>`<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true"><use href="#${id}"/></svg>`;
const ICON={
  home:'<path d="M3.500 11.500 12 4l8.500 7.500M6 10v9.500h12V10M10 19.500v-5h4v5"/>',
  levels:'<rect x="4" y="4" width="6.500" height="6.500" rx="1.500"/><rect x="13.500" y="4" width="6.500" height="6.500" rx="1.500"/><rect x="4" y="13.500" width="6.500" height="6.500" rx="1.500"/><rect x="13.500" y="13.500" width="6.500" height="6.500" rx="1.500"/>',
  ear:'<path d="M6.500 9.500a6 6 0 0 1 12 0c0 3-1.700 4-2.800 5.300-1 1.200-.7 2.400-1.300 3.700a3.400 3.400 0 0 1-6.300-.6"/><path d="M9.800 10a2.700 2.700 0 0 1 5.400 0c0 1.900-2.400 2-2.400 4"/>',
  full:'<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
  again:'<path d="M20 12a8 8 0 1 1-2.500-5.800"/><path d="M20 3v5h-5"/>',
  undo:'<path d="M9 5 4 10l5 5"/><path d="M4 10h10a5 5 0 0 1 0 10h-3"/>',
  next:'<path d="M4 12h15M13 6l6 6-6 6"/>'};
// Any emoji as a picture that scales like the drawn ones
const em=(e,cls='')=>`<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true"><text x="50" y="53" font-size="80" text-anchor="middle" dominant-baseline="central">${e}</text></svg>`;
const icon=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// A bag gives every value once before any repeats, and never the same twice running
function bag(list){let b=[],last;return()=>{if(!b.length){b=shuffle(list);if(b.length>1&&b.at(-1)===last)b.unshift(b.pop())}return last=b.pop()}}

// Music, effects, the voice and the two mute buttons live in sound.js, which the home page uses too
const {fx,hush,wake,readAll,out}=Sound, speak=t=>Sound.speak(t);
// Letters by their name only, so never "capital T"
const LETTER={a:'ay',b:'bee',c:'see',d:'dee',e:'ee',f:'eff',g:'jee',h:'aitch',i:'eye',j:'jay',k:'kay',l:'ell',m:'em',n:'en',o:'oh',p:'pee',q:'cue',r:'ar',s:'ess',t:'tee',u:'you',v:'vee',w:'double you',x:'ex',y:'why',z:'zed'};
const letter=c=>LETTER[c.toLowerCase()]||c;

const CHEER=['Great job!','Well done!','You did it!','Super!']; let cheers=0;
const cheer=()=>CHEER[cheers++%CHEER.length];

let G, total=10, stars=0, line='', page=0, onRead=null, quiet=0, inGame=false;
const guard=(ms=350)=>{const t=performance.now();if(t<quiet)return false;quiet=t+ms;return true};

// pic: what the students see. text: one short line for the adult. said: what the voice reads
function ask(picture,text,said,quietly){$('ask').innerHTML=picture;$('cap').textContent=text;line=said||text;if(!quietly)speak(line)}
function showStars(){$('stars').innerHTML=Array.from({length:total},(_,i)=>i).map(i=>`<i class="${i<stars?'on':''}">${pic('pal')}</i>`).join('');$('stars').setAttribute('aria-label',`${stars} of ${total} stars`)}

function home(){
  hush(); noKeys(); noOops(); inGame=false; onRead=null; G.leave?.();
  $('home').hidden=false;$('game').hidden=true;document.body.classList.remove('play');
  $('pages').innerHTML=(G.pages||[]).map((p,i)=>`<button class="btn" data-p="${i}" aria-pressed="${i===page}">${p}</button>`).join('');
  $('pages').hidden=!G.pages;
  $('tiles').innerHTML=G.tiles(page).map((t,i)=>`<button class="tile" data-t="${i}" aria-label="${t.label}" style="--k:${t.k};--k2:${t.k2}">${t.html}</button>`).join('');
  line=G.pickSay;
}
function play(v){
  inGame=true;stars=0;showStars();$('home').hidden=true;$('game').hidden=false;document.body.classList.add('play');
  G.pick(v,page);
}
// Answer buttons. A wrong one fades out, so the choice gets easier and nobody gets stuck
function choose(list,right,wrong){
  $('choices').innerHTML=list.map((c,i)=>`<button class="choice" data-c="${i}" aria-label="${c.label}">${c.html}</button>`).join('');
  $('choices').onclick=e=>{
    const b=e.target.closest('[data-c]'); if(!b||b.disabled||!guard())return;
    const c=list[b.dataset.c];
    if(c.ok){$('choices').onclick=null;b.classList.add('yes');right(c)}
    else{b.disabled=true;b.classList.add('no');fx('no');wrong(c)}
  };
}
// A wrong try: a small card says "Oops! Try again." with the reason in a few easy words. It goes away by itself and never blocks the game
let oopsT;const noOops=()=>{clearTimeout(oopsT);$('oops').hidden=true};
function oops(why,said){
  const el=$('oops');el.innerHTML=`${pic('oh')}<p><b>Oops! Try again.</b>${why?`<span>${why}</span>`:''}</p>`;el.hidden=false;el.classList.remove('in');void el.offsetWidth;el.classList.add('in');
  fx('no');clearTimeout(oopsT);oopsT=setTimeout(noOops,2600+(why||'').length*70);
  Sound.speak(`Oops! Try again. ${said||why||''}`,()=>{clearTimeout(oopsT);oopsT=setTimeout(noOops,900)});
}
let scored=false;
const clear=()=>{scored=false;noOops();noKeys();$('choices').innerHTML='';$('choices').onclick=null;$('next').classList.remove('show');$('next').disabled=true};
// Round finished: one more reward star, and the Next button appears
function won(){
  scored=true;stars=Math.min(total,stars+1);showStars();$('stars').children[stars-1].classList.add('new');fx(stars===total?'win':'good');ready();
}
// Shows Next without a star, for the middle of a round
function ready(){$('next').disabled=false;$('next').classList.add('show')}
// ---------- Typing and word cards, for the harder levels. Works with the real keyboard and by tapping the keys on the board
let keyFn=null;
function noKeys(){keyFn=null;document.body.classList.remove('typing','writing')}
document.addEventListener('keydown',e=>{
  if(!keyFn||e.metaKey||e.ctrlKey||e.altKey||!$('party').hidden)return;
  if(e.repeat&&e.key!=='Backspace')return;
  if(/^[a-z .,!?']$/i.test(e.key)||(document.body.classList.contains('writing')&&/^(Backspace|Enter)$/.test(e.key))){e.preventDefault();wake();document.activeElement?.blur();keyFn(e.key)}
});
const rows=extra=>`<div class="keys">${['qwertyuiop','asdfghjkl','zxcvbnm'].map(r=>`<div>${[...r].map(c=>`<button class="key" data-k="${c}" aria-label="Letter ${c}">${c}</button>`).join('')}</div>`).join('')}${extra||''}</div>`;
const boxes=(list,at,wide)=>list.map((w,i)=>`<i class="${i<at?'full':i===at?'now':''}${i===at-1?' new':''}"${wide?` style="min-width:${(w.length*.56+.7).toFixed(1)}em"`:''}>${i<at?w:''}</i>`).join('');
// Type one word, letter by letter. After two misses the right key gets a green ring
function type(word,el,done){
  document.body.classList.add('typing');el.classList.add('boxes');el.style.setProperty('--n',Math.max(5,word.length));
  let at=0,miss=0;const draw=()=>el.innerHTML=boxes([...word],at);
  const ring=()=>$('choices').querySelectorAll('.help').forEach(b=>b.classList.remove('help'));
  $('choices').innerHTML=rows();draw();
  keyFn=k=>{
    k=k.toLowerCase();if(!/[a-z]/.test(k))return;const b=$('choices').querySelector(`[data-k="${k}"]`);
    if(k!==word[at]){miss++;fx('no');b.classList.remove('miss');void b.offsetWidth;b.classList.add('miss');
      speak(`Good try! That is| ${letter(k)}. Listen. ${cap(word)}.`);if(miss>1)$('choices').querySelector(`[data-k="${word[at]}"]`).classList.add('help');return}
    miss=0;ring();fx('pop',at);at++;draw();
    if(at<word.length)return speak(letter(k)+'.');
    noKeys();$('choices').innerHTML='';done();
  };
  $('choices').onclick=e=>{const b=e.target.closest('[data-k]');if(b&&guard(120))keyFn?.(b.dataset.k)};
}
// Put word cards in order. Each empty box is as wide as its word
function order(text,el,done){
  const words=text.split(' ');let at=0,miss=0,mix;do mix=shuffle(words);while(mix.join(' ')===text);
  el.classList.add('boxes','words');const draw=()=>el.innerHTML=boxes(words,at,true);draw();
  $('choices').innerHTML=`<div class="chips">${mix.map((w,i)=>`<button class="chip" data-i="${i}">${w}</button>`).join('')}</div>`;
  $('choices').onclick=e=>{
    const b=e.target.closest('[data-i]');if(!b||b.classList.contains('used')||!guard(250))return;const w=mix[b.dataset.i];
    if(w!==words[at]){miss++;fx('no');b.classList.remove('miss');void b.offsetWidth;b.classList.add('miss');
      speak(`Good try! That says ${w.replace(/[.?!]/,'')}. `+(at===0?'The first word has a capital letter.':at===words.length-1?'Look for the last word.':'What comes next?'));
      if(miss>1)[...$('choices').querySelectorAll('.chip')].find(x=>!x.classList.contains('used')&&mix[x.dataset.i]===words[at]).classList.add('help');return}
    miss=0;$('choices').querySelectorAll('.help').forEach(x=>x.classList.remove('help'));b.classList.add('used');fx('pop',at);at++;draw();
    if(at<words.length)return speak(w);
    $('choices').onclick=null;$('choices').innerHTML='';done();
  };
}
// Free writing. bank: words to tap. The first check only helps, the second one fixes it, so nobody gets stuck. Nothing is saved
function write(bank,bankEl,el,done){
  document.body.classList.add('typing','writing');let t='',up=true;const asked=new Set();
  const draw=()=>{el.innerHTML=(t?t.replace(/ /g,'&nbsp;<wbr>'):'')+'<b class="caret"></b>';el.scrollTop=1e5;$('choices').querySelectorAll('.key[data-k]').forEach(b=>{if(b.dataset.k.length===1&&/[a-z]/.test(b.dataset.k))b.textContent=up?b.dataset.k.toUpperCase():b.dataset.k});$('choices').querySelector('[data-k=Shift]').setAttribute('aria-pressed',up)};
  $('choices').innerHTML=rows(`<div><button class="key big" data-k="Shift" aria-label="Capital letter">⇧</button><button class="key space" data-k=" " aria-label="Space">space</button>${['.','?','!'].map(c=>`<button class="key" data-k="${c}">${c}</button>`).join('')}<button class="key big" data-k="Backspace" aria-label="Rub out">⌫</button><button class="key big ok" data-k="Enter" aria-label="Done">✓</button></div>`);
  bankEl.innerHTML=bank.map(w=>`<button class="chip" data-w="${w}">${w}</button>`).join('');
  const nag=(k,s)=>{if(asked.has(k))return false;asked.add(k);fx('no');speak(s);return true};
  const check=()=>{
    t=t.trim();if(t.split(/\s+/).filter(Boolean).length<3){fx('no');speak('Good start! Write a few more words.');t+=t?' ':'';return draw()}
    if(!/^[A-Z]/.test(t)&&nag('cap','Good writing! What does the first word need? A capital letter!')){return draw()}
    if(!/[.?!]$/.test(t)&&nag('end','Good writing! What goes at the end?')){return draw()}
    t=cap(t);if(!/[.?!]$/.test(t))t+='.';noKeys();$('choices').innerHTML='';done(t);
  };
  keyFn=(k,tapped)=>{
    if(k==='Enter')return check();if(k==='Shift'){up=!up;return draw()}
    if(k==='Backspace')t=t.slice(0,-1);
    else if(t.length<90){if(k===' '&&(!t||t.endsWith(' ')))return;if(/[.?!,]/.test(k))t=t.trimEnd();t+=tapped&&up?k.toUpperCase():k;fx('click')}
    up=!t;draw();
  };
  bankEl.onclick=e=>{const b=e.target.closest('[data-w]');if(!b||!keyFn||!guard(200)||t.length>80)return;t=(t.trimEnd()+' '+b.dataset.w).trimStart()+' ';up=false;fx('pop',3);speak(b.dataset.w);draw()};
  $('choices').onclick=e=>{const b=e.target.closest('[data-k]');if(b&&guard(90))keyFn?.(b.dataset.k,true)};
  draw();
}
// Sort cards into two groups: tap a group, or drag the card to it. cards: {e, label, in: 0 or 1, yes, no}
function sort(cards,bins,done){
  let i=0;$('stage').innerHTML=`<div id="sort">${bins.map((b,k)=>`<button class="bin" data-b="${k}" style="--k:${b.k}"><span class="top">${b.html}</span><span class="in"></span></button>`).join('<div id="card"></div>')}</div>`;
  const el=$('card'),bin=[...document.querySelectorAll('.bin')];let from=null,busy=false;
  const show=()=>{const c=cards[i];busy=false;el.style.transform='';el.innerHTML=em(c.e)+`<span>${c.label}</span>`;el.classList.remove('in');void el.offsetWidth;el.classList.add('in');line=`${cap(c.label)}. ${bins[0].say}, or ${bins[1].say}?`;speak(line)};
  const put=k=>{
    if(busy||i>=cards.length||inGame===false)return;const c=cards[i];el.style.transform='';
    if(k!==c.in){fx('no');el.classList.remove('miss');void el.offsetWidth;el.classList.add('miss');speak(c.no);return}
    busy=true;el.innerHTML='';bin[k].querySelector('.in').insertAdjacentHTML('beforeend',em(c.e));fx('pop',i);i++;
    const last=i===cards.length;if(last){el.classList.add('gone');return done(c.yes)}
    readAll([c.yes],null,()=>{if(el.isConnected)show()});
  };
  bin.forEach((b,k)=>b.onclick=()=>{if(guard())put(k)});
  el.onpointerdown=e=>{if(busy)return;from=[e.clientX,e.clientY];try{el.setPointerCapture(e.pointerId)}catch{}};
  el.onpointermove=e=>{if(from)el.style.transform=`translate(${e.clientX-from[0]}px,${e.clientY-from[1]}px)`};
  el.onpointerup=el.onpointercancel=e=>{if(!from)return;from=null;const k=e.type==='pointerup'?bin.findIndex(b=>{const r=b.getBoundingClientRect();return e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom}):-1;if(k<0)el.style.transform='';else put(k)};
  show();
}
// As large as fits: n pictures in a w x h space, trying the given numbers of columns
function best(w,h,n,cols){let s=0,c=1;for(const k of cols){const v=Math.min(w/k,h/Math.ceil(n/k));if(v>s+.5){s=v;c=k}}return{s:Math.floor(s),c}}

function init(game){
  G=game;total=game.total||10;document.body.classList.toggle('mid',!!game.mid);Sound.tune(game.tune,game.bass,game.beat);
  const r=document.documentElement.style;for(const k of ['bg','ray','soft','deep'])r.setProperty('--'+k,game.colors[k]);
  document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true">${SPRITES}</svg>
  <svg id="rays" viewBox="0 0 1440 810" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g transform="translate(720 380)">${Array.from({length:15},(_,i)=>`<path d="M0 0 1800-110V110Z" transform="rotate(${i*24})"/>`).join('')}</g></svg>
  <section id="home"><div class="bar"><button id="site" class="btn round" aria-label="All games" title="All games" hidden>${icon('home')}</button>${pic('pal','big')}<div class="title"><h1>${game.title}</h1><p>${game.pickText}</p></div>
   <button class="btn round" data-sound="sound"></button><button class="btn round" data-sound="music"></button><button id="full" class="btn round" aria-label="Full screen" title="Full screen">${icon('full')}</button></div>
   <div id="pages"></div><div id="tiles"></div></section>
  <section id="game" hidden><div class="bar"><button id="back" class="btn round" aria-label="Choose again" title="Choose again">${icon('levels')}</button><div class="title"><h1 id="ask"></h1><p id="cap" aria-live="polite"></p></div>
   <button class="btn round ear" aria-label="Hear it again" title="Hear it again">${icon('ear')}</button><div id="stars" role="img"></div><button class="btn round" data-sound="sound"></button><button class="btn round" data-sound="music"></button></div>
   <main id="stage"></main>
   <footer><div id="left"><button id="again" class="btn round" aria-label="Start this one again" title="Start this one again">${icon('again')}</button><button id="undo" class="btn round" aria-label="Undo" title="Undo" hidden>${icon('undo')}</button></div><div id="choices"></div><button id="next" disabled aria-label="Next">${icon('next')}</button></footer></section>
  <div id="oops" role="status" hidden></div>
  <section id="party" hidden><div>${pic('pal')}${pic('pal')}${pic('pal')}${pic('pal')}${pic('pal')}</div><button id="on" aria-label="Keep playing">${icon('next')}</button></section>`);
  Sound.show();
  document.querySelector('.ear').onclick=()=>onRead?onRead():speak(line);
  $('tiles').onclick=e=>{const b=e.target.closest('[data-t]');if(!b||!guard(600))return;fx('click');play(G.tiles(page)[b.dataset.t].value)};
  $('pages').onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;page=+b.dataset.p;fx('click');home();$('pages').children[page].focus({preventScroll:true})};
  $('back').onclick=()=>{if(guard(500)){fx('click');home()}};
  $('again').onclick=()=>{if(guard(600)){fx('click');if(scored){stars--;showStars()}G.round(true)}};
  if(game.undo){$('undo').hidden=false;$('undo').onclick=()=>{if(guard()){fx('click');game.undo()}}}
  $('next').onclick=()=>{
    if($('next').disabled||!guard(700))return;
    if(stars<total){fx('click');return G.round()}
    G.leave?.();$('party').hidden=false;fx('win');speak(`Hooray! ${cap(W[total])} stars!`);$('on').focus();
  };
  $('on').onclick=()=>{if(!guard(700))return;fx('click');$('party').hidden=true;stars=0;showStars();G.round()};
  if(!document.fullscreenEnabled)$('full').hidden=true;
  $('full').onclick=()=>{const p=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();p?.catch(()=>{$('full').hidden=true})};
  if(location.hash.startsWith('#site')){$('site').hidden=false;$('site').onclick=()=>{hush();fx('back');parent.postMessage('all-games','*')}}
  new ResizeObserver(()=>{if(inGame)G.fit?.()}).observe($('stage'));
  home();
}
return{oops,letter,sort,type,order,write,em,out,readAll,hush,ready,init,ask,choose,clear,won,best,bag,shuffle,pic,cap,W,$,fx,speak,cheer,guard,say:t=>{line=t},onRead:f=>{onRead=f}};
})();
