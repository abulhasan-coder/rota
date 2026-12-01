/* عامل الخدمة (صفحة التثبيت، شع-١٢): النطاق صفحة التثبيت بس. ولا تخزين (ولا كاش ولا قاعدة بيانات) ولا اتصال.
 * الإشعار: العنوان والنص من الوسيط كنص بس (showNotification)، بطول محدد. الضغط يفتح صفحة التثبيت نفسها (OPEN ثابت هني)
 * ويتجاهل أي رابط أو بيانات ثانية بالإشعار. */
var OPEN='./';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
self.addEventListener('push',function(e){
var h='متابعة القسم',x='';
try{var d=e.data?e.data.json():null;if(d&&typeof d.h==='string'&&d.h)h=d.h.slice(0,60);if(d&&typeof d.x==='string')x=d.x.slice(0,150)}catch(err){}
e.waitUntil(self.registration.showNotification(h,{body:x,icon:'icon-192.png',badge:'icon-192.png',lang:'ar',dir:'rtl'}))});
self.addEventListener('notificationclick',function(e){
e.notification.close();
var u=new URL(OPEN,self.registration.scope).href;
e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(L){
for(var i=0;i<L.length;i++){if(L[i].url.indexOf(self.registration.scope)===0&&'focus' in L[i])return L[i].focus()}
return self.clients.openWindow(u)}))});
