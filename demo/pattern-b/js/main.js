/* ==========================================================================
   DOTOPIA（仮称）公式HP デモ ― パターンB
   - ローディング画面（約1.5秒）
   - ヘッダー（スクロールで背景）、ドロップダウン、スマホ全画面メニュー
   - スクロールでふわっと表示（IntersectionObserver）
   - 動画（視差効果を減らす設定なら停止）
   - 出演アーティスト一覧（shared/data/artists.js）
   - 問い合わせフォームの入力チェック（送信はしない）
   ========================================================================== */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- ローディング ---------- */
  var loader = document.getElementById('loader');
  if (loader) {
    document.body.classList.add('is-locked');
    var hide = function () {
      loader.classList.add('is-done');
      document.body.classList.remove('is-locked');
      setTimeout(function () { if (loader.parentNode) loader.parentNode.removeChild(loader); }, 700);
    };
    setTimeout(hide, reduced ? 300 : 1500);
  }

  /* ---------- ヘッダー ---------- */
  var header = document.querySelector('.header');
  var isIndex = document.body.classList.contains('page-index');
  var onScroll = function () {
    var top = window.scrollY < 40;
    header.classList.toggle('is-top', isIndex && top);
    header.classList.toggle('is-scrolled', !top);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- メニュー ---------- */
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('nav');
  var toggles = Array.prototype.slice.call(document.querySelectorAll('.nav__toggle'));
  var closeGroups = function (except) {
    toggles.forEach(function (t) { if (t !== except) t.setAttribute('aria-expanded', 'false'); });
  };
  var setMenu = function (open) {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('is-locked', open);
    if (!open) closeGroups();
  };
  burger.addEventListener('click', function () {
    setMenu(burger.getAttribute('aria-expanded') !== 'true');
  });
  toggles.forEach(function (t) {
    t.addEventListener('click', function () {
      var open = t.getAttribute('aria-expanded') !== 'true';
      closeGroups(t);
      t.setAttribute('aria-expanded', String(open));
    });
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.nav__item--group')) closeGroups();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    closeGroups();
    if (burger.getAttribute('aria-expanded') === 'true') { setMenu(false); burger.focus(); }
  });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', function (mq) {
    if (mq.matches) setMenu(false);
  });

  /* ---------- 動画 ---------- */
  var video = document.querySelector('.fv__video');
  if (video) {
    if (reduced) {
      video.pause();
      video.removeAttribute('autoplay');
    } else {
      video.muted = true;
      var p = video.play();
      if (p && p.catch) p.catch(function () { /* 自動再生できない環境では poster 画像のまま */ });
    }
  }

  /* ---------- 出演アーティスト ---------- */
  var artists = window.DOTOPIA_ARTISTS || [];
  var photo = window.DOTOPIA_ARTIST_PHOTO;
  document.querySelectorAll('[data-artists]').forEach(function (list) {
    var day = Number(list.getAttribute('data-day'));
    var showCredit = list.hasAttribute('data-credit');
    artists.filter(function (a) { return !day || a.day === day; }).forEach(function (a) {
      var li = document.createElement('li');
      li.className = 'artist';
      var box = document.createElement('div');
      box.className = 'artist__photo';
      var img = document.createElement('img');
      img.loading = 'lazy';
      img.width = 600;
      img.height = 600;
      if (photo) photo.attach(img, a);
      box.appendChild(img);
      var name = document.createElement('p');
      name.className = 'artist__name';
      name.textContent = a.name;
      li.appendChild(box);
      li.appendChild(name);
      if (showCredit && a.credit) {
        var c = document.createElement('p');
        c.className = 'artist__credit';
        c.textContent = 'Photo: ' + a.credit;
        li.appendChild(c);
      }
      list.appendChild(li);
    });
  });

  /* ---------- PLAYLIST（表示見本：実際の再生・保存はしない） ---------- */
  document.querySelectorAll('[data-playlist-day]').forEach(function (list) {
    if (list.children.length) return; /* DAY1 は HTML に仮の行がある */
    var d = Number(list.getAttribute('data-playlist-day'));
    artists.filter(function (a) { return a.day === d; }).forEach(function (a, i) {
      var li = document.createElement('li');
      li.className = 'pl-track';
      li.innerHTML = '<span class="pl-track__no"></span><span class="pl-track__body"><span class="pl-track__ttl">曲目は近日公開</span><span class="pl-track__artist"></span></span><span class="pl-track__time">--:--</span>';
      li.querySelector('.pl-track__no').textContent = i + 1;
      li.querySelector('.pl-track__artist').textContent = a.name;
      list.appendChild(li);
    });
  });
  var plTabs = document.querySelectorAll('.pl-tab');
  var plNames = { spotify: 'Spotify', apple: 'Apple Music' };
  function setSvc(btn) {
    var svc = btn.getAttribute('data-svc');
    plTabs.forEach(function (t) {
      var on = t === btn;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
    });
    document.querySelectorAll('.pl-card').forEach(function (c) { c.setAttribute('data-svc', svc); });
    document.querySelectorAll('[data-svc-label]').forEach(function (el) { el.textContent = plNames[svc]; });
    document.querySelectorAll('[data-svc-save]').forEach(function (el) { el.textContent = plNames[svc] + 'で保存'; });
  }
  plTabs.forEach(function (t, i) {
    t.addEventListener('click', function () { setSvc(t); });
    t.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var n = plTabs[(i + (e.key === 'ArrowRight' ? 1 : plTabs.length - 1)) % plTabs.length];
      n.focus(); setSvc(n);
    });
  });
  if (plTabs.length) setSvc(plTabs[0]);

  /* ---------- スクロールでふわっと表示 ---------- */
  var items = document.querySelectorAll('.reveal');
  if (!reduced && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el, i) {
      // 同じ並びの要素は少しずつ遅らせる
      var sib = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      el.style.transitionDelay = Math.min(sib, 5) * 80 + 'ms';
      io.observe(el);
    });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- 無効リンク ---------- */
  document.querySelectorAll('a[aria-disabled="true"]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); });
  });

  /* ---------- 問い合わせフォーム ---------- */
  var form = document.getElementById('contact-form');
  if (form) {
    var type = new URLSearchParams(location.search).get('type');
    var select = form.querySelector('#f-type');
    if (type && select.querySelector('option[value="' + type + '"]')) select.value = type;

    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var rules = [
      ['f-name', 'e-name', function (el) { return el.value.trim() ? '' : 'お名前を入力してください。'; }],
      ['f-email', 'e-email', function (el) {
        var v = el.value.trim();
        if (!v) return 'メールアドレスを入力してください。';
        return EMAIL_RE.test(v) ? '' : 'メールアドレスの形式が正しくありません（例：name@example.com）。';
      }],
      ['f-message', 'e-message', function (el) { return el.value.trim() ? '' : 'お問い合わせ内容を入力してください。'; }],
      ['f-agree', 'e-agree', function (el) { return el.checked ? '' : '個人情報の取り扱いへの同意が必要です。'; }]
    ];
    var check = function (r) {
      var el = document.getElementById(r[0]);
      var msg = r[2](el);
      document.getElementById(r[1]).textContent = msg;
      el.setAttribute('aria-invalid', msg ? 'true' : 'false');
      return msg ? el : null;
    };
    rules.forEach(function (r) {
      var el = document.getElementById(r[0]);
      el.addEventListener(el.type === 'checkbox' ? 'change' : 'blur', function () { check(r); });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var first = null;
      rules.forEach(function (r) { var bad = check(r); if (bad && !first) first = bad; });
      var result = document.getElementById('form-result');
      if (first) { result.hidden = true; first.focus(); return; }
      result.hidden = false;
      result.textContent = 'デモのため送信されません。（入力内容のチェックは正常に完了しました）';
      result.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    });
  }
})();
