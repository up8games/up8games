// The songs of UP8games, written for this site. The browser plays them on instruments it makes itself, so nothing is downloaded.
// A tune is written in steps of the scale, eight to a bar: 1 to 7, ' is an octave up, a comma an octave down, # and b a half step. A dot is silence, a dash holds the note.
// Chords: 1 4 5 6m 2m, with a 7 behind it for a seventh (57); two in one bar are written as 4/5.
const Music=(()=>{
const FUN=[
 {name:'Sunny side',vol:.87,key:72,bpm:112,lead:['whistle','marimba'],strum:'D.DU.UDU',bass:'1..15.5.',
  A:['1 5 6m 4 1 5 4/5 1','5 . 5 6 5 . 3 . | 2 . 2 3 2 . 7, . | 1 . 1 2 3 . 5 . | 6 - - 5 4 - . . | 5 . 5 6 5 . 1\' . | 7 . 6 . 5 . 2 . | 6 . 5 4 2 . 7, . | 1 - - - . 5, 6, 7,'],
  B:['4 5 1 6m 4 5 1 5','6 . 6 . 6 5 4 5 | 5 - . 2 5 - . . | 5 . 5 . 5 4 3 4 | 3 - . 1 3 - . . | 4 . 4 . 6 5 4 3 | 2 . 2 . 5 4 3 2 | 3 . 5 . 1\' . 5 . | 2 - - - 5 - - -'],
  end:['1 5/1','1 . 5, 5, 6, . 5, . | . . 7, . 1 . . .']},
 {name:'Hop along',vol:.97,key:67,bpm:118,swing:.3,lead:['marimba','piano'],strum:'D.DUD.DU',bass:'1...5...',
  A:['1 1 4 1 1 6m 2m/5 1','1 . 3 . 5 . 3 . | 6 . 5 . 3 - . . | 4 . 6 . 1\' . 6 . | 5 - - - . . 5 . | 1\' . 7 . 1\' . 5 . | 6 . 5 . 6 . 3 . | 4 . 3 . 2 . 5, . | 1 - . 1 1 - . .'],
  B:['4 1 4 1 2m 5 1 5','6 . 1\' . 6 . 4 . | 5 . 1\' . 5 . 3 . | 6 . 1\' . 2\' . 1\' . | 5 - - - 3 - - - | 4 . 4 5 6 . 4 . | 5 . 5 6 7 . 5 . | 1\' . 5 . 3 . 5 . | 2\' - - - 7 - 5 -'],
  end:['5 1','5 . 6 . 7 . . . | 1\' . . 5 1\' . . .']},
 {name:'Island bus',vol:.99,key:65,bpm:104,lead:['pan','pan'],strum:'.DU..DU.',bass:'1..5..1.',
  A:['1 4 5 1 1 4 5 1','3 . . 5 . . 1\' . | 6 . . 1\' . . 6 . | 5 . . 7 . . 2\' . | 1\' . 5 . 3 - . . | 3 . . 5 . . 1\' . | 6 . . 4 . . 6 . | 5 . 4 . 2 . 7, . | 1 . 1 . 1 - . .'],
  B:['6m 3m 4 1 6m 3m 4 5','1\' . . 7 . . 6 . | 7 . . 5 . . 3 . | 6 . . 5 . . 4 . | 5 - - - 3 - - - | 1\' . . 7 . . 6 . | 7 . . 5 . . 7 . | 1\' . . 6 . . 4 . | 5 . 5 6 7 - . .'],
  end:['4/5 1','6 . 4 . 7 . 5 . | 1\' . 5 . 1\' . . .']},
 {name:'Clap clap',vol:.93,key:69,bpm:114,lead:['marimba','whistle'],strum:'D..UD.DU',bass:'1...1.5.',answer:'.....CCC',
  A:['1 5 1 5 4 1 57 1','1 . 1 . 3 . 5 . | 5 4 2 . . . . . | 1 . 1 . 3 . 5 . | 7 6 5 . . . . . | 1\' . 1\' . 6 . 4 . | 5 . 5 . 3 . 1 . | 2 . 3 . 4 . 2 . | 1 - . . . . . .'],
  B:['6m 4 1 5 6m 4 5 5','3 . 6 . 6 . 5 6 | 1\' - 6 - 4 - . . | 3 . 5 . 5 . 4 5 | 7 - 5 - 2 - . . | 3 . 6 . 6 . 5 6 | 1\' - 6 - 4 . 6 . | 5 . 6 . 7 . 2\' . | 5 . 5 . 5 - . .'],
  end:['1 57/1','1 . 5, 5, 6, . 5, . | . . 7, . 1 . . .']},
 {name:'Train to the beach',vol:1.1,key:67,bpm:124,lead:['melodica','whistle'],strum:'D.U.D.U.',bass:'1...5...',train:1,
  A:['1 1 4 1 5 4 1/5 1','3 . 3 2 1 . 2 . | 3 . 5 . 5 - . . | 6 . 6 5 4 . 6 . | 5 - . 3 5 - . . | 2 . 2 3 2 . 5 . | 4 . 4 5 6 . 4 . | 5 . 3 . 2 . 7, . | 1 - - - . . . .'],
  B:['4 5 3m 6m 4 5 1 1','1\' . 1\' . 6 . 1\' . | 2\' . 7 . 5 - . . | 7 . 7 . 5 . 7 . | 1\' . 6 . 3 - . . | 6 . 6 . 4 . 6 . | 5 . 6 . 7 . 5 . | 1\' - . 5 3 . 5 . | 1\' - . . . . . .'],
  end:['5 1','2 . 2 . 5 . 7 . | 1\' . . . 1\' . . .']},
 {name:'Jelly bounce',vol:.98,key:70,bpm:108,swing:.3,lead:['piano','marimba'],strum:'D.DUD.DU',bass:'1...5...',
  A:['1 67 27 5 1 67 27/5 1','3 . 5 . 1\' . 5 . | 3 . 5 . #1\' . 5 . | 2\' . 1\' . 6 . #4 . | 5 - 2 - 7, - . . | 3 . 5 . 1\' . 5 . | 3 . 5 . #1\' . 5 . | 2\' . 1\' . 7 . 5 . | 1\' . 5 . 1\' - . .'],
  B:['4 4m 1 67 27 5 1 5','6 . 1\' . 6 . 4 . | b6 . 1\' . b6 . 4 . | 5 . 1\' . 5 . 3 . | 5 . #1\' . 6 - . . | 6 . 1\' . 2\' . 6 . | 7 . 2\' . 7 . 5 . | 1\' . 7 1\' 5 . 3 . | 2 . 5 . 2 - . .'],
  end:['1 5/1','1 . 5, 5, 6, . 5, . | . . 7, . 1 . . .']},
 {name:'Bubble pop',vol:.86,key:72,bpm:120,lead:['marimba','glock'],strum:'D.DU.UD.',bass:'1.1.5.1.',
  A:['4 5 6m 1 4 5 1 1','6 . 5 6 1\' . 6 . | 5 . 3 5 . 2 . . | 3 . 2 3 5 . 3 . | 1 - . 5, 1 - . . | 6 . 5 6 1\' . 6 . | 2\' . 1\' 2\' 7 . 5 . | 1\' - - 5 3 - - 5 | 1\' - . . . . . .'],
  B:['6m 4 1 5 6m 4 1 5','1\' . 1\' 6 . 6 1\' . | 6 . 6 4 . 4 6 . | 5 . 5 3 . 3 5 . | 2 . 2 3 2 - . . | 1\' . 1\' 6 . 6 1\' . | 2\' . 1\' 6 . 4 6 . | 5 . 6 5 . 3 1 . | 2 . 3 4 5 - . .'],
  end:['4/5 1','6 . 1\' . 7 . 2\' . | 1\' . 1\' . 1\' . . .']},
 {name:'Kangaroo',vol:1.13,key:65,bpm:106,swing:.2,lead:['marimba','melodica'],strum:'.D.D.D.U',bass:'1...5...',
  A:['1 1 57 57 57 57 1 1','1 . 5, . 1 . 3 . | 5 - 3 - 1 . . . | 2 . 5, . 2 . 4 . | 7 - 4 - 2 . . . | 7, . 2 . 4 . 6 . | 5 . 4 . 2 . 7, . | 1 . 3 . 5 . 6 7 | 1\' . . . 1 . . .'],
  B:['4 1 5 1 4 1 27 5','4 . 6 . 1\' . 6 . | 3 . 5 . 1\' . 5 . | 2 . 5 . 7 . 5 . | 1\' . 5 . 3 . 1 . | 4 . 6 . 1\' . 6 . | 5 . 1\' . 3\' . 1\' . | 2\' . 1\' . 6 . #4 . | 5 . 6 . 7 . 5 .'],
  end:['57 1','5 . 5 . 6 . 7 . | 1\' . . . 1 . . .']}];
// For bedtime and for the weather
const CALM=[
 {name:'Moon',vol:1.07,key:72,bpm:84,beats:3,lead:['glock','glock'],pick:'3.2.1.',bass:'1.....',
  A:['1 5 6m 3m 4 1 2m 5','5 - - - 3 - | 2 - - - - - | 3 - - - 1 - | 7, - - - - - | 6, - 1 - 4 - | 3 - - - 5 - | 4 - - 3 2 - | 2 - - - . .'],
  B:['4 1 2m 6m 4 1 5 1','4 - - - 6 - | 5 - - - 3 - | 4 - - - 2 - | 3 - - - - - | 4 - 5 - 6 - | 5 - 3 - 1 - | 2 - - 3 2 - | 1 - - - . .'],
  end:['4 1','4 - - - 2 - | 1 - - - - -']},
 {name:'Clouds',vol:.82,key:67,bpm:88,lead:['glock','whistle'],pick:'3.2.1.2.',bass:'1...5...',
  A:['1 4 1 5 6m 4 1/5 1','5 - 3 - 2 - 1 - | 6, - - - 1 - - - | 3 - 5 - 3 - 1 - | 2 - - - - - . . | 3 - 5 - 6 - 5 - | 4 - - - 6 - - - | 5 - 3 - 2 - 7, - | 1 - - - - - . .'],
  B:['4 1 2m 5 4 1 5 1','6 - - 5 4 - - - | 5 - - 4 3 - - - | 4 - - 3 2 - 4 - | 5 - - - - - . . | 6 - - 5 4 - - - | 5 - - 4 3 - 1 - | 2 - - 3 2 - - - | 1 - - - - - . .'],
  end:['5 1','2 - 3 - 2 - 7, - | 1 - - - - - - -']},
 {name:'Look up',vol:.95,key:65,bpm:94,lead:['marimba','glock'],pick:'3.214.21',bass:'1...5...',
  A:['6m 4 1 5 6m 4 1/5 6m','6, . 1 . 3 . 1 . | 4 - 3 - 1 - . . | 1 . 3 . 5 . 3 . | 2 - - - . . . . | 6, . 1 . 3 . 6 . | 6 - 5 - 4 - . . | 3 . 1 . 2 . 7, . | 6, - - - . . . .'],
  B:['4 1 5 6m 4 1 5 5','6 - 5 - 4 - . . | 5 - 3 - 1 - . . | 2 - 3 - 5 - . . | 3 - - - . . . . | 6 - 5 - 4 - . . | 5 - 3 - 1 - . . | 2 - 1 - 7, - . . | 2 - - - . . . .'],
  end:['4 1','4 - 3 - 1 - . . | 1 - - - - - - -']}];

// ---------- From what is written to a list of notes: when, which instrument, which note, how loud, how long
const STEP=[0,2,4,5,7,9,11],mod=(a,b)=>(a%b+b)%b;
const pitch=(s,key)=>{const [,x,d,o]=/^([#b]?)([1-7])([',]*)$/.exec(s);return key+STEP[d-1]+(x==='#')-(x==='b')+12*(o.match(/'/g)?.length||0)-12*(o.match(/,/g)?.length||0)};
const chord=(s,key)=>{const [,d,q]=/^([1-7])(m?7?)$/.exec(s),root=mod(key+STEP[d-1],12),third=q[0]==='m'?3:4;return{root,notes:[root,(root+third)%12,(root+7)%12,...(q.includes('7')?[(root+10)%12]:[])]}};
// Real ukulele grips: of all places on the four strings, the easiest one that has every note of the chord
const grips={};
const grip=c=>grips[c.notes]||=(()=>{let best=null,low=1e9;for(let n=0;n<625;n++){const f=[n%5,(n/5|0)%5,(n/25|0)%5,n/125|0],p=[67,60,64,69].map((s,i)=>s+f[i]);if(!p.every(x=>c.notes.includes(x%12)))continue;const miss=c.notes.filter(x=>!p.some(y=>y%12===x)).length,cost=miss*30+f.reduce((a,b)=>a+b)+Math.max(...f);if(cost<low){low=cost;best=p}}return best})();
function make(song){
  const beat=60/song.bpm,per=(song.beats||4)*2,bar=beat*per/2,list=[],calm=!!song.pick;let t=.05;
  const when=(b,k)=>t+b*bar+((k>>1)+(k%2?.5+(song.swing||0)*.5:0))*beat;
  const put=(at,k,m,v,l)=>list.push({t:Math.max(0,at+(Math.random()-.5)*.008),k,m,v:v*(song.vol||1)*(.93+Math.random()*.14),l});
  // full: 0 only the ukulele, 1 a soft first time, 2 with everything, 3 with a second voice on top
  function part([chords,tune],full,lead,shift=0,bars){
    const key=song.key+shift,ch=chords.split(' ').map(c=>c.split('/').map(x=>chord(x,key))),n=bars||ch.length,at=(b,k)=>{const c=ch[b];return c[c.length>1&&k>=per/2?1:0]};
    for(let b=0;b<n;b++){
      const last=b===n-1,hits=p=>[...p].map((c,k)=>[c,k]).filter(x=>x[0]!=='.');
      // Ukulele
      if(calm)for(const [c,k] of hits(song.pick))put(when(b,k),'uke',grip(at(b,k))[[0,1,2,3][c-1]],.5,1.1);
      else{const s=hits(song.strum);s.forEach(([c,k],i)=>{const g=grip(at(b,k)),end=i<s.length-1?when(b,s[i+1][1]):when(b+1,s[0][1]),up=c==='U',o=up?[3,2,1]:[0,1,2,3];
        o.forEach((q,j)=>put(when(b,k)+j*(up?.008:.012),'uke',g[q],(up?.42:k%4===2?.72:.58)*(full?1:.95),end-when(b,k)))})}
      // Bass: 1 the ground note, 5 the one above or below it
      if(full)hits(song.bass).forEach(([c,k],i,s)=>{const r=at(b,k).root,low=40+mod(r-40,12),m=c==='5'?(low>45?low-5:low+7):low,end=i<s.length-1?s[i+1][1]:per;put(when(b,k),'bass',m,k?.75:.95,(end-k)*beat/2*.92)});
      // A little drumming
      if(!calm){
        for(let k=0;k<per;k++)if(song.train?1:full||k%2===0)put(when(b,k),'shake',0,k%4===2?.75:k%2?.34:.5,0);
        if(full>1||full&&b>=n/2){put(when(b,0),'kick',0,.9,0);put(when(b,4),'kick',0,.7,0)}
        if(full>1){put(when(b,2),'clap',0,.7,0);put(when(b,6),'clap',0,.75,0);if(last){put(when(b,5),'wood',79,.6,0);put(when(b,6),'wood',74,.6,0);put(when(b,7),'wood',69,.7,0)}}
        if(song.answer&&full&&b%4===1)for(const [c,k] of hits(song.answer))put(when(b,k),'clap',0,1,0);
      }
      if(!tune)continue;
      // The tune, and the second voice a third or more under it, always a note of the chord
      const w=tune.split('|')[b].trim().split(/\s+/);
      w.forEach((x,k)=>{if(x==='.'||x==='-')return;let h=k+1;while(h<w.length&&w[h]==='-')h++;const m=pitch(x,key),l=(h-k)*beat/2,v=(k===0?.95:k%2?.72:.84)*(full===1?.9:1);
        put(when(b,k),lead,m,v,l);
        if(full>2&&k%2===0){let d=m-3;while(!at(b,k).notes.includes(mod(d,12)))d--;put(when(b,k),lead==='marimba'?'glock':'marimba',lead==='marimba'?d+12:d,.42,l)}});
      // The last time round, small bells fill the gaps
      if(full>2)w.forEach((x,k)=>{if(x==='.'&&k%2&&w[k-1]!=='-'){const c=at(b,k).notes;put(when(b,k),'glock',84+mod(c[(b+k)%c.length]-84,12),.3,.5)}});
    }
    t+=n*bar;
  }
  const [a,b]=song.lead,A=song.A,B=song.B;
  part([A[0]],0,a,0,calm?2:4);part(A,1,a);if(!calm)part(A,2,b);part(B,2,b);part(A,calm?2:3,a,song.lift||0);
  // The end: a small closing line, and one last chord
  part(song.end,2,a,song.lift||0);
  const g=grip(chord('1',song.key+(song.lift||0)));
  if(calm)g.forEach((m,i)=>put(t+i*.09,'uke',m,.5,2));
  return{name:song.name,list:list.sort((x,y)=>x.t-y.t),len:t+(calm?1.6:.3)};
}

// ---------- The instruments. Every note is worked out once and kept
const TAU=Math.PI*2,hz=m=>440*2**((m-69)/12);
const wave=(ac,sec,f)=>{const sr=ac.sampleRate,n=Math.round(sec*sr),b=ac.createBuffer(1,n,sr),d=b.getChannelData(0);f(d,n,sr);let top=0;for(let i=0;i<n;i++)top=Math.max(top,Math.abs(d[i]));const out=Math.round(sr*.02);for(let i=0;i<n;i++)d[i]*=Math.min(1,(n-i)/out)/top;return b};
// A sound built of pure tones: [how many times the note, how loud, how fast it fades]. hit: the knock of the stick
const tones=(ac,m,sec,parts,hit=0,soft=.002)=>wave(ac,sec,(d,n,sr)=>{
  for(const [r,a,q] of parts){const w=TAU*hz(m)*r/sr;if(w>2.6)continue;const c=2*Math.cos(w),k=Math.exp(-q/sr);let y1=Math.sin(-w),y0=0,e=a;for(let i=0;i<n;i++){d[i]+=y0*e;const y=c*y0-y1;y1=y0;y0=y;e*=k}}
  for(let i=0;i<n&&i<sr*.03;i++){const s=i/sr;d[i]=d[i]*Math.min(1,s/soft)+(Math.random()*2-1)*hit*Math.exp(-s*240)}});
// A plucked string: a short burst of noise that runs round and gets softer and rounder every time
const string=(ac,m,sec,bright,ring)=>{let tune=1;const b=wave(ac,sec,(d,n,sr)=>{
  const N=Math.max(2,Math.round(sr/hz(m)-.5)),l=new Float32Array(N),p=Math.round(N*.2),c=new Float32Array(N);let a=0,mean=0;tune=hz(m)*(N+.5)/sr;
  for(let i=0;i<N;i++){a+=(Math.random()*2-1-a)*bright;c[i]=a;mean+=a/N}
  for(let i=0;i<N;i++)l[i]=c[i]-mean-(c[(i+N-p)%N]-mean);
  const g=10**(-3*N/(sr*ring));let old=l[N-1];for(let i=0;i<n;i++){const k=i%N,v=g*(.5*l[k]+.5*old);old=l[k];l[k]=v;d[i]=v}});b.tune=tune;return b};
const hiss=(ac,sec,low,env)=>wave(ac,sec,(d,n,sr)=>{let a=0,z=0;for(let i=0;i<n;i++){const x=Math.random()*2-1;a+=(x-a)*low[0];z+=(a-z)*low[1];d[i]=(a-z)*env(i/sr)}});
const PIANO=[1,.55,.38,.22,.16,.09,.06].flatMap((a,i)=>[[(i+1)*1.0016,a,2.6+i*1.1],[(i+1)*.9984,a*.8,2.9+i*1.1]]);
const KIT={ // level, left or right, how much room, and how to make one note. long: the note lasts as long as it is written
  uke:{g:.25,p:-.25,r:.2,f:(ac,m)=>string(ac,m,1.5,.5,1.5)},
  bass:{g:.30,p:0,r:0,f:(ac,m)=>tones(ac,m,1.3,[[1,1,2.6],[2,.6,4.2],[3,.3,6.5],[4,.13,9]],.02,.005)},
  marimba:{g:.34,p:.15,r:.22,f:(ac,m)=>tones(ac,m,1,[[1,1,5.5],[3.95,.26,17],[9.4,.07,42]],.05)},
  glock:{g:.21,p:.3,r:.4,f:(ac,m)=>tones(ac,m,1.8,[[1,1,3.2],[2.76,.24,7],[5.4,.06,14]],.015)},
  pan:{g:.32,p:.12,r:.3,f:(ac,m)=>tones(ac,m,1.1,[[1,1,4.2],[2.003,.5,5.4],[3.01,.2,8],[4.1,.1,12]],.03,.004)},
  piano:{g:.27,p:.12,r:.2,f:(ac,m)=>tones(ac,m,1.5,PIANO,.04)},
  melodica:{g:.15,p:.1,r:.25,long:[.03,.07],f:(ac,m)=>tones(ac,m,2.4,[1,.62,.44,.3,.17,.1,.06].flatMap((a,i)=>[[(i+1)*1.002,a,.35],[(i+1)*.998,a*.7,.35]]),0,.02)},
  whistle:{g:.165,p:.1,r:.4,long:[.04,.08],f:(ac,m)=>wave(ac,2.4,(d,n,sr)=>{let ph=0,a=0,z=0;const f=hz(m);for(let i=0;i<n;i++){const s=i/sr;ph+=TAU*f*(1-.03*Math.exp(-s*34)+.0055*Math.sin(TAU*5.4*s)*Math.min(1,Math.max(0,(s-.14)/.2)))/sr;const x=Math.random()*2-1;a+=(x-a)*.3;z+=(a-z)*.1;d[i]=Math.sin(ph)+.1*Math.sin(2*ph)+(a-z)*.09}})},
  kick:{g:.34,p:0,r:0,f:ac=>wave(ac,.28,(d,n,sr)=>{let ph=0;for(let i=0;i<n;i++){const s=i/sr;ph+=TAU*(54+110*Math.exp(-s*38))/sr;d[i]=Math.sin(ph)*Math.exp(-s*15)*Math.min(1,s/.002)}})},
  clap:{g:.34,p:.05,r:.5,f:ac=>hiss(ac,.2,[.34,.14],s=>[0,.011,.022].reduce((a,x,i)=>a+(s>=x?Math.exp(-(s-x)*(i===2?32:260)):0),0))},
  shake:{g:.15,p:.35,r:.1,f:ac=>hiss(ac,.1,[.95,.6],s=>Math.min(1,s/.022)*Math.exp(-Math.max(0,s-.022)*48))},
  wood:{g:.26,p:-.3,r:.3,f:(ac,m)=>tones(ac,m,.14,[[1,1,34],[2.42,.4,55]],.04,.001)}};
const made={}; // every note that was worked out
// Every instrument goes through its own channel, with a little room around it
function band(ac,to){
  const room=ac.createConvolver(),wet=ac.createGain(),n=Math.round(ac.sampleRate*.9),b=ac.createBuffer(2,n,ac.sampleRate);
  for(const c of [0,1]){const d=b.getChannelData(c);let a=0;for(let i=0;i<n;i++){a+=(Math.random()*2-1-a)*.45;d[i]=a*Math.exp(-i/ac.sampleRate*6.5)}}
  room.buffer=b;wet.gain.value=.5;room.connect(wet).connect(to);
  const lane={};
  for(const k in KIT){const g=ac.createGain(),q=KIT[k];g.gain.value=q.g;let last=g;if(ac.createStereoPanner){last=ac.createStereoPanner();last.pan.value=q.p;g.connect(last)}last.connect(to);if(q.r){const s=ac.createGain();s.gain.value=q.r;g.connect(s).connect(room)}lane[k]=g}
  return(e,t)=>{
    const q=KIT[e.k],b=made[e.k+e.m+'@'+ac.sampleRate]||=q.f(ac,e.m),s=ac.createBufferSource(),g=ac.createGain(),long=q.long;s.buffer=b;if(b.tune)s.playbackRate.value=b.tune;
    let end=t+b.duration;
    if(long){end=t+Math.max(.1,e.l*.94);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(e.v,t+long[0]);g.gain.setValueAtTime(e.v,Math.max(t+long[0],end-long[1]));g.gain.linearRampToValueAtTime(0,end)}
    else{g.gain.setValueAtTime(e.v,t);if((e.k==='uke'||e.k==='bass')&&e.l&&t+e.l<end){g.gain.setValueAtTime(e.v,t+e.l);g.gain.exponentialRampToValueAtTime(.001,t+e.l+.07);end=t+e.l+.08}}
    s.connect(g).connect(lane[e.k]);s.start(t);s.stop(end);
  };
}
return{fun:FUN,calm:CALM,make,band,pitch,chord,grip};
})();
