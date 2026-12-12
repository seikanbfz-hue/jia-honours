(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const labels = {
    zh: { access:'会员服务', brand:'贾氏勋章', sub:'Jia Honours', skip:'跳到正文', back:'回到顶部', contact:'联系方式',
      terms:'会员使用说明', privacy:'隐私说明', prev:'上一张', next:'下一张', close:'关闭大图', view:'查看大图',
      original:'打开原图 ↗', captions:['大龙凤章 · 星章','大龙凤章 · 垂饰','大项链级 · 侧面'] },
    ja: { access:'会員サービス', brand:'賈氏勲章', sub:'Jia Honours', skip:'本文へ移動', back:'ページ上部へ', contact:'お問い合わせ',
      terms:'会員機能の利用案内', privacy:'個人情報の取扱い', prev:'前の写真', next:'次の写真', close:'拡大表示を閉じる', view:'写真を拡大',
      original:'原寸で開く ↗', captions:['大龍鳳章・星章','大龍鳳章・頸飾の章飾','大頸飾級・側面'] },
    en: { access:'Member access', brand:'Jia Honours', sub:'Official website', skip:'Skip to content', back:'Back to top', contact:'Contact',
      terms:'Member Guide', privacy:'Privacy Notice', prev:'Previous photograph', next:'Next photograph', close:'Close viewer', view:'Enlarge',
      original:'Open original ↗', captions:['The Order · Breast Star','The Order · Collar Badge','Grand Collar · Side View'] }
  };
  const slides = [...document.querySelectorAll('.detail-gallery a')];
  const feature = $('.exhibit-photo');
  const viewer = $('.viewer');
  let slide = 0, zoomed = 0;
  let copy;
  function changeSlide(step) {
    slide = (slide + step + slides.length) % slides.length;
    const img = feature.querySelector('img');
    const source = slides[slide].querySelector('img');
    if (img.src !== source.src) img.src = source.src;
    feature.href = slides[slide].href;
    img.alt = source.alt;
    feature.setAttribute('aria-label', copy.view + ' · ' + img.alt);
    $('.slide-caption').textContent = copy.captions[slide];
    $('.slide-count span').textContent = String(slide+1).padStart(2,'0');
  }
  const photos = [...slides, $('.portrait a')].filter(Boolean);
  function updateViewer(step) {
    const count = zoomed === slides.length ? photos.length : slides.length;
    if (count === 0) return;
    zoomed = (zoomed + step + count) % count;
    const photo = photos[zoomed];
    const image = viewer.querySelector('img');
    image.src = photo.querySelector('img').src;
    image.alt = photo.querySelector('img').alt;
    viewer.querySelector('a').href = photo.href;
    $('#viewer-title').textContent = image.alt;
    viewer.classList.toggle('solo', zoomed === slides.length);
  }
  if (slides.length && viewer) {
    $('.exhibit .next').addEventListener('click', () => changeSlide(1));
    $('.exhibit .previous').addEventListener('click', () => changeSlide(-1));
    if (viewer.showModal) {
      [...photos,feature].forEach((link,i) => {
        link.setAttribute('aria-haspopup', 'dialog');
        link.addEventListener('click', event => {
          if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          zoomed = link === feature ? slide : i;
          updateViewer(0);
          viewer.showModal();
        });
      });
      viewer.querySelector('.next').addEventListener('click', () => updateViewer(1));
      viewer.querySelector('.previous').addEventListener('click', () => updateViewer(-1));
      viewer.querySelector('.dismiss').addEventListener('click', () => viewer.close());
      viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close(); });
      viewer.addEventListener('keydown', e => {
        if (zoomed === slides.length) return;
        if (e.key === 'ArrowLeft') updateViewer(-1);
        if (e.key === 'ArrowRight') updateViewer(1);
      });
    }
  }
  function localise() {
    const lang = document.documentElement.lang.split('-')[0];
    copy = labels[lang] || labels.zh;
    document.querySelectorAll('[data-ui]').forEach(el => { el.textContent = copy[el.dataset.ui]; });
    document.querySelectorAll('[data-ui-label]').forEach(el => el.setAttribute('aria-label', copy[el.dataset.uiLabel]));
    const current = new URL(location.href);
    if (current.searchParams.get('lang') !== lang && (current.searchParams.has('lang') || lang !== 'zh')) {
      current.searchParams.set('lang', lang);
      try { history.replaceState(history.state, '', current); } catch (_) {}
    }
    document.querySelectorAll('a[href]:not([data-language])').forEach(a => {
      if (a.getAttribute('href').startsWith('#')) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || !/^\/(?:contact|terms|privacy|member|news-six-grades-20261101)?$/.test(url.pathname)) return;
      url.searchParams.set('lang', lang);
      a.href = url.pathname + url.search + url.hash;
    });
    if (slides.length) {
      photos.forEach(a => a.setAttribute('aria-label', copy.view + ' · ' + a.querySelector('img').alt));
      changeSlide(0);
      if (viewer.open) updateViewer(0);
    }
  }
  new MutationObserver(localise).observe(document.documentElement, { attributes:true, attributeFilter:['lang'] });
  localise();
  document.addEventListener('click', event => {
    const toggle = $('header [aria-expanded="true"]');
    if (toggle && !event.target.closest('header')) toggle.click();
  });
  const links = [...document.querySelectorAll('.home .navlinks a')];
  if (links.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const link = links.find(item => item.hash === '#' + entry.target.id);
        if (entry.isIntersecting) link.setAttribute('aria-current','location');
        else link.removeAttribute('aria-current');
      }
    }, { rootMargin:'-16% 0px -66% 0px' });
    links.forEach(a => { const section = $(a.hash); if (section) observer.observe(section); });
  }
})();
