// The people in the HPE games. Everyone can be any age; nobody is a real person
const People=(()=>{
const INK='#2b1a5a';
const LIST=[
 {n:'Sam',his:'his',skin:'#c98b5e',dark:'#b97b50',hair:'#3b241a',shirt:'#14a39a',style:'short'},
 {n:'Mia',his:'her',skin:'#f0c09a',dark:'#dca680',hair:'#a5552b',shirt:'#e6568c',style:'bob'},
 {n:'Zara',his:'her',skin:'#8a5636',dark:'#774829',hair:'#24150f',shirt:'#ff8a3d',style:'curly'},
 {n:'Leo',his:'his',skin:'#f3c9a5',dark:'#dfb08a',hair:'#d99a2b',shirt:'#2a7de1',style:'spiky',glasses:1},
 {n:'Aisha',his:'her',skin:'#d8a273',dark:'#c48d5f',hair:'#7442e8',shirt:'#5b6fd8',style:'scarf'},
 {n:'Kai',his:'his',skin:'#dba878',dark:'#c79263',hair:'#1f1a1a',shirt:'#4f9e3f',style:'short'}];
const BACK={bob:c=>`<path d="M-42 28C-52-30-30-50 0-50S52-30 42 28Z" fill="${c}"/>`,scarf:c=>`<path d="M-44 10C-46-36-24-52 0-52S46-36 44 10C44 40 30 58 0 58S-44 40-44 10Z" fill="${c}"/>`};
const HAIR={short:c=>`<path d="M-37 2C-44-34-20-50 2-48 28-50 42-30 37 2 32-8 30-16 22-20 8-12-14-12-26-18-32-14-34-8-37 2Z" fill="${c}"/>`,
 bob:c=>`<path d="M-36-4C-38-36-20-48 0-48S38-36 36-4C26-10 16-18 6-26-4-16-20-8-36-4Z" fill="${c}"/>`,
 curly:c=>[[-35,-6],[-32,-22],[-19,-36],[0,-42],[19,-36],[32,-22],[35,-6],[-8,-28],[10,-28]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="12.500" fill="${c}"/>`).join(''),
 spiky:c=>`<path d="M-37 0C-42-20-36-30-40-42L-23-37-15-53-4-41 9-55 15-41 31-47 31-32C41-22 39-10 37 0 32-10 28-18 20-22 4-14-14-14-26-18-32-14-34-8-37 0Z" fill="${c}"/>`,
 scarf:c=>`<path d="M-38 12C-44-40-20-50 0-50S44-40 38 12C36-18 22-27 0-27S-36-18-38 12Z" fill="${c}"/>`};
const head=(p,x,y,s=1,face='smile')=>`<g transform="translate(${x} ${y}) scale(${s})">${BACK[p.style]?.(p.hair)||''}<circle cx="-34" cy="4" r="8" fill="${p.skin}"/><circle cx="34" cy="4" r="8" fill="${p.skin}"/><path d="M-34-4C-34-30-18-40 0-40S34-30 34-4V8C34 28 18 38 0 38S-34 28-34 8Z" fill="${p.skin}"/>${HAIR[p.style](p.hair)}<ellipse cx="-13" cy="2" rx="4.500" ry="6" fill="${INK}"/><ellipse cx="13" cy="2" rx="4.500" ry="6" fill="${INK}"/><circle cx="-11.500" r="1.700" fill="#fff"/><circle cx="14.500" r="1.700" fill="#fff"/>${p.glasses?`<g fill="none" stroke="${INK}" stroke-width="2.500"><circle cx="-13" cy="2" r="10.500"/><circle cx="13" cy="2" r="10.500"/></g>`:''}${
 face==='brush'?`<rect x="-15" y="13" width="30" height="15" rx="7" fill="#fff" stroke="${INK}" stroke-width="2.500"/><path d="M-15 20.500H15" stroke="${INK}" stroke-width="1.500"/>`:face==='flat'?`<path d="M-9 20Q0 17 9 20" stroke="${INK}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`:`<path d="M-12 15Q0 29 12 15Z" fill="#fff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`}</g>`;
const limb=(d,c,w=16)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const body=(x,y,c)=>`<path d="M${x-36} 204V${y+26}Q${x-36} ${y} ${x-10} ${y}H${x+10}Q${x+36} ${y} ${x+36} ${y+26}V204Z" fill="${c}"/>`;
return{LIST,head,limb,body,INK};
})();
