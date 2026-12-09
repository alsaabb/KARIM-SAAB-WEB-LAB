/* KARIM SAAB - cycling trip pages (legacy-6 to legacy-18 except Japan and France 2018). Text and photo links taken from the owner's own Google Sites pages. */
(function(){
'use strict';
var ROUTES={"journey/legacy-6": "belgium2018", "journey/legacy-7": "netherlands2018", "journey/legacy-8": "greece2019", "journey/legacy-9": "finland2019", "journey/legacy-10": "sweden2019", "journey/legacy-11": "norway2019", "journey/legacy-12": "denmark2019", "journey/legacy-14": "france2022", "journey/legacy-15": "england2022", "journey/legacy-16": "wales2022", "journey/legacy-17": "ireland2022", "journey/legacy-18": "scotland2022"},CACHE={},epoch=0;
function ar(){return state.lang!=='en'}
function tr(a,b){return ar()?a:b}
function enc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function title(D){return tr(D.c_ar+' '+D.year+': رحلة بالدراجة',D.c_en+' '+D.year+': A Bicycle Trip')}
function days(D){
 return D.days.map(function(d){
  var lab=tr('اليوم '+d.n,'Day '+d.n);
  var link=d.album?'<a target="_blank" rel="noopener noreferrer" href="'+enc(d.album)+'">'+tr('صور اليوم','Day photos')+'</a>':'';
  return '<article class="ks-jp-day"><img loading="lazy" decoding="async" src="'+enc(d.img)+'" alt="'+enc(tr(D.c_ar+' '+D.year+'، '+lab,D.c_en+' '+D.year+', '+lab))+'"><div><strong>'+lab+'</strong>'+link+'</div></article>';
 }).join('');
}
function page(D){
 var L=ar()?'ar':'en',story=(ar()?D.story_ar:D.story_en)||[];
 var h='<main class="ks-jp" dir="'+(ar()?'rtl':'ltr')+'" lang="'+L+'"><div class="ks-jp-wrap">'+
 '<nav class="ks-jp-crumb"><a href="#/'+L+'/journeys">'+tr('مغامراتي','My Adventures')+'</a> / '+enc(tr(D.c_ar+' '+D.year,D.c_en+' '+D.year))+'</nav>'+
 '<section class="ks-jp-hero"><div><span class="ks-jp-kicker">'+enc(D.c_en.toUpperCase())+' '+D.year+' · BY BICYCLE</span>'+
 '<h1>'+enc(tr(D.c_ar+' '+D.year,D.c_en+' '+D.year))+'</h1>'+
 '<p class="ks-jp-lead">'+enc(tr(D.lead_ar,D.lead_en))+'</p>'+
 '<div class="ks-jp-facts"><div><b>'+tr('الدولة','Country')+'</b><span>'+enc(tr(D.c_ar,D.c_en))+'</span></div><div><b>'+tr('السنة','Year')+'</b><span>'+D.year+'</span></div>'+(D.days.length?'<div><b>'+tr('الأيام الموثقة','Days documented')+'</b><span>'+D.days.length+'</span></div>':'')+'</div>'+
 (D.days.length?'<div class="ks-jp-cta"><a class="ks-jp-btn" href="#ks-jp-days">'+tr('أيام الرحلة','The days')+'</a></div>':'')+'</div>'+
 (D.hero?'<figure><img src="'+enc(D.hero)+'" alt="'+enc(tr(D.c_ar+' '+D.year+'، عبدالكريم الصعب بالدراجة','Karim Saab by bicycle, '+D.c_en+' '+D.year))+'"></figure>':'')+'</section>';
 if(story.length)h+='<section class="ks-jp-sec"><h2>'+tr('القصة','The story')+'</h2>'+story.map(function(p){return '<p>'+enc(p)+'</p>'}).join('')+'</section>';
 if(D.days.length)h+='<section class="ks-jp-sec" id="ks-jp-days"><h2>'+tr('يوم بيوم','Day by day')+'</h2><p class="ks-jp-sub">'+tr('صورة من كل يوم، ولكل يوم ألبوم كامل.','One photo from each day, with a full album for each day.')+'</p><div class="ks-jp-days">'+days(D)+'</div></section>';
 if(D.extras&&D.extras.length)h+='<section class="ks-jp-sec"><h2>'+tr('لقطات من الرحلة','Moments from the trip')+'</h2><div class="ks-jp-days">'+D.extras.map(function(s){return '<article class="ks-jp-day"><img loading="lazy" decoding="async" src="'+enc(s)+'" alt="'+enc(tr(D.c_ar+' '+D.year,D.c_en+' '+D.year))+'"></article>'}).join('')+'</div></section>';
 if(D.year===2022)h+='<section class="ks-jp-sec"><p class="ks-jp-more"><a href="#/'+L+'/journey/legacy-14">'+tr('رحلة فرنسا وبريطانيا 2022','The France and Britain trip 2022')+'</a></p></section>';
 if(D.year===2018)h+='<section class="ks-jp-sec"><p class="ks-jp-more"><a href="#/'+L+'/journey/legacy-5">'+tr('رحلة أوروبا 2018: فرنسا','Europe 2018: France')+'</a></p></section>';
 h+='<section class="ks-jp-sec"><p class="ks-jp-more"><a target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/@ALSAABB">'+tr('القناة على يوتيوب','The YouTube channel')+'</a></p></section></div></main>';
 return h;
}
function after(){
 var r=(state.route||'').split('?')[0],f=ROUTES[r];if(!f)return;
 var main=document.querySelector('#app > main');if(!main||main.classList.contains('ks-jp'))return;
 if(!CACHE[f]){
  var token=++epoch;
  CACHE[f]=fetch('data/trip-'+f+'.json?v=20261209').then(function(x){if(!x.ok)throw Error('unavailable');return x.json()});
  CACHE[f].then(function(){if(token===epoch)after()}).catch(function(){delete CACHE[f]});
  return;
 }
 if(!CACHE[f].d){CACHE[f].then(function(d){CACHE[f].d=d;after()}).catch(function(){});return}
 var D=CACHE[f].d;
 main.outerHTML=page(D);document.title=title(D)+' | KARIM SAAB';window.scrollTo(0,0);
 document.querySelectorAll('.ks-jp-hero .ks-jp-cta a').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();var t=document.querySelector(a.getAttribute('href'));if(t)t.scrollIntoView({behavior:'smooth'})})});
}
var previous=render;window.removeEventListener('hashchange',previous);
render=function(){previous();after()};
window.addEventListener('hashchange',render);render();
})();
