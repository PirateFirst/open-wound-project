'use strict';
const CACHE='owp-public-v0.1.0-beta-1';
const SHELL=['./','./index.html','./styles.css','./app.mjs','./i18n.mjs','./model.mjs','./manifest.webmanifest','./regenesis-mark.svg','./regenesis-motion.svg','./icon-192.png','./icon-512.png','./community.svg','./recovery-dawn.webp','./recovery-dawn-small.webp','./portrait-river.svg','./portrait-sage.svg','./animal.svg','./sanctuary.svg','./purveyor-coast.svg','./purveyor-stage.svg','./purveyor-cenote.svg','./care.svg','./heading.woff','./body.woff','./strong.woff'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('owp-public-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||!SHELL.some(p=>new URL(p,self.registration.scope).pathname===u.pathname)) return;
  if(e.request.mode==='navigate') e.respondWith(fetch(e.request).then(r=>r.ok?r:caches.match('./index.html').then(x=>x||r)).catch(()=>caches.match('./index.html')));
  else e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
});
