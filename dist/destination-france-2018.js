/* KARIM SAAB - France 2018 cycling journey page (legacy-5). Text taken from the owner's own Google Sites page. */
(function(){
'use strict';
var ROUTE='journey/legacy-5',DATA=null,pending=null,epoch=0;
function ar(){return state.lang!=='en'}
function tr(a,b){return ar()?a:b}
function enc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function yt(id){return 'https://www.youtube.com/watch?v='+id}
function thumb(id){return 'https://i.ytimg.com/vi/'+id+'/hqdefault.jpg'}
var AR_P=['لأول مرة في حياتي أسافر بالدراجة من دولة إلى دولة أخرى، وأنا الذي لم يسافر من قبل من مدينة إلى أخرى بمفرده. أسافر الآن بالدراجة الهوائية إلى دولة غير ناطقة باللغة العربية، ولا أعرف كيف أقود الدراجة باحتراف.','توكلت على الله وحده لا شريك له، من الرياض إلى باريس في 5 مايو 2018م، بعد أن شحنت دراجتي معي بالطائرة. ومن باريس بدأت في سبر أغوار المجهول حتى أصل إلى وجهتي النهائية: عاصمة هولندا، مدينة أمستردام.','أحداث كثيرة وقصص تُحكى، لكني استطعت توثيق ما قدرت عليه، وبإذن الله في رحلاتي المقبلة سأحاول تطوير إخراجي في التصوير وتوثيق الحدث حتى أستطيع أن أبث روح المغامرة في الذين يأتون من بعدي. ولعل هذا يكون من الأعمال الصالحة التي أستفيد منها بعد مغادرة هذه الدنيا.'];
var EN_P=['For the first time in my life I traveled by bicycle from one country to another. I had never even traveled alone from one city to another. Now I was cycling into a country that does not speak my language, and I did not know how to ride professionally.','I put my trust in God alone, and flew from Riyadh to Paris on 5 May 2018 with my bike. From Paris I began to explore the unknown until I reached my final destination: Amsterdam, the capital of the Netherlands.','There are many events and stories to tell, but I documented what I could. God willing, on my next trips I will improve my filming and documentation, so I can pass the spirit of adventure to those who come after me. Perhaps this will be one of the righteous deeds I benefit from after leaving this world.'];
function days(){
 return DATA.days.map(function(d){
  var n=d.n,lab=d.last?tr('اليوم الأخير','Final day'):tr('اليوم '+n,'Day '+n);
  return '<article class="ks-jp-day"><img loading="lazy" decoding="async" src="'+enc(d.img)+'" alt="'+enc(tr('فرنسا 2018، '+lab,'France 2018, '+lab))+'"><div><strong>'+lab+'</strong><a target="_blank" rel="noopener noreferrer" href="'+enc(d.album)+'">'+tr('صور اليوم','Day photos')+'</a></div></article>';
 }).join('');
}
function films(){
 return DATA.videos.map(function(v){
  return '<a class="ks-jp-film" target="_blank" rel="noopener noreferrer" href="'+enc(yt(v.id))+'"><img loading="lazy" decoding="async" src="'+enc(thumb(v.id))+'" alt=""><span>'+enc(tr(v.title_ar,v.title_en))+'</span></a>';
 }).join('');
}
function page(){
 var first=DATA.videos[0],L=ar()?'ar':'en';
 return '<main class="ks-jp" dir="'+(ar()?'rtl':'ltr')+'" lang="'+L+'"><div class="ks-jp-wrap">'+
 '<nav class="ks-jp-crumb"><a href="#/'+L+'/journeys">'+tr('مغامراتي','My Adventures')+'</a> / '+tr('فرنسا 2018','France 2018')+'</nav>'+
 '<section class="ks-jp-hero"><div><span class="ks-jp-kicker">FRANCE 2018 · BY BICYCLE</span>'+
 '<h1>'+tr('فرنسا 2018: أول رحلة بالدراجة بين الدول','France 2018: My First Cross-Border Bike Trip')+'</h1>'+
 '<p class="ks-jp-lead">'+tr('من باريس إلى أمستردام بالدراجة، مايو 2018.','From Paris to Amsterdam by bicycle, May 2018.')+'</p>'+
 '<div class="ks-jp-facts"><div><b>'+tr('البداية','Start')+'</b><span>'+tr('باريس، 5 مايو 2018','Paris, 5 May 2018')+'</span></div><div><b>'+tr('الوجهة','Destination')+'</b><span>'+tr('أمستردام','Amsterdam')+'</span></div><div><b>'+tr('الأيام الموثقة','Days documented')+'</b><span>7</span></div></div>'+
 '<div class="ks-jp-cta"><a class="ks-jp-btn" href="#ks-jp-days">'+tr('أيام الرحلة','The days')+'</a><a class="ks-jp-btn alt" href="#ks-jp-films">'+tr('الفيديو','Videos')+'</a></div></div>'+
 '<figure><img src="'+enc(DATA.hero)+'" alt="'+enc(tr('دراجة عبدالكريم الصعب على طريق في فرنسا','Karim Saab\'s bicycle on a road in France'))+'"></figure></section>'+
 '<section class="ks-jp-sec"><h2>'+tr('القصة','The story')+'</h2>'+(ar()?AR_P:EN_P).map(function(p){return '<p>'+enc(p)+'</p>'}).join('')+'</section>'+
 '<section class="ks-jp-sec"><h2>'+tr('المسار','The route')+'</h2><ol class="ks-jp-route"><li>'+tr('الرياض','Riyadh')+'</li><li>'+tr('باريس','Paris')+'</li><li>'+tr('أمستردام','Amsterdam')+'</li></ol>'+
 '<p class="ks-jp-note">'+tr('رسم توضيحي للترتيب فقط، وليس خريطة دقيقة للطريق.','Schematic order only, not an exact route map.')+'</p></section>'+
 '<section class="ks-jp-sec" id="ks-jp-days"><h2>'+tr('يوم بيوم','Day by day')+'</h2><p class="ks-jp-sub">'+tr('صورة من كل يوم، ولكل يوم ألبوم كامل.','One photo from each day, with a full album for each day.')+'</p><div class="ks-jp-days">'+days()+'</div></section>'+
 '<section class="ks-jp-sec" id="ks-jp-films"><h2>'+tr('شاهد المغامرة','Watch the adventure')+'</h2>'+
 '<div class="ks-jp-player" id="ks-jp-player"><button type="button" id="ks-jp-play" aria-label="'+tr('تشغيل','Play')+'"><img src="'+enc(thumb(first.id))+'" alt=""><span class="pl">▶ '+enc(tr(first.title_ar,first.title_en))+'</span></button></div>'+
 '<div class="ks-jp-films">'+films()+'</div>'+
 '<p class="ks-jp-more" style="margin-top:16px"><a target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/@ALSAABB">'+tr('القناة على يوتيوب','The YouTube channel')+'</a></p></section>'+
 '</div></main>';
}
function bind(){
 var b=document.querySelector('#ks-jp-play');if(!b)return;
 b.addEventListener('click',function(){
  var s=document.querySelector('#ks-jp-player');var f=document.createElement('iframe');
  f.src='https://www.youtube-nocookie.com/embed/'+DATA.videos[0].id+'?autoplay=1&playsinline=1';
  f.title=tr('فيديو فرنسا 2018','France 2018 video');f.allow='autoplay;encrypted-media;picture-in-picture';f.allowFullscreen=true;
  s.replaceChildren(f);
 });
 document.querySelectorAll('.ks-jp-hero .ks-jp-cta a').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();var t=document.querySelector(a.getAttribute('href'));if(t)t.scrollIntoView({behavior:'smooth'})})});
}
function after(){
 var r=(state.route||'').split('?')[0];if(r!==ROUTE)return;
 var main=document.querySelector('#app > main');if(!main||main.classList.contains('ks-jp'))return;
 if(!DATA){
  var token=++epoch;
  if(!pending)pending=fetch('data/france-2018.json?v=20261207').then(function(x){if(!x.ok)throw Error('unavailable');return x.json()}).then(function(d){DATA=d;return d});
  pending.then(function(){if(token===epoch)after()}).catch(function(){});
  return;
 }
 main.outerHTML=page();document.title=tr('فرنسا 2018: أول رحلة بالدراجة بين الدول','France 2018: My First Cross-Border Bike Trip')+' | KARIM SAAB';bind();window.scrollTo(0,0);
}
var previous=render;window.removeEventListener('hashchange',previous);
render=function(){previous();after()};
window.addEventListener('hashchange',render);render();
})();
