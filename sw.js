// Check-in service worker: receives push reminders and opens the app when you tap one.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{
 let d={};
 try{d=e.data?e.data.json():{}}catch(x){d={body:e.data&&e.data.text()}}
 e.waitUntil(self.registration.showNotification(d.title||'Check-in',{
  body:d.body||'Time for your daily check-in.',
  icon:'icon-192.png',badge:'icon-192.png',tag:'checkin-reminder',
  data:{url:d.url||'./#recap'}}))});
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 const url=(e.notification.data&&e.notification.data.url)||'./#recap';
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
  for(const c of list){if('focus' in c){if('navigate' in c){try{c.navigate(url)}catch(x){}}return c.focus()}}
  return self.clients.openWindow(url)}))});
