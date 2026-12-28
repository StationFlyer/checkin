l/* Squircle corners (Apple-style "continuous" corners) for Check-in.
   Chrome and Firefox 139+/161+ do this natively with CSS corner-shape; Safari on iPhone doesn't yet,
   so everywhere else this script draws the shape itself. Smoothing 0.6 matches iOS. */
(function(){
 if(window.__sq)return;window.__sq=1;
 var root=document.documentElement;
 if(window.CSS&&CSS.supports&&CSS.supports('corner-shape','squircle')){root.classList.add('sq-native');return}
 var SM=0.6,SEL='.card,button,input:not([type=range]),textarea,.step,.seg,.pill,.pill2,.tpl,.lnk,.logo,.ms,.sw,.toast';
 var rad=function(x){return x*Math.PI/180},f=function(n){return Math.round(n*100)/100};
 function path(w,h,r){
  var m=Math.min(w,h)/2,s=SM;r=Math.min(r,m);
  if((1+s)*r>m)s=Math.max(0,m/r-1);
  var p=(1+s)*r,am=90*(1-s),arc=Math.sin(rad(am/2))*r*Math.SQRT2,al=(90-am)/2,
      p34=r*Math.tan(rad(al/2)),be=45*s,c=p34*Math.cos(rad(be)),d=c*Math.tan(rad(be)),
      b=(p-arc-c-d)/3,a=2*b,ab=a+b,abc=a+b+c,bc=b+c,R=f(r)+' '+f(r)+' 0 0 1 ';
  var q=function(){return Array.prototype.map.call(arguments,f).join(' ')};
  return 'M'+q(w-p,0)+
   'c'+q(a,0,ab,0,abc,d)+'a'+R+q(arc,arc)+'c'+q(d,c,d,bc,d,abc)+
   'L'+q(w,h-p)+
   'c'+q(0,a,0,ab,-d,abc)+'a'+R+q(-arc,arc)+'c'+q(-c,d,-bc,d,-abc,d)+
   'L'+q(p,h)+
   'c'+q(-a,0,-ab,0,-abc,-d)+'a'+R+q(-arc,-arc)+'c'+q(-d,-c,-d,-bc,-d,-abc)+
   'L'+q(0,p)+
   'c'+q(0,-a,0,-ab,d,-abc)+'a'+R+q(arc,-arc)+'c'+q(c,-d,bc,-d,abc,-d)+'Z'}
 window.__sqPath=path;
 function apply(el){
  if(el._sqr==null){var v=parseFloat(getComputedStyle(el).borderTopLeftRadius)||0;el._sqr=v}
  var r=el._sqr,w=el.offsetWidth,h=el.offsetHeight;
  if(r<6||w<16||h<16){if(el.style.clipPath){el.style.clipPath='';el.style.webkitClipPath=''}return}
  var cp="path('"+path(w,h,r)+"')";
  el.classList.add('sqd');
  if(el.style.clipPath!==cp){el.style.clipPath=cp;el.style.webkitClipPath=cp}}
 var ro=window.ResizeObserver?new ResizeObserver(function(es){es.forEach(function(e){apply(e.target)})}):null;
 function take(el){if(!el._sqo){el._sqo=1;if(ro)ro.observe(el)}apply(el)}
 window.__sqApply=function(el){if(el.matches&&el.matches(SEL))take(el)};
 function scan(n){if(n.nodeType!==1)return;if(n.matches(SEL))take(n);n.querySelectorAll(SEL).forEach(take)}
 function start(){
  scan(document.body);
  new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(scan)})}).observe(document.body,{childList:true,subtree:true});
  window.addEventListener('resize',function(){document.querySelectorAll(SEL).forEach(apply)})}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
