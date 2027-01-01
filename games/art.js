// The shared drawings of UP8games, used by the home page and by every game.
const Art=(()=>{
// Everything is drawn here as SVG, with light from the top left
const INK='#2b1a4f';
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`;
const L=(d,s,w,x='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const E=(x,y,a,b,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`;
const R=(x,y,w,h,r,f,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${o}/>`;
const T=(x,y,s,t,r=0,c='')=>`<g transform="translate(${x} ${y})${r?` rotate(${r})`:''}${s!==1?` scale(${s})`:''}"${c?` class="${c}"`:''}>${t}</g>`;
const W=(t,x,y,z,f='#fff',o='')=>`<text x="${x}" y="${y}" font-size="${z}" fill="${f}" ${o}>${t}</text>`;

// Animals. c main, s shade, l light, k dark
const FUR={
 dino:{c:'#74d350',s:'#52b53c',l:'#d9f9ab',k:'#2c7a2b'},
 fox:{c:'#ff8d33',s:'#ec6d18',l:'#fff8ef',k:'#8c3b12'},
 bunny:{c:'#ffffff',s:'#d6daf4',l:'#ffc3d7',k:'#9095c6'},
 bear:{c:'#cc894d',s:'#ae6d37',l:'#ffe6c2',k:'#6b3d1b'}};
const HEAD={
 dino:'M0-90C56-90 94-62 103-22C127-4 130 38 104 60C78 80 40 86 0 86S-78 80-104 60C-130 38-127-4-103-22C-94-62-56-90 0-90Z',
 fox:'M0-84C54-84 90-58 104-16C110 2 121 18 132 31C136 36 132 41 126 40C118 39 110 41 103 47C88 70 50 86 0 86S-88 70-103 47C-110 41-118 39-126 40C-132 41-136 36-132 31C-121 18-110 2-104-16C-90-58-54-84 0-84Z',
 bunny:'M0-82C60-82 103-45 107 4C111 54 68 86 0 86S-111 54-107 4C-103-45-60-82 0-82Z',
 bear:'M0-82C62-82 106-44 111 6C115 56 70 86 0 86S-115 56-111 6C-106-44-62-82 0-82Z'};
const BODY='M-44 62C-66 96-76 150-72 198C-70 222-40 230 0 230S70 222 72 198C76 150 66 96 44 62Z';
const MASK='M-140 40L-106 2C-66-10-26 4 0 36C26 4 66-10 106 2L140 40L100 54C86 74 50 90 0 90S-86 74-100 54Z';
const eye=(x,y)=>`<g transform="translate(${x} ${y})"><g class="eye">${E(0,0,14,18,INK)}<circle cx="-4" cy="-6" r="6.2" fill="#fff"/><circle cx="5" cy="7" r="3" fill="#fff" opacity=".85"/></g></g>`;
const smile=(y,w,h)=>P(`M${-w} ${y}Q0 ${y+w*.34} ${w} ${y}Q${w*.86} ${y+h} 0 ${y+h}T${-w} ${y}Z`,'#8a1b3d')+P(`M${-w*.52} ${y+h*.8}Q0 ${y+h*.36} ${w*.52} ${y+h*.8}Q${w*.3} ${y+h} 0 ${y+h}T${-w*.52} ${y+h*.8}Z`,'#ff7f98');
const cheek=(x,y,o=.5,c='#ff5f86')=>E(-x,y,15,10,c,`opacity="${o}"`)+E(x,y,15,10,c,`opacity="${o}"`);
function ears(k){const f=FUR[k];
 if(k==='dino')return [[-62,-64,-34,.82],[62,-64,34,.82],[0,-84,0,1.08]].map(([x,y,r,s])=>T(x,y,s,P('M-28 8C-24-22-12-40-3-46Q0-48 3-46C12-40 24-22 28 8Z','#ffb92e')+P('M3-46C12-40 24-22 28 8H8C10-16 8-34 0-47Q1.5-47 3-46Z','#f09a17'),r)).join('');
 if(k==='fox'){const e=P('M-99-26C-114-56-124-92-123-118C-122-132-110-136-99-129C-70-112-42-94-22-72Z',f.c)+P('M-121-100C-123-107-123-113-123-118C-122-132-110-136-99-129C-90-123-81-118-72-112C-90-112-108-108-121-100Z','#5b2a1c')+P('M-90-54C-99-72-103-84-102-94C-101-100-96-101-91-98C-76-90-62-82-52-72Z','#ffd9bd');return e+`<g transform="scale(-1 1)">${e}</g>`}
 if(k==='bunny')return P('M-70-56C-96-112-96-196-62-202C-28-206-14-132-20-70Z',f.c)+P('M-20-70C-16-112-20-160-38-190C-46-202-54-203-62-202C-40-180-34-120-38-64Z',f.s)+P('M-58-74C-76-118-76-176-60-180C-42-182-34-126-38-78Z',f.l)
   +P('M20-70C12-122 24-186 54-196C74-202 92-184 106-164C118-147 128-132 134-120C138-110 128-104 118-108C106-113 96-116 88-116C84-94 78-72 70-56Z',f.c)+P('M88-116C84-94 78-72 70-56L52-62C60-86 62-104 60-124C66-122 78-118 88-116Z',f.s)+P('M36-80C32-122 40-166 56-172C66-174 74-166 78-152C66-146 62-134 62-122C62-106 58-92 52-76Z',f.l)+P('M78-152C84-160 96-156 106-144C114-134 122-124 126-116C112-120 98-126 86-126C72-126 64-118 62-122C62-134 66-146 78-152Z',f.c)+L('M64-124C74-132 90-128 104-120',f.s,5);
 return [-1,1].map(s=>E(82*s,-66,33,33,f.c)+E(82*s,-64,19,19,f.l)).join('')}
function head(k){const f=FUR[k],H=HEAD[k];
 const base=`<g clip-path="url(#h-${k})">${P(H,f.s)}${P(H,f.c,`transform="translate(${k==='fox'?-1.5:-6} -9)"`)}`;
 const shine=L(k==='bear'?'M-82-34Q-72-52-56-62':'M-76-46Q-54-68-22-73','#fff',10,'opacity=".45"');
 if(k==='dino')return base+E(-2,46,112,40,f.l)+E(-88,-38,9,9,f.s)+E(-98,-18,6,6,f.s)+E(84,-44,9,9,f.s)+E(96,-24,6,6,f.s)+'</g>'+shine+E(-17,20,5,7,f.k)+E(17,20,5,7,f.k)+eye(-50,-22)+eye(50,-22)+cheek(90,26,.62,'#ff8a80')+smile(40,38,34)+P('M-25 45L-19 57L-12 48Z','#fff')+P('M25 45L19 57L12 48Z','#fff');
 if(k==='fox')return base+P(MASK,'#f0dccb')+P(MASK,f.l,'transform="translate(-5 -7)"')+'</g>'+shine+eye(-48,2)+eye(48,2)+cheek(84,36,.42)+P('M-15 31Q0 22 15 31Q13 46 0 47T-15 31Z',INK)+E(-5,33,4,2.5,'#fff','opacity=".6"')+smile(53,17,20);
 if(k==='bunny')return base+'</g>'+P('M-14-80Q-16-98-2-102Q-4-92 4-90Q10-98 20-96Q12-88 16-78Z',f.c)+cheek(80,40,.45)+eye(-45,4)+eye(45,4)
   +`<g fill="#cfeeff" fill-opacity=".28" stroke="${INK}" stroke-width="7.5"><circle cx="-45" cy="3" r="33"/><circle cx="45" cy="3" r="33"/></g>`+L('M-12 0Q0-7 12 0M-78-2L-103-9M78-2L103-9',INK,7.5)+L('M-64-8L-54-19M26-8L36-19','#fff',5,'opacity=".9"')
   +P('M-11 32Q0 26 11 32Q9 42 0 43T-11 32Z','#ff6f97')+smile(50,19,23)+R(-9,51,8.500,11,2.5,'#fff')+R(.5,51,8.500,11,2.5,'#fff');
 return base+P('M-130-52Q0-88 130-52L128-24Q0-60-128-24Z','#e8324f')+P('M-130-43Q0-79 130-43L129-34Q0-70-129-34Z','#fff')+'</g>'+eye(-47,6)+eye(47,6)+cheek(82,38,.42)+E(0,46,45,33,f.l)+P('M-17 27Q0 17 17 27Q15 43 0 44T-17 27Z','#4a2712')+E(-6,29,4.5,2.800,'#fff','opacity=".55"')+smile(52,20,21)}
function shirt(k){const f=FUR[k],two=(a,b)=>`<g clip-path="url(#h-body)">${P(BODY,b)}${P(BODY,a,'transform="translate(-7 -6)"')}`;
 if(k==='dino')return two('#ffd23c','#efb113')+R(-90,126,180,18,0,'#fff','opacity=".95"')+R(-90,160,180,18,0,'#fff','opacity=".95"')+'</g>';
 if(k==='fox')return two('#3f7fe8','#2c64c6')+'</g>'+P('M10 98L40 92L54 156Q56 164 48 166L32 170Q24 171 22 164Z','#c41f3c')+P('M10 96L36 91L50 154Q52 161 44 163L31 166Q24 167 22 160Z','#ef3b56')+L('M20 128L42 123M24 146L47 141','#fff',6)+P('M-54 70Q0 100 54 70L60 92Q0 128-60 92Z','#c41f3c')+P('M-54 66Q0 96 54 66L59 85Q0 119-59 85Z','#ef3b56');
 if(k==='bunny')return two('#14a8ae','#0c8a94')+P('M-90 60L-14 64L-26 240H-90ZM90 60L14 64L26 240H90Z','#fff')+P('M14 64L26 240H90V60L60 62Q74 150 50 236Z','#dfe4f8','opacity=".8"')+'</g>'+P('M-30 66L-8 66L-20 118L-46 92ZM30 66L8 66L20 118L46 92Z','#eef1ff')+L('M34 142H56','#c3c9ec',5)+R(38,128,6,16,2,'#e8324f')+R(47,131,6,13,2,'#3f7fe8');
 return two('#e8324f','#c41f3c')+P('M-60 60H-34V240H-60ZM60 60H34V240H60Z','#fff','opacity=".95"')+'</g>'+W('8',0,178,74,'#fff')}
const paw=(k,x,y,s=1)=>{const f=FUR[k];return T(x,y,s,P('M-25-12C-25-28-13-34 0-34S25-28 25-12V6C25 18 15 22 0 22S-25 18-25 6Z',f.s)+P('M-25-12C-25-28-13-34 0-34S25-28 25-12V0C25 12 15 16 0 16S-25 12-25 0Z',f.c)+L('M-8 15V4M8 15V4',f.k,4,'opacity=".55"'))};
// Head and shoulders; the counter hides the rest
const bust=k=>P(BODY,FUR[k].s)+shirt(k)+ears(k)+head(k);

// A picture for every game, 120 x 120: top colour, ground colour, drawing
const apple=(x,y,s)=>T(x,y,s,P('M0-18C-14-30-40-24-39 4C-38 28-20 44-8 40C-2 38 2 38 8 40C20 44 38 28 39 4C40-24 14-30 0-18Z','#ef3b47')+P('M8 40C20 44 38 28 39 4C39.5-8 35-16 28-21C32 4 18 30-12 40C-4 38 2 38 8 40Z','#cc1f33')+L('M0-18C-1-28 2-36 6-41','#6b3a16',6)+P('M5-30C11-44 24-45 33-41C29-29 17-23 5-30Z','#58b947')+L('M-27 2C-28-8-23-14-16-16','#fff',6,'opacity=".6"'));
const num=(x,y,r,c,d,t)=>`<circle cx="${x}" cy="${y+3}" r="${r}" fill="${d}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`+W(t,x,y+r*.42,r*1.25);
const cubeF=(x,y,w,h,c,d)=>R(x,y,w,h,5,d)+R(x,y,w,h-4,5,c)+R(x+4,y+3.5,w-14,3.5,1.700,'#fff','opacity=".5"');
const ICON={
 'two-ways':['#ffcb35','#ffb70f',L('M60 40L32 84M60 40L88 84','#fff',9)+num(60,38,26,'#7c4ff2','#4f27b8','5')+num(32,85,21,'#f0528d','#b7275f','3')+num(88,85,21,'#2f8fe8','#1a66b4','2')],
 count:['#a5e77d','#82d45a',apple(60,40,.62)+apple(33,84,.62)+apple(87,84,.62)],
 patterns:['#35c0b8','#1fa79f',L('M-4 40H124M-4 80H124','#fff',5,'opacity=".75"')+[0,1,2,3,4,5].map(i=>{const x=24+i%3*36,y=40+(i>2?40:0);return i%2?R(x-15,y-12,30,30,7,'#d99a08')+R(x-15,y-15,30,30,7,'#ffd23c')+L(`M${x-7} ${y-7}H${x+2}`,'#fff',4.5,'opacity=".8"'):`<circle cx="${x}" cy="${y+3}" r="16.5" fill="#c4233a"/><circle cx="${x}" cy="${y}" r="16.5" fill="#ff4d63"/>`+L(`M${x-8} ${y-4}Q${x-5} ${y-9} ${x} ${y-10}`,'#fff',4.5,'opacity=".7"')}).join('')],
 more:['#8fd0ff','#63b6f4',R(10,100,100,8,4,'#fff')+[0,1,2,3].map(i=>cubeF(20,78-i*21,34,22,'#7c4ff2','#5a2fce')).join('')+[0,1].map(i=>cubeF(66,78-i*21,34,22,'#f5831f','#cf5f06')).join('')],
 story:['#bda6ff','#9b7ef8',P('M37 66V34H45V41H52V34H68V41H75V34H83V66Z','#ff8fb5')+P('M26 66V34H46V66ZM74 66V34H94V66Z','#ffb0cb')+P('M22 36L36 12L50 36ZM70 36L84 12L98 36Z','#e8324f')+P('M53 66V56A7 7 0 0 1 67 56V66Z','#7a2b52')+P('M8 104V68Q34 56 60 70Q86 56 112 68V104Q86 94 60 108Q34 94 8 104Z','#4f27b8')+P('M12 98V64Q36 54 60 67V101Q36 88 12 98Z','#fff')+P('M108 98V64Q84 54 60 67V101Q84 88 108 98Z','#e9e3ff')+L('M21 72Q35 67 50 73M21 83Q35 78 50 84M70 73Q85 67 99 72M70 84Q85 78 99 83','#b9a7e8',4)],
 spell:['#ffdc66','#ffc62f',[['c',24,64,-8,'#2f8fe8'],['t',96,64,8,'#1f9d55'],['a',60,55,0,'#e8324f']].map(([l,x,y,r,c])=>T(x,y,1,R(-19,-21,38,48,9,'#d6930c')+R(-19,-25,38,48,9,'#fff')+W(l,0,13,44,c),r)).join('')],
 sentence:['#7cc8fb','#4fabee',R(14,27,86,74,10,'#2b7fc4')+R(14,23,86,74,10,'#fff')+W('Aa',45,61,36,INK)+L('M25 78H66','#c8d6ea',6)+`<circle cx="82" cy="78" r="6.5" fill="#e8324f"/>`+T(85,71,1,P('M0 0L4-15H-4Z','#f6d7a8')+P('M0 0L1.5-6H-1.5Z',INK)+R(-8,-52,16,38,0,'#ffc928')+R(3,-52,5,38,0,'#f2a50f')+R(-8,-62,16,11,2,'#c9d2e4')+R(-8,-72,16,12,5,'#ff7f98'),38)],
 weather:['#6c9bfa','#426fdc',L('M36 84L31 97M60 88L55 101M87 84L82 97','#bfe6ff',7)+P('M67 60L46 89H61L54 113L82 80H66L74 60Z','#ffd23c')+P('M30 72A20 20 0 0 1 27 32A29 29 0 0 1 82 25A23 23 0 0 1 94 71Q93 72 90 72Z','#c9dcff')+P('M30 65A18 18 0 0 1 28 31A28 28 0 0 1 80 25A21 21 0 0 1 92 65Z','#fff')],
 habits:['#8ee0f7','#5cc6ec',`<circle cx="28" cy="34" r="13" fill="#fff" opacity=".85"/><circle cx="94" cy="88" r="15" fill="#fff" opacity=".85"/><circle cx="50" cy="19" r="7" fill="#fff" opacity=".85"/>`+T(60,62,1,R(-58,-3,116,15,7.5,'#c41f3c')+R(-58,-5,116,14,7,'#ef3b56')+R(18,-24,36,20,3,'#fff')+L('M26-22V-8M36-22V-8M46-22V-8','#cfe2f2',3)+P('M17-23C13-38 27-44 34-36C40-46 52-40 50-33C58-32 58-23 53-22Z','#4fd6c2')+L('M25-32Q29-35 32-33','#fff',4,'opacity=".8"'),-36)],
 eat:['#ffdf70','#ffc838',T(66,56,1,P('M-3-22C-22-28-28-44-22-54C-12-50-6-44-3-36C-6-50 0-62 8-66C14-56 13-44 8-35C14-42 24-44 31-41C29-28 18-20 7-20Z','#4cb648')+P('M-17-14C-11-27 13-27 18-14C22 8 8 42-1 56C-4 60-8 60-9 55C-16 36-24 8-17-14Z','#f5831f')+P('M18-14C22 8 8 42-1 56C-3 59-6 60-8 57C4 32 10 4 6-23C11-22 16-19 18-14Z','#dc680a')+L('M-16-3H-6M-13 14H-2M4 4H13M1 26H7','#b95302',4,'opacity=".7"'),34)],
 feel:['#67dccb','#38c2b2',[0,1,2,3,4,5,6,7].map(i=>`<path d="M-9-34L0-51L9-34Z" fill="#fff3b8" stroke="#fff3b8" stroke-width="5" stroke-linejoin="round" transform="translate(60 60) rotate(${i*45})"/>`).join('')+`<circle cx="60" cy="62" r="33" fill="#f2a50f"/><circle cx="60" cy="60" r="33" fill="#ffd23c"/>`+E(48,56,5,6.5,INK)+E(72,56,5,6.5,INK)+`<circle cx="46.5" cy="53.5" r="2" fill="#fff"/><circle cx="70.5" cy="53.5" r="2" fill="#fff"/>`+E(39,67,5,3.5,'#ff8a5c')+E(81,67,5,3.5,'#ff8a5c')+L('M49 68Q60 80 71 68',INK,5)],
 respect:['#c8abff','#a884f5',P('M24 26H96Q108 26 108 38V78Q108 90 96 90H66L44 108Q42 109 42 106V90H24Q12 90 12 78V38Q12 26 24 26Z','#7a50cf','transform="translate(0 4)"')+P('M24 20H96Q108 20 108 32V74Q108 86 96 86H66L44 104Q42 105 42 102V86H24Q12 86 12 74V32Q12 20 24 20Z','#fff')+P('M60 76C38 62 34 50 38 41C43 31 56 32 60 42C64 32 77 31 82 41C86 50 82 62 60 76Z','#e8324f')+L('M45 46Q46 41 51 40','#fff',4.5,'opacity=".75"')]};
const tile=(id,x,y,z)=>{const [a,b,d]=ICON[id];return `<g transform="translate(${x-z/2} ${y-z/2}) scale(${z/120})"><g clip-path="url(#tile)"><rect width="120" height="120" fill="${a}"/><path d="M0 120V92Q60 66 120 92V120Z" fill="${b}"/>${d}</g></g>`};
// The games of a subject as small pictures in a row; they get smaller when there are more than four
const row=(ids,x,y)=>{const n=ids.length,g=n>4?9:13,z=Math.min(62,(292-(n-1)*g)/n),w=n*z+(n-1)*g;return ids.map((id,i)=>{const X=x-w/2+z/2+i*(z+g);return R(X-z*.56,y-z*.56,z*1.12,z*1.12,z*.26,'#fff')+tile(id,X,y,z)}).join('')};
// The animal cheering, with both paws up
const cheer=k=>T(-92,78,1,paw(k,0,0,1.05),-18)+T(92,78,1,paw(k,0,0,1.05),18);
const pop=t=>`<g class="pop">${t}</g>`;
// One stall, 340 x 510: sign, awning, the animal behind the counter, its games on the front
function stall(s){
  const w=320/6,stripes=(y,f)=>[0,1,2,3,4,5].map(i=>P(`M${10+i*w} ${y}H${10+(i+1)*w}V${y+40}A${w/2} ${w/2} 0 0 1 ${10+i*w} ${y+40}Z`,f||(i%2?'#fff':s.a))).join('');
  return `<svg viewBox="0 0 340 510" aria-hidden="true">`+E(170,500,162,13.8,INK,'opacity=".16"')+R(38,120,264,240,0,s.p)+R(24,120,16,366,4,'#c98e4e')+R(300,120,16,366,4,'#c98e4e')+R(24,120,11,366,4,'#e4b377')+R(300,120,11,366,4,'#e4b377')
   +pop(T(170,292,.8,bust(s.who)))+`<g opacity=".15" clip-path="url(#wall)">${stripes(114,INK)}</g>`+stripes(100)+R(10,88,320,22,8,s.b)
   +R(20,8,300,92,24,INK,'opacity=".14"')+R(20,0,300,92,24,s.a)+R(29,9,282,74,17,'none','stroke="#fff" stroke-width="5"')+W(s.name,170,65,60)
   +R(14,362,312,134,16,s.b)+R(14,362,312,124,16,s.a)+R(4,352,332,26,12,'#b97c3d')+R(4,350,332,21,10,'#f0bd7e')
   +pop(T(170,292,.8,paw(s.who,-102,74)+paw(s.who,102,74)))+row(s.games.map(g=>g.pic),170,432)+'</svg>';
}
// The animal in a small square, next to the subject name on the stage
const badge=s=>`<svg viewBox="0 0 200 200" aria-hidden="true"><g clip-path="url(#badge)">${R(0,0,200,200,0,s.a)}<circle cx="100" cy="124" r="98" fill="${s.l}" opacity=".5"/>${s.who==='bunny'?T(100,142,.58,bust(s.who)):T(100,122,.66,bust(s.who))}</g></svg>`;
const word=(t,x,y,z,f,o,w,r=0)=>`<text x="${x}" y="${y}" font-size="${z}" fill="${f}" stroke="${o}" stroke-width="${z*w}" stroke-linejoin="round" paint-order="stroke" ${r?`transform="rotate(${r} ${x} ${y})"`:''}>${t}</text>`;
const title=(x,y,z,o={})=>{const t='UP8games',c=o.colours||['#ff5476','#ffbf24','#3fc457','#2f9bff','#ff8420','#9a5cf5','#ff5476','#ffbf24'],w=[.6,.56,.56,.52,.5,.8,.52,.45];let p=x-w.reduce((a,b)=>a+b)*z/2,s='',f='';[...t].forEach((l,i)=>{const cx=p+w[i]*z/2,cy=y+[0,-5,3,-3,2,-4,3,-2][i]*z/110,r=[-5,3,-3,4,-2,2,-4,5][i];p+=w[i]*z;s+=word(l,cx,cy+z*.06,z,INK,INK,.27,r);f+=word(l,cx,cy,z,c[i],'#fff',.12,r)});return s+f};
// A game title in the same playful letters: each letter a little crooked, one colour per word. fitSigns() makes it as wide as its letters
const sign=(t,cols=['#ff5476','#ffbf24'],z=100)=>{
  const a=[...t],off=a.map((_,i)=>[0,-5,4,-3,3,-4][i%6]),dy=off.map((o,i)=>i?o-off[i-1]:o).join(' '),rot=a.map((_,i)=>[-4,3,-3,4,-2,3][i%6]).join(' ');
  let k=0;const words=t.split(' ').map((w,i,l)=>`<tspan fill="${cols[i%cols.length]}">${w}${i<l.length-1?' ':''}</tspan>`).join('');
  const line=(extra,inner,down=0)=>`<text x="0" y="${z+down}" dy="${dy}" rotate="${rot}" font-size="${z}" stroke-linejoin="round" xml:space="preserve" ${extra}>${inner}</text>`;
  return `<svg class="sign" role="img" aria-label="${t}" viewBox="0 0 ${Math.round(a.length*z*.56)} ${z*1.4}"><g font-family="'Lilita One',ui-rounded,'Arial Rounded MT Bold',Nunito,sans-serif" aria-hidden="true">${line(`fill="${INK}" stroke="${INK}" stroke-width="${z*.27}"`,t,z*.06)}${line(`fill="#fff" stroke="#fff" stroke-width="${z*.13}"`,t)}${line('',words)}</g></svg>`};
const fitSigns=()=>document.querySelectorAll('svg.sign').forEach(s=>{const b=s.querySelector('text').getBBox();if(b.width)s.setAttribute('viewBox',`${b.x-16} ${b.y-4} ${b.width+32} ${b.height+20}`)});
const clip=(id,d)=>`<clipPath id="${id}">${d}</clipPath>`;

// ---------- Two tones from one shape: the shape in the dark tone, and again in the main tone, moved a little to the top left
const CLIPS=[];
const two=(d,main,dark,x=-5,y=-5,o='')=>{let i=CLIPS.indexOf(d);if(i<0){i=CLIPS.push(d)-1;const m=document.querySelector('#art-defs defs');if(m)m.insertAdjacentHTML('beforeend',`<clipPath id="t${i}"><path d="${d}"/></clipPath>`)}return `<g clip-path="url(#t${i})" ${o}>${P(d,dark)}${P(d,main,`transform="translate(${x} ${y})"`)}</g>`};
const shine=(d,w=5,o=.55)=>L(d,'#fff',w,`opacity="${o}"`);
// A darker (f below 1) or lighter tone of a colour
const tone=(hex,f)=>'#'+[1,3,5].map(i=>{const v=parseInt(hex.slice(i,i+2),16);return Math.round(f<1?v*f:v+(255-v)*(f-1)).toString(16).padStart(2,'0')}).join('');
// The shapes that drawings are cut out with. They stand once in the page, in an invisible picture
function mount(){
  if(document.getElementById('art-defs'))return;
  const d=document.createElement('div');d.innerHTML=`<svg id="art-defs" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${Object.entries(HEAD).map(([k,d])=>clip('h-'+k,`<path d="${d}"/>`)).join('')+clip('h-body',`<path d="${BODY}"/>`)+clip('pp','<rect x="-90" y="-110" width="180" height="174"/>')+clip('wall','<rect x="24" y="100" width="292" height="250"/>')+clip('tile','<rect width="120" height="120" rx="26"/>')+clip('card','<rect width="200" height="200" rx="26"/>')+clip('badge','<rect width="200" height="200" rx="46"/>')}${CLIPS.map((p,i)=>clip('t'+i,`<path d="${p}"/>`)).join('')}</defs></svg>`;
  document.body.prepend(d.firstChild);
}
return{INK,P,L,E,R,T,W,FUR,HEAD,BODY,MASK,eye,smile,cheek,ears,head,shirt,paw,bust,apple,ICON,tile,row,pop,stall,badge,word,title,sign,fitSigns,cheer,clip,two,shine,tone,mount};
})();
