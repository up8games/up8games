// Room: a bedroom at night with eight lights that can be switched off one by one.
//   Room.load()                         -> promise, done when all pictures are there
//   const r=Room.mount(element,{on:[]}) -> puts the room in the element (16:9, always completely visible)
//                                          extra: {moon:1.5} makes the moonlight stronger, for a weak beamer (1 = normal)
//   r.set(id,on)  r.isOn(id)  r.onList()  r.hit(clientX,clientY)  r.box(id)  r.rect()  r.destroy()
// Lights: tv lamp ipad music window phone game light.   Other things hit() can name: teddy book plant slippers picture pillow.
//
// How it works: every light was rendered on its own, so each picture holds only what that one light adds to the room.
// Light adds up. The room is the sum of the pictures of what is on, plus moonlight, and then goes through a film curve.
// The pictures store light on a logarithmic scale (value = log2(1+light/m)/r), so the dark parts stay smooth.
const Room=(()=>{
  'use strict';
  const D={"w":1600,"h":900,
"crop":[672,0,640,560],"lights":["tv","lamp","ipad","music","window","phone","game","light"],"k":{"moon":[0.005493,6.5545],"tv":[0.01099,4.6966],"lamp":[0.01099,9.3548],"ipad":[0.01099,7.273],"music":[0.01099,8.2032],"window":[0.01099,9.0845],"phone":[0.01099,8.025],"game":[0.01099,6.3562],"light":[0.01099,9.1821],"on":[0.03,6.0238]},
"rect":{"tv":[0.09062,0.38556,0.28687,0.64333],"lamp":[0.77125,0.57333,0.9175,0.94333],"ipad":[0.5875,0.56556,0.67563,0.69444],"music":[0.73938,0.21778,0.82937,0.32],"window":[0.50875,0.08889,0.67812,0.44444],"phone":[0.67437,0.72111,0.72937,0.91667],"game":[0.29,0.81,0.38688,0.90111],"light":[0.30625,0.04,0.405,0.21444]},
"shape":{"tv":[[[0.2841,0.3926],[0.2841,0.5676],[0.2836,0.5692],[0.2681,0.5932],[0.2674,0.5938],[0.1294,0.6382],[0.1287,0.6383],[0.0954,0.6249],[0.0938,0.6233],[0.0934,0.6218],[0.0934,0.405],[0.0947,0.4028],[0.2815,0.3908],[0.2831,0.391]]],"lamp":[[[0.8133,0.9084],[0.7752,0.7499],[0.7742,0.7387],[0.7951,0.5906],[0.817,0.5792],[0.8497,0.5815],[0.8794,0.592],[0.8908,0.6055],[0.9144,0.7739],[0.9135,0.7835],[0.8714,0.9276],[0.864,0.9364],[0.8503,0.9385],[0.8343,0.933]]],"ipad":[[[0.6727,0.5831],[0.6722,0.6836],[0.6718,0.6864],[0.6706,0.6884],[0.669,0.6889],[0.5929,0.6783],[0.5908,0.6762],[0.5901,0.6721],[0.5934,0.5752],[0.5941,0.5721],[0.5964,0.5704],[0.6697,0.5773],[0.6712,0.5782],[0.6726,0.5815]]],"music":[[[0.7424,0.2973],[0.7424,0.2593],[0.7533,0.2314],[0.7588,0.2268],[0.7765,0.2238],[0.8094,0.2232],[0.8153,0.2271],[0.8241,0.2447],[0.8264,0.2562],[0.8264,0.2957],[0.8229,0.3082],[0.814,0.3143],[0.7555,0.3152],[0.7473,0.311]]],"window":[[[0.6753,0.4395],[0.5113,0.4269],[0.5113,0.1252],[0.6753,0.0936]],[[0.4567,0.081],[0.494,0.0697],[0.7245,0.0136],[0.733,0.0179],[0.7438,0.1125],[0.7465,0.1755],[0.75,0.5042],[0.7385,0.5062],[0.679,0.5016],[0.4634,0.4743],[0.4448,0.4706],[0.443,0.4506],[0.4458,0.2278],[0.4471,0.1786]]],"phone":[[[0.6773,0.7723],[0.6775,0.7358],[0.6791,0.7284],[0.6832,0.7256],[0.717,0.7286],[0.7207,0.7312],[0.7232,0.7402],[0.7264,0.901],[0.7235,0.9107],[0.7205,0.9119],[0.6852,0.9074],[0.6803,0.9021],[0.6789,0.8945],[0.6776,0.8032]]],"game":[[[0.3004,0.8199],[0.3804,0.8149],[0.3836,0.8274],[0.3842,0.8343],[0.3837,0.8717],[0.3825,0.8804],[0.3794,0.8874],[0.3751,0.8909],[0.3702,0.8916],[0.3062,0.8961],[0.2999,0.8958],[0.2957,0.8913],[0.2932,0.8773],[0.2952,0.8393]]],"light":[[[0.3094,0.1211],[0.3142,0.0932],[0.3249,0.0706],[0.3563,0.0447],[0.3874,0.0753],[0.3977,0.099],[0.4024,0.1268],[0.401,0.1543],[0.3938,0.1796],[0.3822,0.1979],[0.3668,0.2085],[0.346,0.2077],[0.3237,0.1866],[0.3108,0.1494]]],"teddy":[[[0.7398,0.5035],[0.7436,0.4989],[0.773,0.5021],[0.7799,0.5082],[0.7826,0.5228],[0.7869,0.606],[0.7859,0.6217],[0.7787,0.6487],[0.7718,0.6541],[0.7339,0.6445],[0.7281,0.6417],[0.7231,0.6357],[0.7204,0.6273],[0.7196,0.6071]]],"book":[[[0.8604,0.3136],[0.8531,0.2383],[0.8541,0.2332],[0.8552,0.2327],[0.8823,0.2228],[0.8877,0.2223],[0.89,0.2223],[0.9032,0.2254],[0.9033,0.2356],[0.9033,0.3035],[0.9033,0.3122],[0.8997,0.3136],[0.8687,0.314],[0.8607,0.3139]],[[0.651,0.8884],[0.6614,0.8675],[0.6616,0.8673],[0.7452,0.8861],[0.7456,0.8866],[0.7589,0.9489],[0.7596,0.9625],[0.7591,0.969],[0.7585,0.9695],[0.7452,0.9697],[0.7008,0.9699],[0.6623,0.9698],[0.6618,0.9692],[0.6509,0.9067]],[[0.17,0.7314],[0.17,0.6907],[0.1701,0.6904],[0.1823,0.684],[0.1909,0.6815],[0.2066,0.6908],[0.2067,0.6912],[0.2067,0.7308],[0.2063,0.7316],[0.202,0.7351],[0.1938,0.7401],[0.1877,0.7429],[0.1859,0.7432],[0.1701,0.7316]]],"plant":[[[0.4652,0.5947],[0.3836,0.6522],[0.3828,0.652],[0.3051,0.5719],[0.305,0.5712],[0.3298,0.3344],[0.33,0.3331],[0.341,0.334],[0.4277,0.355],[0.4314,0.3564],[0.4354,0.3596],[0.4506,0.3933],[0.4681,0.489],[0.4654,0.5942]],[[0.36,0.6281],[0.3649,0.6141],[0.4,0.6222],[0.4096,0.6271],[0.4138,0.6375],[0.4129,0.6873],[0.4084,0.7115],[0.4034,0.7177],[0.3942,0.7229],[0.3826,0.7246],[0.3727,0.7225],[0.3638,0.7143],[0.362,0.7081],[0.359,0.6801]]],"slippers":[[[0.2616,0.8878],[0.2158,0.8876],[0.209,0.882],[0.2031,0.8572],[0.203,0.8487],[0.206,0.8355],[0.2089,0.83],[0.2158,0.8254],[0.2709,0.8231],[0.2778,0.8281],[0.28,0.8346],[0.2801,0.8506],[0.2717,0.8783],[0.2653,0.8867]]],"picture":[[[0.1237,0.298],[0.1237,0.1381],[0.1239,0.1374],[0.1242,0.1372],[0.1259,0.1364],[0.1261,0.1364],[0.2281,0.164],[0.2286,0.1648],[0.2286,0.3037],[0.2284,0.3043],[0.2281,0.3045],[0.2262,0.3047],[0.1243,0.299],[0.1238,0.2987]]],"pillow":[[[0.898,0.467],[0.9092,0.4803],[0.9152,0.4995],[0.9176,0.524],[0.9151,0.5696],[0.908,0.6084],[0.9022,0.626],[0.8883,0.6513],[0.8762,0.6592],[0.8647,0.6273],[0.859,0.5843],[0.8589,0.5697],[0.8666,0.5235],[0.8792,0.4891]]]},
"look":[1.25,1.12,1.18],"curtain":[0.5965,0.1535],
"box":{"tv":[0.1887,0.5146,0.1906,0.2475],"lamp":[0.8443,0.7588,0.1401,0.3593],"ipad":[0.6314,0.6296,0.0826,0.1186],"music":[0.7844,0.2692,0.084,0.0921],"window":[0.5933,0.2665,0.164,0.3459],"phone":[0.7018,0.8188,0.0491,0.1864],"game":[0.3387,0.8555,0.091,0.0811],"light":[0.3559,0.1266,0.093,0.1638],"teddy":[0.7532,0.5765,0.0673,0.1551],"book":[0.8782,0.2682,0.0502,0.0917],"plant":[0.3866,0.4927,0.1631,0.3191],"slippers":[0.2416,0.8555,0.0771,0.0648],"picture":[0.1761,0.2205,0.1049,0.1682],"pillow":[0.8883,0.5631,0.0587,0.1921]}};
  const LIGHTS=D.lights,OPEN=['moon',...LIGHTS],SHUT=OPEN.filter(n=>n!=='window'),W=D.w,H=D.h,FADE=350;
  const pic={};let loading=null,path='room/';

  function load(){
    return loading||(loading=Promise.all([...OPEN,'on','shut1','shut2'].map(n=>new Promise((ok,no)=>{
      const im=new Image();im.onload=()=>{pic[n]=im;(im.decode?im.decode().catch(()=>{}):Promise.resolve()).then(ok)};im.onerror=()=>no(new Error('Room: picture missing: '+im.src));im.src=path+n+'.webp';
    }))).then(()=>api,e=>{loading=null;throw e}));
  }

  // ---------------------------------------------------------------- drawing with WebGL
  const f=x=>{const s=String(+(+x).toFixed(7));return /[.e]/.test(s)?s:s+'.0'},v=a=>'vec'+a.length+'('+a.map(f).join(',')+')';
  function shader(){
    const c=D.crop,R=n=>D.rect[n],shutAt=n=>{const i=SHUT.indexOf(n);return[i>>2,(i&1),(i>>1)&1]};
    const inside=n=>`step(${f(R(n)[0])},p.x)*step(p.x,${f(R(n)[2])})*step(${f(R(n)[1])},p.y)*step(p.y,${f(R(n)[3])})`;
    return `precision highp float;
varying vec2 p;uniform vec2 px;uniform float a[${OPEN.length}];uniform sampler2D ${OPEN.map((n,i)=>'t'+i).join(',')},on,shut0,shut1;
vec3 de(vec3 v,vec2 k){return (exp2(v*k.y)-1.)*k.x;}
// Moonlight on a plain wall: packing leaves steps of one shade. Where eight points around are almost the same, take their average.
vec3 calm(sampler2D s,vec2 c,vec2 u,vec2 lo,vec2 hi,vec2 h){
  vec3 v=texture2D(s,c,-.6).rgb,a=vec3(0.),d=vec3(0.);float w=h.x*6.2832,r=7.+19.*h.y;
  for(int i=0;i<8;i++){float k=w+float(i)*1.5708+(i<4?0.:.7854),q=i<4?r:r*.45;vec3 z=texture2D(s,clamp(c+vec2(cos(k),sin(k))*q*u,lo,hi),-12.).rgb;a+=z;d=max(d,abs(z-v));}
  return mix(a*.125,v,smoothstep(.0094,.0157,max(d.x,max(d.y,d.z))));
}
void main(){
  vec2 q=(p-${v([c[0]/W,c[1]/H])})/${v([c[2]/W,c[3]/H])};
  float closed=1.-a[${OPEN.indexOf('window')}];
  // the curtains close from both sides to the middle; the edge of the patch is soft
  vec2 e=vec2(min(q.x,1.-q.x)*${f(c[2]/18)},(1.-q.y)*${f(c[3]/18)});e=clamp(e,0.,1.);e=e*e*(3.-2.*e);
  float side=min(1.,abs(p.x-${f(D.curtain[0])})*${f(1/D.curtain[1])}),m=closed<=0.?0.:e.x*e.y*step(0.,q.y)*smoothstep(-.16,0.,side-(1.-closed)*1.16);
  vec2 z=clamp(q,${v([1.5/c[2],0])},${v([1-1.5/c[2],1-1.5/c[3]])})*.5;
  vec2 g=floor(gl_FragCoord.xy),h=vec2(fract(52.9829189*fract(dot(g,vec2(.06711056,.00583715)))),fract(52.9829189*fract(dot(g+37.,vec2(.00583715,.06711056)))));
  vec3 x=a[0]*mix(de(calm(t0,p,${v([1/W,1/H])},vec2(0.),vec2(1.),h),${v(D.k.moon)}),m>0.?de(calm(shut0,z,${v([.5/c[2],.5/c[3]])},vec2(0.),${v([.5-1/c[2],.5-1/c[3]])},h),${v(D.k.moon)}):vec3(0.),m);
${LIGHTS.map(n=>{const i=OPEN.indexOf(n),k=v(D.k[n]),s=n==='window'?null:shutAt(n);return `  if(a[${i}]>0.)x+=a[${i}]*${s?`mix(de(texture2D(t${i},p,-.6).rgb,${k}),de(texture2D(shut${s[0]},z+${v([s[1]/2,s[2]/2])},-.6).rgb,${k}),m)`:`de(texture2D(t${i},p,-.6).rgb,${k})*(1.-m)`};`}).join('\n')}
  float lit=${LIGHTS.map(n=>`a[${OPEN.indexOf(n)}]*${inside(n)}${n==='window'?'*(1.-m)':''}`).join('\n   +')};
  x+=lit*de(texture2D(on,p,-.6).rgb,${v(D.k.on)});
  // film curve
  x=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104)*(max(x,0.)*${f(D.look[0])});
  x=clamp((log2(max(x,1e-10))+12.47393)/16.5,0.,1.);
  vec3 x2=x*x,x4=x2*x2;x=max(15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232,0.);
  x=pow(x,vec3(${f(D.look[1])}));x=mix(vec3(dot(x,vec3(.2126,.7152,.0722))),x,${f(D.look[2])});
  x=mat3(1.1968790,-.0528968,-.0529716,-.0980209,1.1519031,-.0980434,-.0990297,-.0989612,1.1510737)*x;
  // a trace of fixed grain, so soft dark surfaces show no steps
  gl_FragColor=vec4(x+(h.x+h.y-1.)/255.,1.);
}`;
  }
  function drawGL(cv){
    const o={alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'low-power'},gl=cv.getContext('webgl2',o)||cv.getContext('webgl',o);if(!gl)return null;
    const two=typeof WebGL2RenderingContext!=='undefined'&&gl instanceof WebGL2RenderingContext,names=[...OPEN,'on','shut1','shut2'];
    let at=null,tex=[],ok=false;
    function setup(){
      ok=false;if(gl.isContextLost())return false;
      if(gl.getParameter(gl.MAX_TEXTURE_IMAGE_UNITS)<names.length||gl.getParameter(gl.MAX_TEXTURE_SIZE)<W)return false;
      const pr=gl.createProgram();
      for(const[t,s]of[[gl.VERTEX_SHADER,'attribute vec2 c;varying vec2 p;void main(){p=vec2(c.x*.5+.5,.5-c.y*.5);gl_Position=vec4(c,0.,1.);}'],[gl.FRAGMENT_SHADER,shader()]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS)&&!gl.isContextLost())throw new Error('Room: '+gl.getShaderInfoLog(h));gl.attachShader(pr,h)}
      gl.bindAttribLocation(pr,0,'c');gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return false;gl.useProgram(pr);
      gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
      gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
      names.forEach((n,i)=>{
        gl.activeTexture(gl.TEXTURE0+i);const t=tex[i]=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,pic[n]);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
        if(two)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,two?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);
        gl.uniform1i(gl.getUniformLocation(pr,i<OPEN.length?'t'+i:['on','shut0','shut1'][i-OPEN.length]),i);
      });
      at=gl.getUniformLocation(pr,'a');ok=true;return true;
    }
    if(!setup())return null;
    return{draw(a){if(!ok)return;gl.viewport(0,0,cv.width,cv.height);gl.uniform1fv(at,a);gl.drawArrays(gl.TRIANGLES,0,3)},restore:setup,
      free(){tex.forEach(t=>gl.deleteTexture(t));const x=gl.getExtension('WEBGL_lose_context');ok=false;if(x)x.loseContext()}};
  }

  // ---------------------------------------------------------------- the same sum without WebGL (slower, so once per change, then a cross-fade)
  function drawSoft(cv,moon){
    const w=960,h=540,c=D.crop,cx=Math.round(c[0]*w/W),cy=0,cw=Math.round(c[2]*w/W),ch=Math.round(c[3]*h/H),g=cv.getContext('2d'),t=document.createElement('canvas');t.width=w;t.height=h;
    const tg=t.getContext('2d',{willReadFrequently:true}),raw={},tab={};
    const read=(im,x,y,sw,sh,w,h)=>{tg.drawImage(im,x,y,sw,sh,0,0,w,h);return tg.getImageData(0,0,w,h).data};
    try{read(pic.on,0,0,8,8,8,8)}catch(e){return drawPlain(cv)} // opened from disk: the browser does not let a page read its pictures
    const open=n=>raw[n]||(raw[n]=read(pic[n],0,0,W,H,w,h)),shut=n=>{const i=SHUT.indexOf(n);return raw['-'+n]||(raw['-'+n]=read(pic['shut'+((i>>2)+1)],(i&1)*c[2],((i>>1)&1)*c[3],c[2],c[3],cw,ch))};
    const dec=n=>tab[n]||(tab[n]=Float32Array.from({length:256},(_,i)=>(2**(i/255*D.k[n][1])-1)*D.k[n][0]*(n==='moon'?moon:1)));
    const sum=new Float32Array(w*h*3),N=4096,cur=new Float32Array(N+1);for(let i=0;i<=N;i++){const x=i/N,x2=x*x,x4=x2*x2;cur[i]=Math.max(0,15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232)**D.look[1]}
    const ease=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)};
    function mix(a){
      const on=OPEN.filter((n,i)=>a[i]>0),closed=!on.includes('window');sum.fill(0);
      for(const n of on){const s=open(n),d=dec(n);for(let i=0,j=0;j<sum.length;i+=4,j+=3){sum[j]+=d[s[i]];sum[j+1]+=d[s[i+1]];sum[j+2]+=d[s[i+2]]}}
      const s=open('on'),d=dec('on');for(const n of on)if(n!=='moon'){const r=D.rect[n];for(let y=Math.ceil(r[1]*h);y<r[3]*h;y++)for(let x=Math.ceil(r[0]*w);x<r[2]*w;x++){const i=(y*w+x)*4,j=(y*w+x)*3;sum[j]+=d[s[i]];sum[j+1]+=d[s[i+1]];sum[j+2]+=d[s[i+2]]}}
      if(closed){const e=18*w/W,q=on.map(n=>[shut(n),dec(n)]);for(let y=0;y<ch;y++)for(let x=0;x<cw;x++){const m=ease(Math.min(x+.5,cw-x-.5)/e)*ease((ch-y-.5)/e),i=(y*cw+x)*4,j=((y+cy)*w+x+cx)*3;for(let k=0;k<3;k++){let z=0;for(const[s,d]of q)z+=d[s[i+k]];sum[j+k]=sum[j+k]*(1-m)+z*m}}}
      const o=tg.createImageData(w,h),u=o.data,E=D.look[0],S=D.look[2],lg=x=>cur[Math.min(N,Math.max(0,(Math.log2(x+1e-10)+12.47393)/16.5*N+.5))|0];
      for(let i=0,j=0;j<sum.length;i+=4,j+=3){
        const r=sum[j]*E,g=sum[j+1]*E,b=sum[j+2]*E;let R=lg(.8424791*r+.0784336*g+.0792237*b),G=lg(.0423282*r+.8784686*g+.0791661*b),B=lg(.0423757*r+.0784336*g+.8791430*b);
        const l=(.2126*R+.7152*G+.0722*B)*(1-S);R=R*S+l;G=G*S+l;B=B*S+l;const n=((i>>2)*.6180339887)%1-.5;
        u[i]=(1.1968790*R-.0980209*G-.0990297*B)*255+n;u[i+1]=(-.0528968*R+1.1519031*G-.0989612*B)*255+n;u[i+2]=(-.0529716*R-.0980434*G+1.1510737*B)*255+n;u[i+3]=255}
      return o;
    }
    return fader(cv,(c,a)=>c.getContext('2d').putImageData(mix(a),0,0),w,h);
  }
  // Opened straight from disk: only drawing is allowed, no sums. Good enough to play with.
  function drawPlain(cv){
    const c=D.crop,t=document.createElement('canvas');t.width=W;t.height=H;const g=t.getContext('2d');
    const top=n=>Math.min(1,.56+.12*Math.log2(1+D.k[n][0]*(2**D.k[n][1]-1)*4));
    const put=(o,im,s,d,k)=>{g.globalCompositeOperation='copy';g.globalAlpha=1;g.drawImage(im,...s,...d);g.globalCompositeOperation='multiply';g.drawImage(im,...s,...d);o.globalCompositeOperation='screen';o.globalAlpha=k;o.drawImage(t,...d,...d)};
    return fader(cv,(cv2,a)=>{
      const o=cv2.getContext('2d'),on=OPEN.filter((n,i)=>a[i]>0),all=[0,0,W,H];o.globalCompositeOperation='source-over';o.globalAlpha=1;o.fillStyle='#000';o.fillRect(0,0,W,H);
      for(const n of on)put(o,pic[n],all,all,top(n));
      if(!on.includes('window')){o.globalCompositeOperation='source-over';o.globalAlpha=1;o.fillRect(...c);for(const n of on){const i=SHUT.indexOf(n);put(o,pic['shut'+((i>>2)+1)],[(i&1)*c[2],((i>>1)&1)*c[3],c[2],c[3]],c,top(n))}}
      o.globalCompositeOperation='screen';o.globalAlpha=1;for(const n of on)if(n!=='moon'){const r=D.rect[n],q=[Math.round(r[0]*W),Math.round(r[1]*H)];q.push(Math.round(r[2]*W)-q[0],Math.round(r[3]*H)-q[1]);o.drawImage(pic.on,...q,...q)}
    },W,H);
  }
  // draws whole pictures with paint(canvas,levels) and lets the new one fade in over the old one
  function fader(cv,paint,w,h){
    const g=cv.getContext('2d'),mk=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},was=mk(),now=mk(),s=was.getContext('2d');let key='',first=true;
    return{soft:true,draw(a,goal,t){
      const k=goal.join();if(k!==key){if(!first&&cv.width&&cv.height){s.globalCompositeOperation='copy';s.drawImage(cv,0,0,w,h)}paint(now,goal);if(first){s.drawImage(now,0,0);first=false}key=k}
      g.globalAlpha=1;g.drawImage(was,0,0,cv.width,cv.height);g.globalAlpha=t;g.drawImage(now,0,0,cv.width,cv.height);g.globalAlpha=1;
    },restore:()=>true,free(){}};
  }

  // ---------------------------------------------------------------- finding the thing under a finger
  const area=P=>Math.abs(P.reduce((s,a,i)=>{const b=P[(i+1)%P.length];return s+a[0]*b[1]-b[0]*a[1]},0))/2;
  const SHAPES=Object.entries(D.shape).flatMap(([id,l])=>l.map(p=>{const P=p.map(q=>[q[0]*16,q[1]*9]);return{id,P,light:LIGHTS.includes(id),area:area(P)}}));
  function far(P,x,y){ // distance from a point to an outline, 0 inside
    let d=1e9,c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[e,g]=P[j];if((b>y)!==(g>y)&&x<(e-a)*(y-b)/(g-b)+a)c=!c;const u=e-a,w=g-b,t=Math.min(1,Math.max(0,((x-a)*u+(y-b)*w)/(u*u+w*w||1)));d=Math.min(d,Math.hypot(x-a-t*u,y-b-t*w))}return c?0:d;
  }
  function find(fx,fy,one){ // one: size of a css pixel in units of 1/16 picture width
    const x=fx*16,y=fy*9,reach=Math.min(.75,Math.max(.36,26*one)),plus=Math.min(.16,8*one);if(x<-reach||y<-reach||x>16+reach||y>9+reach)return null;
    let best=null;for(const s of SHAPES){const d=Math.max(0,far(s.P,x,y)-(s.light?plus:0));if(d>reach*(s.light?1:.6))continue;if(!best||d<best.d-1e-6||(d<best.d+1e-6&&(s.light>best.s.light||(s.light===best.s.light&&s.area<best.s.area))))best={d,s}}
    return best?best.s.id:null;
  }
  const box=id=>{const b=D.box[id];return b?{x:b[0],y:b[1],w:b[2],h:b[3]}:null};

  // ---------------------------------------------------------------- one room on the page
  function mount(el,opt={}){
    const goal=OPEN.map(n=>n==='moon'?Math.min(4,Math.max(.1,+opt.moon||1)):(opt.on||[]).includes(n)?1:0),from=goal.slice(),now=goal.slice(),t0=goal.map(()=>-1e9);
    let cv,dr=null,raf=0,dead=false,ro=null,change=-1e9;
    function make(){
      const c=document.createElement('canvas');c.width=W;c.height=H;c.setAttribute('aria-hidden','true');c.style.cssText='display:block;width:100%;height:100%;object-fit:contain;touch-action:manipulation;user-select:none;-webkit-user-select:none';
      if(cv)cv.replaceWith(c);else el.appendChild(c);return cv=c;
    }
    function start(){
      if(dead)return;
      if(opt.draw!=='soft'&&opt.draw!=='plain')try{dr=drawGL(cv)}catch(e){console.warn(e&&e.message);dr=null}
      if(!dr){make();dr=opt.draw==='plain'?drawPlain(cv):drawSoft(cv,goal[0])}
      cv.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(raf);raf=0});
      cv.addEventListener('webglcontextrestored',()=>{if(!dead&&dr.restore())frame()});
      size();if(typeof ResizeObserver!=='undefined'){ro=new ResizeObserver(size);ro.observe(cv)}else addEventListener('resize',size);
    }
    function size(){ // as sharp as the screen, never more than the picture itself has
      if(dead||!dr)return;const r=cv.getBoundingClientRect(),w=Math.min(r.width,r.height*16/9||r.width)*(window.devicePixelRatio||1);if(!w)return;
      const s=Math.max(20,Math.min(W/16,Math.round(w/16)));if(cv.width!==s*16){cv.width=s*16;cv.height=s*9}paint(performance.now());
    }
    function paint(t){
      let busy=false;for(let i=0;i<goal.length;i++){const u=Math.min(1,Math.max(0,(t-t0[i])/FADE)),k=u*u*(3-2*u);now[i]=from[i]+(goal[i]-from[i])*k;if(u<1)busy=true}
      const u=Math.min(1,Math.max(0,(t-change)/FADE));dr.draw(now,goal,u*u*(3-2*u));return busy;
    }
    function frame(t){raf=0;if(dead||!dr)return;if(paint(t===undefined?performance.now():t))raf=requestAnimationFrame(frame)}
    const num=id=>{const i=OPEN.indexOf(id);return i>0?i:-1};
    make();load().then(start,e=>console.warn(e.message));
    const rect=()=>{const r=cv.getBoundingClientRect(),w=Math.min(r.width,r.height*16/9),h=w*9/16;return{left:r.left+(r.width-w)/2,top:r.top+(r.height-h)/2,width:w,height:h}};
    return{
      get canvas(){return cv},
      set(id,on){const i=num(id);if(i<0)return;on=on?1:0;if(goal[i]===on)return;const t=performance.now();from[i]=now[i];goal[i]=on;t0[i]=dr?t:-1e9;change=dr?t:-1e9;if(!dr){now[i]=on;return}if(!raf)raf=requestAnimationFrame(frame)},
      isOn:id=>num(id)>0&&goal[num(id)]===1,
      onList:()=>LIGHTS.filter(n=>goal[num(n)]===1),
      rect,
      hit(x,y){const r=rect();return r.width?find((x-r.left)/r.width,(y-r.top)/r.height,16/r.width):null},
      box,
      destroy(){if(dead)return;dead=true;cancelAnimationFrame(raf);if(ro)ro.disconnect();else removeEventListener('resize',size);if(dr)dr.free();cv.remove()}
    };
  }
  const api={load,mount,box,lights:LIGHTS.slice(),things:Object.keys(D.shape),get path(){return path},set path(p){path=p}};
  return api;
})();
