/* Published YouTube IDs for the V11 film. Keep each language mapped explicitly. */
window.JIA_VISION_VIDEO_IDS = Object.freeze({
  zh: 'HOcbk4sUrQA',
  en: 'Bm3qbbt2TAM',
  ja: 'U2DJbjUs7g8'
});

(function () {
  'use strict';
  const COPY = {
    zh: {
      kicker: 'OUR VISION', title: '台下的那个人',
      description: '掌声响起时，你最想在台下看见谁？年轻的修书人从师傅那里学会一门手艺，也把一份善意传给了后来人。',
      note: '组织愿景 · AI 演绎 · 60 秒',
      play: '播放中文版影片', external: '在 YouTube 观看中文版',
      externalLabel: '在 YouTube 观看中文版（在新标签页打开）',
      privacy: '点击播放后将连接 YouTube。',
      pending: '影片正在准备中。', player: '台下的那个人 — 中文版'
    },
    en: {
      kicker: 'OUR VISION', title: 'A Face in the Crowd',
      description: 'As the applause begins, whose face do you look for? A young book restorer remembers the man who taught him more than a craft.',
      note: 'Our vision · AI dramatisation · 60 seconds',
      play: 'Play the English film', external: 'Watch in English on YouTube',
      externalLabel: 'Watch the English film on YouTube in a new tab',
      privacy: 'Playing the film connects to YouTube.',
      pending: 'The film is being prepared.', player: 'A Face in the Crowd — English film'
    },
    ja: {
      kicker: 'OUR VISION', title: '客席にいるあの人',
      description: '拍手が響く中、客席に誰の顔を探しますか。本の修復を学んだ青年が、師から受け継いだ技と思いやりを次の世代へ伝えます。',
      note: '私たちの願い · AI による映像作品 · 60 秒',
      play: '日本語の映像を再生', external: 'YouTube で日本語版を見る',
      externalLabel: 'YouTube で日本語版を見る（新しいタブ）',
      privacy: '再生すると YouTube に接続します。',
      pending: '映像を準備しています。', player: '客席にいるあの人 — 日本語版'
    }
  };
  let currentLanguage = null;
  let currentVideoId = null;

  function validVideoId(value) {
    return typeof value === 'string' && /^[A-Za-z0-9_-]{11}$/.test(value) ? value : '';
  }

  function render(language) {
    const section = document.getElementById('vision-film');
    if (!section) return;
    const player = document.getElementById('vision-film-player');
    if (!player) return;
    const lang = Object.prototype.hasOwnProperty.call(COPY, language) ? language : 'zh';
    const text = COPY[lang];
    const ids = window.JIA_VISION_VIDEO_IDS || {};
    const videoId = validVideoId(ids[lang]);
    if (lang === currentLanguage && videoId === currentVideoId) return;
    currentLanguage = lang;
    currentVideoId = videoId;
    section.dataset.filmLanguage = lang;
    section.querySelectorAll('[data-film-copy]').forEach(function (element) {
      const key = element.getAttribute('data-film-copy');
      if (Object.prototype.hasOwnProperty.call(text, key)) element.textContent = text[key];
    });

    // Removing the old iframe also stops its audio when visitors change language.
    const focusWasInPlayer = player.contains(document.activeElement);
    player.setAttribute('role', 'group');
    player.setAttribute('aria-label', text.player);
    player.replaceChildren();
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'vision-film-cover';
    button.setAttribute('aria-label', videoId ? text.play : text.pending);
    button.disabled = !videoId;
    if (videoId && document.getElementById('vision-film-privacy')) button.setAttribute('aria-describedby', 'vision-film-privacy');
    const poster = document.createElement('img');
    poster.src = 'assets/vision-film-' + lang + '.jpg?v=20261212-v11';
    poster.alt = '';
    poster.width = 1920;
    poster.height = 1080;
    poster.loading = 'lazy';
    poster.decoding = 'async';
    button.appendChild(poster);
    const icon = document.createElement('span');
    icon.className = 'vision-film-play-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = '▶';
    button.appendChild(icon);
    const label = document.createElement('span');
    label.className = 'vision-film-play-label';
    label.textContent = videoId ? text.play : text.pending;
    button.appendChild(label);
    if (videoId) button.addEventListener('click', function () {
      const iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + videoId + '?autoplay=1&rel=0&hl=' + lang;
      iframe.title = text.player;
      iframe.tabIndex = 0;
      iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      player.replaceChildren(iframe);
      iframe.focus();
    }, { once: true });
    player.appendChild(button);
    if (focusWasInPlayer && videoId) button.focus();
    const external = document.getElementById('vision-film-external');
    if (external) {
      external.hidden = !videoId;
      external.setAttribute('aria-label', text.externalLabel);
      external.target = '_blank';
      external.rel = 'noopener noreferrer';
      if (videoId) external.href = 'https://www.youtube.com/watch?v=' + videoId;
      else external.removeAttribute('href');
    }
    const privacy = document.getElementById('vision-film-privacy');
    if (privacy) privacy.hidden = !videoId;
  }

  window.JiaVisionFilm = Object.freeze({ render: render });
})();
