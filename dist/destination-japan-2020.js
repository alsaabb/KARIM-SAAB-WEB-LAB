/* KARIM SAAB - Japan journey page (legacy-13). Text taken from the owner's own Google Sites page. */
(function(){
'use strict';
var ROUTE='journey/legacy-13',DATA=null,pending=null,epoch=0;
function ar(){return state.lang!=='en'}
function tr(a,b){return ar()?a:b}
function enc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function yt(id){return 'https://www.youtube.com/watch?v='+id}
function thumb(id){return 'https://i.ytimg.com/vi/'+id+'/hqdefault.jpg'}
var AR_Q='واجد فيها شي من الصعوبات والتحدي مع نفسي فاستقريت على دولة اليابان التي تتميز بتضاريسها الصعبة وكذلك صعوبة التواصل مع الشعب لانهم لا يتكلمون الا بلغتهم فقط.';
var EN_Q='I settled on Japan: difficult terrain, and difficult to communicate with people who speak only their own language. A new adventure and a new challenge with myself.';
function days(){
 return DATA.days.map(function(d){
  var n=d.n,links='<a target="_blank" rel="noopener noreferrer" href="'+enc(d.album)+'">'+tr('صور اليوم','Day photos')+'</a>';
  if(d.video)links+='<a target="_blank" rel="noopener noreferrer" href="'+enc(yt(d.video))+'">'+tr('شاهد فيديو اليوم','Watch the day video')+'</a>';
  var cov=d.cover,src=cov?(ar()?cov.ar:cov.en):d.img;
  var style=cov?' style="aspect-ratio:'+cov.w+'/'+cov.h+';object-position:center 30%"':'';
  return '<article class="ks-jp-day"><img loading="lazy" decoding="async" src="'+enc(src)+'"'+style+' alt="'+enc(tr('اليابان، اليوم '+n,'Japan, day '+n))+'"><div><strong>'+tr('اليوم '+n,'Day '+n)+'</strong>'+links+'</div></article>';
 }).join('');
}
function films(){
 return DATA.videos.map(function(v){
  return '<a class="ks-jp-film" target="_blank" rel="noopener noreferrer" href="'+enc(yt(v.id))+'"><img loading="lazy" decoding="async" src="'+enc(thumb(v.id))+'" alt=""><span>'+enc(v.title)+'</span><small>'+enc(v.len)+'</small></a>';
 }).join('');
}
function page(){
 var first=DATA.videos[3]||DATA.videos[0];
 return '<main class="ks-jp" dir="'+(ar()?'rtl':'ltr')+'" lang="'+(ar()?'ar':'en')+'"><div class="ks-jp-wrap">'+
 '<nav class="ks-jp-crumb"><a href="#/'+(ar()?'ar':'en')+'/journeys">'+tr('مغامراتي','My Adventures')+'</a> / '+tr('اليابان','Japan')+'</nav>'+
 '<section class="ks-jp-hero"><div><span class="ks-jp-kicker">JAPAN · BY BICYCLE</span>'+
 '<h1>'+tr('اليابان من شمالها إلى جنوبها','Japan, North to South')+'</h1>'+
 '<p class="ks-jp-lead">'+tr('1000 كم في قلب اليابان في عشرين يومًا وحيدًا، بالدراجة من طوكيو إلى هيروشيما.','1000 km through the heart of Japan in 20 days, alone, by bicycle from Tokyo to Hiroshima.')+'</p>'+
 '<div class="ks-jp-facts"><div><b>'+tr('المسافة','Distance')+'</b><span>'+tr('1000 كم','1000 km')+'</span></div><div><b>'+tr('المدة','Duration')+'</b><span>'+tr('20 يومًا','20 days')+'</span></div><div><b>'+tr('المسار','Route')+'</b><span>'+tr('طوكيو ← هيروشيما','Tokyo → Hiroshima')+'</span></div></div>'+
 '<div class="ks-jp-cta"><a class="ks-jp-btn" href="#ks-jp-days">'+tr('أيام الرحلة','The days')+'</a><a class="ks-jp-btn alt" href="#ks-jp-films">'+tr('الأفلام','Films')+'</a><a class="ks-jp-btn alt" href="#ks-jp-book">'+tr('الكتاب','The book')+'</a></div></div>'+
 '<figure><img src="assets/japan2020/59-day-02.webp" alt="'+enc(tr('عبدالكريم الصعب في شيبويا، طوكيو','Karim Saab in Shibuya, Tokyo'))+'"></figure></section>'+
 '<section class="ks-jp-sec"><h2>'+tr('المسار','The route')+'</h2><p class="ks-jp-sub">'+tr('المحطات الرئيسية كما ذكرتها في ملخص الرحلة.','Main stops as listed in the trip summary.')+'</p>'+
 '<ol class="ks-jp-route"><li>'+tr('طوكيو','Tokyo')+'</li><li>'+tr('جبل فوجي','Mount Fuji')+'</li><li>'+tr('أوساكا','Osaka')+'</li><li>'+tr('هيروشيما','Hiroshima')+'</li></ol>'+
 '<p class="ks-jp-note">'+tr('رسم توضيحي للترتيب فقط، وليس خريطة دقيقة للطريق.','Schematic order only, not an exact route map.')+'</p>'+
 '<blockquote class="ks-jp-quote" style="color:#183049">'+enc(tr(AR_Q,EN_Q))+'</blockquote></section>'+
 '<section class="ks-jp-sec" id="ks-jp-days"><h2>'+tr('يوم بيوم','Day by day')+'</h2><p class="ks-jp-sub">'+tr('صور الرحلة من أرشيفي، ولكل يوم ألبوم كامل.','Photos from the trip archive, with a full album for each day.')+'</p><div class="ks-jp-days">'+days()+'</div></section>'+
 '<section class="ks-jp-sec" id="ks-jp-films"><h2>'+tr('شاهد المغامرة','Watch the adventure')+'</h2><p class="ks-jp-sub">'+tr('قائمة اليابان على يوتيوب.','The Japan playlist on YouTube.')+'</p>'+
 '<div class="ks-jp-player" id="ks-jp-player"><button type="button" id="ks-jp-play" aria-label="'+tr('تشغيل','Play')+'"><img src="'+enc(thumb(first.id))+'" alt=""><span class="pl">▶ '+enc(first.title)+'</span></button></div>'+
 '<div class="ks-jp-films">'+films()+'</div>'+
 '<p class="ks-jp-more" style="margin-top:16px"><a target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/playlist?list='+enc(DATA.playlist)+'">'+tr('القائمة كاملة على يوتيوب','Full playlist on YouTube')+'</a></p></section>'+
 '<section class="ks-jp-sec" id="ks-jp-book"><div class="ks-jp-book"><img loading="lazy" src="assets/books/japan-north-south.webp" alt="'+enc(tr('غلاف كتاب اليابان من شمالها إلى جنوبها','Cover of Japan from North to South'))+'"><div>'+
 '<span class="ks-jp-kicker" style="color:#d9b97f">'+tr('الكتاب','THE BOOK')+'</span><h2>'+tr('اليابان من شمالها إلى جنوبها','Japan from North to South')+'</h2>'+
 '<p>'+tr('رحلة سعودي من طوكيو إلى هيروشيما بالدراجة الهوائية. ألف كم في قلب اليابان في عشرين يومًا وحيدًا.','A Saudi\'s journey from Tokyo to Hiroshima by bicycle. 1000 km through the heart of Japan in 20 days, alone.')+'</p>'+
 '<div class="ks-jp-cta"><a class="ks-jp-btn" href="#/'+(ar()?'ar':'en')+'/content/book-japan-north-south">'+tr('صفحة الكتاب','Book page')+'</a><a class="ks-jp-btn alt" style="color:#fff!important;border-color:#fff" target="_blank" rel="noopener noreferrer" href="assets/books/japan-north-south.pdf">'+tr('اقرأ الكتاب (PDF)','Read the book (PDF)')+'</a></div></div></div></section>'+
 '<section class="ks-jp-sec ks-jp-more"><p>'+tr('قصة ذات صلة: ','Related story: ')+'<a href="#/'+(ar()?'ar':'en')+'/story/shin-osaka-greased-hands-victory">'+tr('شحم الدراجة وطعم الانتصار في أوساكا','Greased hands and the taste of victory in Osaka')+'</a></p><p><a href="#/'+(ar()?'ar':'en')+'/journeys">'+tr('العودة إلى مغامراتي','Back to My Adventures')+'</a></p></section>'+
 '</div></main>';
}
function bind(){
 var b=document.querySelector('#ks-jp-play');if(!b)return;
 b.addEventListener('click',function(){
  var s=document.querySelector('#ks-jp-player');var f=document.createElement('iframe');
  f.src='https://www.youtube-nocookie.com/embed/'+(DATA.videos[3]||DATA.videos[0]).id+'?autoplay=1&playsinline=1';
  f.title=tr('فيديو اليابان','Japan video');f.allow='autoplay;encrypted-media;picture-in-picture';f.allowFullscreen=true;
  s.replaceChildren(f);
 });
 document.querySelectorAll('.ks-jp-hero .ks-jp-cta a').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();var t=document.querySelector(a.getAttribute('href'));if(t)t.scrollIntoView({behavior:'smooth'})})});
}
function after(){
 var r=(state.route||'').split('?')[0];if(r!==ROUTE)return;
 var main=document.querySelector('#app > main');if(!main||main.classList.contains('ks-jp'))return;
 if(!DATA){
  var token=++epoch;
  if(!pending)pending=fetch('data/japan-2020.json?v=20261203-covers').then(function(x){if(!x.ok)throw Error('unavailable');return x.json()}).then(function(d){DATA=d;return d});
  pending.then(function(){if(token===epoch)after()}).catch(function(){});
  return;
 }
 main.outerHTML=page();document.title=tr('اليابان من شمالها إلى جنوبها','Japan, North to South')+' | KARIM SAAB';bind();window.scrollTo(0,0);
}
var previous=render;window.removeEventListener('hashchange',previous);
render=function(){previous();after()};
window.addEventListener('hashchange',render);render();
})();
