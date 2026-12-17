var C="gym-1";
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.add(new Request("./",{cache:"reload"}));}).then(function(){return self.skipWaiting();}));});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim());});
self.addEventListener("fetch",function(e){
  if(e.request.mode!=="navigate"||new URL(e.request.url).origin!==location.origin)return;
  var net=fetch("./",{cache:"no-cache"}).then(function(r){if(!r.ok)throw 0;var k=r.clone();return caches.open(C).then(function(c){return c.put("./",k);}).then(function(){return r;});});
  net.catch(function(){});
  var old=function(){return caches.match("./").then(function(r){return r||net;});};
  var slow=new Promise(function(y){setTimeout(y,4000);}).then(old);
  e.respondWith(Promise.race([net.catch(old),slow]));
  e.waitUntil(net.catch(function(){}));
});
