// The people in the HPE games, in the style of the animals on the home page. Everyone can be any age; nobody is a real person
const People=(()=>{
const INK='#2b1a5a',{P,L,E,R,T,two,tone,smile}=Art;
const LIST=[
 {n:'Sam',his:'his',skin:'#c98b5e',hair:'#4a2d21',shirt:'#14a8ae',style:'short'},
 {n:'Mia',his:'her',skin:'#f6c9a3',hair:'#b1602f',shirt:'#f0528d',style:'bob'},
 {n:'Zara',his:'her',skin:'#8f5a3a',hair:'#2f1c16',shirt:'#ff9a3d',style:'curly'},
 {n:'Leo',his:'his',skin:'#f8d3b0',hair:'#e0a437',shirt:'#3f7fe8',style:'spiky',glasses:1},
 {n:'Aisha',his:'her',skin:'#dca97b',hair:'#7c4ff2',shirt:'#5b74e0',style:'scarf'},
 {n:'Kai',his:'his',skin:'#e0b083',hair:'#2a2224',shirt:'#57b04a',style:'short'}];
for(const p of LIST){p.dark=tone(p.skin,.88);p.hd=tone(p.hair,.8);p.sd=tone(p.shirt,.82)}
const FACE='M-36-4C-36-32-20-43 0-43S36-32 36-4V6C36 28 20 40 0 40S-36 28-36 6Z';
const BACK={bob:p=>two('M-46 22C-56-34-32-56 0-56S56-34 46 22Q44 34 30 32H-30Q-44 34-46 22Z',p.hd,tone(p.hair,.68)),scarf:p=>two('M-47 12C-50-38-26-56 0-56S50-38 47 12C47 42 32 62 0 62S-47 42-47 12Z',p.hair,p.hd),curly:()=>''};
const HAIR={
 short:p=>two('M-40 4C-48-36-24-56 2-55 30-57 48-34 40 4 36-4 35-13 27-20 11-12-15-12-29-20-35-14-36-4-40 4Z',p.hair,p.hd),
 bob:p=>two('M-40 0C-44-40-24-55 0-55S44-40 40 0C29-7 18-18 8-29-4-17-22-5-40 0Z',p.hair,p.hd),
 curly:p=>[[-39,-4],[-37,-22],[-24,-39],[0,-47],[24,-39],[37,-22],[39,-4],[-11,-30],[12,-31]].map(([x,y])=>E(x+1.5,y+2,14.5,14.5,p.hd)+E(x,y,14,14,p.hair)).join(''),
 spiky:p=>two('M-40 3C-48-20-41-34-46-49L-26-42-17-61-4-47 11-63 17-47 37-54 35-36C46-24 44-10 40 3 35-9 32-18 22-24 5-15-15-15-29-21-35-16-36-8-40 3Z',p.hair,p.hd),
 scarf:p=>two('M-41 16C-49-42-22-55 0-55S49-42 41 16C39-17 24-29 0-29S-39-17-41 16Z',p.hair,p.hd)};
const eye=(x,y)=>E(x,y,5.4,7,INK)+E(x-1.5,y-2.4,2.3,2.3,'#fff')+E(x+1.9,y+2.6,1.2,1.2,'#fff','opacity=".85"');
const shut=(x,y)=>L(`M${x-6} ${y}Q${x} ${y+5} ${x+6} ${y}`,INK,3.4);
// Mouths: smile, brush (teeth showing), flat, sad, oh, big (a wide clean smile)
const MOUTH={smile:()=>smile(14,11.5,12),
 brush:()=>R(-15,12,30,15,7.5,'#fff',`stroke="${INK}" stroke-width="2.600"`)+L('M-14 19.500H14M-5 13V26M5 13V26','#c9d5ea',1.6),
 big:()=>P('M-18 9Q0 13 18 9Q17 30 0 30T-18 9Z','#8a1b3d')+P('M-16.500 10.500Q0 14 16.500 10.500L15.500 18Q0 22-15.500 18Z','#fff')+P('M-9 27Q0 20 9 27Q5 30 0 30T-9 27Z','#ff7f98'),
 flat:()=>L('M-9 20Q0 18 9 20',INK,3.4),sad:()=>L('M-9 24Q0 15 9 24',INK,3.4),oh:()=>E(0,21,6,7.5,'#8a1b3d')};
const head=(p,x,y,s=1,face='smile',eyes='open')=>T(x,y,s,(BACK[p.style]?.(p)||'')+(p.style==='scarf'?'':E(-37,5,8.5,9.5,p.skin)+E(37,5,8.5,9.5,p.dark)+E(-37,5,4,5,p.dark))+two(FACE,p.skin,p.dark,-4,-4)+HAIR[p.style](p)+E(-23,15,7,5,'#ff5f86','opacity=".32"')+E(23,15,7,5,'#ff5f86','opacity=".32"')+(eyes==='shut'?shut(-14,2)+shut(14,2):eye(-14,1)+eye(14,1))+L('M-2.500 9.500Q0 11.500 2.500 9.500',tone(p.skin,.72),2.6)+(p.glasses?`<g fill="#cfeeff" fill-opacity=".25" stroke="${INK}" stroke-width="2.800"><circle cx="-14" cy="1.500" r="12"/><circle cx="14" cy="1.500" r="12"/></g>`+L('M-2 1H2',INK,2.8):'')+MOUTH[face]());
const limb=(d,c,w=16)=>L(d,c,w);
// Shoulders and chest, cut off by the edge of a picture
const body=(x,y,c,d=tone(c,.82))=>two(`M${x-38} 206V${y+28}Q${x-38} ${y} ${x-12} ${y}H${x+12}Q${x+38} ${y} ${x+38} ${y+28}V206Z`,c,d,-6,-4);
// A whole person, 250 high, standing. wear: clothes, bathers, or shower (only behind a shower door, a towel or foam). arms and legs: a pose, or two lines of your own. hz: a smaller head makes a grown-up. hat: lies on the head; over: lies on top of everything
const ARMS={down:['M-29 62Q-44 84-46 112','M29 62Q44 84 46 112'],up:['M-29 62Q-54 44-50 6','M29 62Q54 44 50 6'],wave:['M-29 62Q-44 84-46 112','M29 62Q56 52 60 18'],hips:['M-29 62Q-58 84-32 104','M29 62Q58 84 32 104'],front:['M-29 62Q-46 90-14 92','M29 62Q46 90 14 92'],
 run:['M-29 62Q-58 78-40 104','M29 62Q54 84 66 54'],wide:['M-29 62Q-52 58-72 40','M29 62Q52 58 72 40'],give:['M-29 62Q-40 92 0 96','M29 62Q46 84 70 82'],hair:['M-29 62Q-64 36-36-22','M29 62Q64 36 36-22'],point:['M-29 62Q-44 84-46 112','M29 62Q50 64 76 56'],ear:['M-29 62Q-44 84-46 112','M29 62Q62 50 46 12'],hug:['M-29 62Q-50 84 2 78','M29 62Q50 92-4 96']};
// Each leg: the line, and how far the foot is turned
const LEGS={stand:[['M-15 122V182',0,-1],['M15 122V182',0,1]],walk:[['M-12 122L-30 180',16,1],['M12 122L32 180',-8,1]],run:[['M-12 120Q-16 150-56 152',70,1],['M12 120Q46 132 32 180',-6,1]],kick:[['M-12 122V182',0,1],['M12 120Q34 140 66 138',-42,1]],jump:[['M-13 120Q-46 130-34 166',20,-1],['M13 120Q46 130 34 166',-20,1]],sit:[['M-14 118Q-34 128-22 166',6,-1],['M14 118Q34 128 22 166',-6,1]],kneel:[['M-14 118Q-40 150-10 172',60,1],['M14 118Q44 132 34 182',0,1]]};
function full(p,{wear='clothes',arms='down',legs='stand',face='smile',eyes='open',trousers='#4a5d8f',shirt=p.shirt,top='',hold='',skirt,hz=1,hat='',over=''}={}){
  const wet=wear!=='clothes',sk=p.skin,a=ARMS[arms]||arms,lg=LEGS[legs]||legs,girl=p.his==='her',sd=tone(shirt,.82),B='M-30 56Q-30 46-18 46H18Q30 46 30 56L31 116Q31 126 20 126H-20Q-31 126-31 116Z';
  const end=d=>d.match(/(-?[\d.]+)[ ]?(-?[\d.]+)$/).slice(1).map(Number),last=d=>{const v=d.match(/V(-?[\d.]+)$/);return v?[+d.match(/M(-?[\d.]+)/)[1],+v[1]]:end(d)};
  const leg=([d,r,f],i)=>{const [x,y]=last(d);return L(d,wet?(i?p.dark:sk):(i?tone(trousers,.82):trousers),22)+T(x,y,1,`<g transform="scale(${f} 1)">`+(wet?P('M-11-6H11V4L15 9Q15 15 9 15H-9Q-12 15-11 9Z',i?p.dark:sk):P('M-13 2Q-12-7 0-7T17 6V14H-13Z','#ff5d6c')+P('M4-6.500Q14-4 17 6V14H6Z','#dc3f52')+R(-14,10,32,6,3,'#fff')+R(-14,13,32,3,1.500,'#cdd6e8'))+'</g>',r)};
  const torso=wet?two(B,sk,p.dark,-6,-3)+(wear==='shower'?'':girl?two('M-21 46H-13Q-10 60 0 62 10 60 13 46H21L31 84V118Q31 130 16 131L0 127-16 131Q-31 130-31 118V84Z',shirt,sd,-6,-3):two('M-31.500 98H31.500L34 138Q34 142 28 142H6L0 122-6 142H-28Q-34 142-34 138Z',shirt,sd,-5,-3)):two(B,shirt,sd,-6,-3)+(skirt?two('M-28 100H28L44 146Q0 158-44 146Z',skirt,tone(skirt,.82),-5,-3):'');
  const arm=(d,i)=>{const e=end(d),c=wet?(i?p.dark:sk):(i?sd:shirt);return(Math.abs(e[0])<30&&e[1]>60?L(d,tone(c,.74),16,'transform="translate(0 4)"')+E(e[0],e[1]+3.5,10,10,tone(p.dark,.86)):'')+L(d,c,16)+E(e[0],e[1],10,10,i?p.dark:sk)};
  return lg.map(leg).join('')+R(-9,34,18,18,6,p.dark)+torso+top+arm(a[0],0)+(hold?hold+arm(a[1],1):arm(a[1],1))+T(0,40-40*hz,hz,head(p,0,0,1,face,eyes)+hat)+over;
}
return{LIST,head,limb,body,full,INK,FACE};
})();
