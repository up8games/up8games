// Remembers where the player is. When the page has to load again (a new version of the site, a tab the browser cleaned up, the reload button),
// the game goes on in the same place. Kept for this tab only, and only while it is fresh: a new visit starts at the start.
const Place=(()=>{
  const FRESH=3*60e3;
  const write=(k,v)=>{try{if(v==null)sessionStorage.removeItem('up8-'+k);else sessionStorage.setItem('up8-'+k,JSON.stringify([v,Date.now()]))}catch{}};
  const read=k=>{try{const [v,t]=JSON.parse(sessionStorage.getItem('up8-'+k));return Date.now()-t<FRESH?v:null}catch{return null}};
  // where() tells the place. It is asked every few seconds, so the place stays fresh for as long as the page is open
  const keep=(k,where)=>{const save=()=>write(k,where());setInterval(save,3000);for(const e of ['pagehide','visibilitychange'])addEventListener(e,save)};
  return{read,keep,forget:k=>write(k,null)};
})();
