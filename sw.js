// ぽちっとヒーローズ：つながる時は毎回サーバーに最新か確認、オフライン時は保存した版で動く
const V='pochi-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
  const chk=u.searchParams.has('chk');
  e.respondWith((async()=>{
    const c=await caches.open(V);
    try{
      const req=r.mode==='navigate'?fetch(u.origin+u.pathname,{cache:'no-cache',credentials:'same-origin'}):fetch(r.url,{cache:'no-cache',credentials:'same-origin'});
      const net=await Promise.race([req,new Promise((_,j)=>setTimeout(()=>j('t'),8000))]);
      if(net&&net.ok&&!chk)c.put(r.mode==='navigate'?u.origin+u.pathname:r,net.clone()).catch(()=>{});
      return net;
    }catch(_){
      if(chk)return Response.error();
      return (await c.match(r,{ignoreSearch:true}))||(r.mode==='navigate'?await c.match(u.origin+u.pathname):undefined)||Response.error();
    }
  })());
});
