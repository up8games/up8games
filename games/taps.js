// Clumsy fingers count too. A browser only calls it a tap when a finger hardly slides and goes up again quickly. In these games a finger that slides a little,
// or that stays down long, works as well, as long as it comes up on the same thing or right next to it. Every page has this file as its first script
(()=>{
  let p=null,sent=false,finger=false;
  const near=(q,x,y)=>{
    if(!q.b&&Math.hypot(x-q.x,y-q.y)>40)return false; // no button, for example the grass: only a small slip
    const r=(q.b||q.el).getBoundingClientRect();return x>r.left-16&&x<r.right+16&&y>r.top-16&&y<r.bottom+16};
  addEventListener('pointerdown',e=>{finger=e.pointerType!=='mouse';sent=false},true);
  // What reacts as soon as the finger comes down (the game stops the browser there) needs no help
  addEventListener('pointerdown',e=>{p=null;if(!finger||!e.isPrimary||e.defaultPrevented)return;p={id:e.pointerId,el:e.target,b:e.target.closest?.('button'),x:e.clientX,y:e.clientY}});
  addEventListener('pointercancel',e=>{if(p?.id===e.pointerId)p=null});
  // The browser's own tap comes right after the finger goes up. Does it not come, then this one does
  addEventListener('pointerup',e=>{
    const q=p;if(q?.id!==e.pointerId)return;if(!near(q,e.clientX,e.clientY)){p=null;return}
    setTimeout(()=>{if(p!==q)return;p=null;if(!q.el.isConnected||q.b?.disabled)return;sent=true;
      q.el.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,view:window,detail:1,clientX:e.clientX,clientY:e.clientY}))},90)});
  addEventListener('click',e=>{if(!e.isTrusted||!e.detail)return;p=null;if(sent){sent=false;e.stopImmediatePropagation();e.preventDefault()}},true);
  // A long press is a tap, not a menu. Many whiteboards turn a long press into the right mouse button, and the first thing in that menu is "Back": out of the game.
  // So the right button is a tap as well
  addEventListener('contextmenu',e=>{e.preventDefault();if(!finger&&e.button===2)e.target.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,view:window,detail:1,clientX:e.clientX,clientY:e.clientY}))});
  // Backspace rubs out a letter. In some browsers it also goes back a page, and then the game is gone
  addEventListener('keydown',e=>{if(e.key==='Backspace'&&!e.target.closest?.('input,textarea'))e.preventDefault()});
  // Two Ways can be longer than a very small phone, and then it still scrolls. Where everything fits, a finger never moves the page
  const fit=()=>{const d=document.documentElement;d.style.touchAction=d.scrollHeight>innerHeight+2&&getComputedStyle(document.body).overflowY!=='hidden'?'':'none'};
  addEventListener('DOMContentLoaded',()=>{fit();new ResizeObserver(fit).observe(document.body)});addEventListener('resize',fit);
})();
