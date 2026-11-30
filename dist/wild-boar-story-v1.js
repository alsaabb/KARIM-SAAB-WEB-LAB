/* KARIM SAAB — Stories from the Road: approved bilingual Wild Boar in Greece.
 * Source of article copy: owner-approved Google Docs, 2026-11-13.
 * Additive to the existing router and shared header/footer. */
(function(){
  'use strict';
  var STORY='story/wild-boar-greece',INDEX='stories-road',VIDEO='SVdg9IxoS4k',data=null,promise=null,token=0;
  function ar(){return state.lang!=='en'}
  function tr(a,b){return ar()?a:b}
  function esc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function link(r){return '#/'+(ar()?'ar':'en')+'/'+r}
  function article(){return data.langs[ar()?'ar':'en']}
  function routeNow(){return (state.route||'').split('?')[0]}
  // Source priority: owner-approved, locally hosted Drive poster > YouTube thumbnail.
  // A private Google Drive preview link is NEVER used as an image src.
  function ownerPoster(){
    if(!data||data.poster_status!=='approved_and_published')return null;
    var src=(!ar()&&data.poster_asset_en)?data.poster_asset_en:data.poster_asset;
    return typeof src==='string'&&/^assets\/stories\/wild-boar-greece\/[a-zA-Z0-9._-]+\.(?:png|jpe?g|webp|avif)$/i.test(src)?src:null;
  }
  function posterSrc(kind){
    return ownerPoster() || 'https://i.ytimg.com/vi/'+VIDEO+'/'+(kind==='card'?'hqdefault':'maxresdefault')+'.jpg';
  }
  function posterAlt(){
    return ownerPoster()
      ? tr('بوستر تصميمي لمغامرة الخنزير البري في غابات اليونان','Editorial poster for the Wild Boar in Greece cycling adventure')
      : article().title;
  }

  function videoPoster(kind){
    var lang=article(),src=posterSrc(kind),owner=!!ownerPoster();
    return '<div class="ks-wb-video-surface" id="ks-wb-player">'+
      '<button type="button" class="ks-wb-play" data-wb-play aria-label="'+esc(tr('تشغيل فيديو المواجهة','Play encounter video'))+'">'+
       '<img data-wb-poster data-wb-owner="'+(owner?'true':'false')+'" alt="'+esc(posterAlt())+'" src="'+esc(src)+'" loading="'+(kind==='card'?'lazy':'eager')+'">'+
       '<span class="ks-wb-fallback-copy" aria-hidden="true">'+esc(tr('مواجهة في الظلام · الخنزير البري في اليونان','ENCOUNTER IN THE DARK · WILD BOAR IN GREECE'))+'</span>'+
       '<span class="ks-wb-play-label">'+esc(tr('شاهد الفيديو','Watch video'))+'</span>'+
      '</button></div>'
  }
  function imageFallback(img){
    if(!img||img.dataset.wbFallback)return;
    img.dataset.wbFallback='1';
    var urls=(img.dataset.wbOwner==='true'?['https://i.ytimg.com/vi/'+VIDEO+'/maxresdefault.jpg']:[])
      .concat(['https://i.ytimg.com/vi/'+VIDEO+'/sddefault.jpg','https://i.ytimg.com/vi/'+VIDEO+'/hqdefault.jpg']);
    var idx=0;
    function next(){
      img.dataset.wbOwner='false';
      var container=img.closest('.ks-wb-play,.ks-wb-card-poster');
      if(container)container.classList.remove('ks-wb-owner-portrait','ks-wb-owner-card');
      var player=img.closest('.ks-wb-video-surface');if(player)player.classList.remove('ks-wb-landscape-preview');
      if(idx<urls.length){img.src=urls[idx++]}else{
        img.hidden=true;
        if(container)container.classList.add('ks-wb-no-thumb');
      }
    }
    img.addEventListener('error',next);
    // Inspect the actual thumbnail ratio. Horizontal fallback stays naturally sized; video itself plays 9:16.
    function applyBackdrop(){
      if(img.naturalWidth<=120){next();return}
      var surface=img.closest('.ks-wb-play,.ks-wb-card-poster');
      if(surface){
        surface.style.setProperty('--wb-poster-image','url("'+img.currentSrc+'")');
        var isOwner=img.dataset.wbOwner==='true';
        var portrait=(img.naturalWidth/img.naturalHeight)>0.48 && (img.naturalWidth/img.naturalHeight)<0.68;
        surface.classList.toggle('ks-wb-owner-portrait',isOwner&&portrait);
        var player=img.closest('.ks-wb-video-surface');
        if(player)player.classList.toggle('ks-wb-landscape-preview',!isOwner&&!img.hasAttribute('data-wb-card-poster'));
        surface.classList.toggle('ks-wb-owner-card',isOwner&&!!img.hasAttribute('data-wb-card-poster'));
        surface.classList.remove('ks-wb-no-thumb');
        img.dataset.wbActiveSource=isOwner?'owner-approved-poster':'youtube-fallback';
      }
    }
    img.addEventListener('load',applyBackdrop);
    if(img.complete)applyBackdrop();
  }
  function buildStory(){
    var a=article();
    var paragraphs=a.sections.map(function(item){
      return item.type==='heading'?'<h2>'+esc(item.text)+'</h2>':'<p>'+esc(item.text)+'</p>'
    }).join('');
    var hashes=a.hashtags.map(function(x){return '<span>'+esc(x)+'</span>'}).join(' ');
    var source='https://www.youtube.com/shorts/'+VIDEO;
    return '<main class="ks-wb" data-wb-route="'+esc(STORY)+'" lang="'+(ar()?'ar':'en')+'" dir="'+(ar()?'rtl':'ltr')+'">'+
       '<div class="ks-wb-shell">'+
         '<nav class="ks-wb-crumb" aria-label="'+esc(tr('مسار التصفح','Breadcrumb'))+'"><a href="'+link(INDEX)+'">'+esc(tr('حكايات من الطريق','Stories from the Road'))+'</a><span aria-hidden="true"> / </span>'+esc(tr('مواجهة في الظلام','Encounter in the Dark'))+'</nav>'+
         '<header class="ks-wb-head"><span class="ks-wb-kicker">KARIM SAAB · REAL ADVENTURE</span><h1>'+esc(a.title)+'</h1><p>'+esc(a.byline)+'</p></header>'+
         '<div class="ks-wb-layout"><aside class="ks-wb-video-pane">'+
            '<div class="ks-wb-sticky">'+videoPoster('hero')+
             '</div>'+
           '</aside><article class="ks-wb-article" id="ks-wb-article"><div class="ks-wb-article-label">'+esc(tr('القصة الكاملة','THE FULL STORY'))+'</div>'+
             paragraphs+
             '<div class="ks-wb-source-link"><a href="'+source+'" target="_blank" rel="noopener noreferrer">'+esc(tr('شاهد لحظة المواجهة الموثقة','Watch the recorded encounter'))+' ↗</a></div>'+
             '<div class="ks-wb-hashtags" aria-label="'+esc(tr('وسوم القصة','Story hashtags'))+'">'+hashes+'</div></article></div>'+
         '<div class="ks-wb-back"><a href="'+link(INDEX)+'">'+esc(tr('العودة إلى حكايات من الطريق','Back to Stories from the Road'))+' ↗</a></div>'+
       '</div>'+
       (typeof finalTags==='function'?'<div class="container">'+finalTags()+'</div>':'')+
       (typeof shareUI==='function'?shareUI():'')+
      '</main>'
  }
  function bindStory(main){
    imageFallback(main.querySelector('[data-wb-poster]'));
    var play=main.querySelector('[data-wb-play]');
    if(play)play.addEventListener('click',function(){
      var player=main.querySelector('#ks-wb-player');if(!player)return;
      var iframe=document.createElement('iframe');
      iframe.setAttribute('sandbox','allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox');
      iframe.src='https://www.youtube-nocookie.com/embed/'+VIDEO+'?autoplay=1&playsinline=1&rel=0';
      iframe.title=article().title;
      iframe.allow='autoplay; encrypted-media; gyroscope; accelerometer; picture-in-picture; web-share';
      iframe.allowFullscreen=true;iframe.referrerPolicy='strict-origin-when-cross-origin';
      iframe.loading='eager';
      player.classList.remove('ks-wb-landscape-preview');
      player.classList.add('ks-wb-playing');
      player.replaceChildren(iframe);
    });
    if(typeof bindShare==='function')bindShare();
  }
  function card(){
    var a=article();
    return '<a class="ks-simple-card ks-wb-card" data-wb-index-card href="'+link(STORY)+'">'+
      '<div class="ks-wb-card-poster"><img data-wb-card-poster data-wb-owner="'+(ownerPoster()?'true':'false')+'" src="'+esc(posterSrc('card'))+'" alt="'+esc(posterAlt())+'" loading="lazy"><span class="ks-wb-card-fallback">'+esc(tr('غابات اليونان · مواجهة الخنزير البري','GREECE · WILD BOAR ENCOUNTER'))+'</span></div>'+
      '<span class="eyebrow">'+esc(tr('اليونان · مغامرة حقيقية بالدراجة','GREECE · REAL CYCLING ADVENTURE'))+'</span>'+
      '<h3>'+esc(a.title)+'</h3><p>'+esc(a.sections[1].text)+'</p>'+
      '<span class="ks-wb-card-cta">'+esc(tr('شاهد الفيديو واقرأ القصة كاملة','Watch the video and read the full story'))+' ↗</span></a>'
  }
  function show(){
    var requested=routeNow(),serial=++token;
    if(requested!==STORY && requested!==INDEX)return;
    if(!data){load().then(function(){if(serial===token&&routeNow()===requested)show()}).catch(function(){
      if(requested===STORY){var main=document.querySelector('#app > main');if(main)main.outerHTML='<main class="ks-wb ks-wb-failure" role="alert">'+esc(tr('تعذّر تحميل المقال. يمكنك مشاهدة الفيديو مباشرة على YouTube.','Article could not load. Open the video directly on YouTube.'))+' <a href="https://www.youtube.com/shorts/'+VIDEO+'" rel="noopener noreferrer" target="_blank">YouTube ↗</a></main>'}
    });return}
    var main=document.querySelector('#app > main');if(!main)return;
    if(requested===INDEX){
      var grid=main.querySelector('.ks-card-grid');
      if(grid&&!grid.querySelector('[data-wb-index-card]')){
        grid.insertAdjacentHTML('afterbegin',card());
        imageFallback(grid.querySelector('[data-wb-card-poster]'));
      }
    }else{
      main.outerHTML=buildStory();
      var fresh=document.querySelector('#app > main.ks-wb');if(fresh)bindStory(fresh);
      document.title=article().title+' | KARIM SAAB';
      var meta=document.querySelector('meta[name="description"]');
      if(meta)meta.content=article().sections[1].text.slice(0,160);
    }
  }
  function load(){
    if(promise)return promise;
    promise=fetch('data/stories-road-v1.json?v=20261130-wb-poster-en').then(function(r){if(!r.ok)throw Error('Story data not available');return r.json()})
    .then(function(x){
      if(x.slug!=='wild-boar-greece'||x.youtube_id!==VIDEO||!x.langs||!x.langs.ar||!x.langs.en)throw Error('Invalid approved story');
      ['ar','en'].forEach(function(lang){if(!x.langs[lang].sections||x.langs[lang].sections.length<15)throw Error('Incomplete article')});
      data=x;return x
    });
    return promise
  }
  var previous=render;
  window.removeEventListener('hashchange',previous);
  render=function(){previous();show()};
  window.addEventListener('hashchange',render);
  render();
})();
