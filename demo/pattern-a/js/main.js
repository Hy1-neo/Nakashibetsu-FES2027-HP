/* ==========================================================================
   DOTOPIA（仮称）公式HP デモ ― パターンA
   - 上部メニュー（ハンバーガーなし）・ヘッダーの背景切り替え
   - スクロールで現れる動き・写真の視差
   - 出演アーティスト一覧の表示（shared/data/artists.js から）
   - ページトップボタン
   - 問い合わせフォームの入力チェック（送信はしない）
   ========================================================================== */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- ヘッダー（トップの写真の上では透明、スクロールで背景を付ける） ---------- */
  var header = document.querySelector('.site-header');
  var isIndex = document.body.classList.contains('page-index');
  if (header) {
    var onHeader = function () {
      var top = window.scrollY < 40;
      header.classList.toggle('is-top', isIndex && top);
      header.classList.toggle('is-scrolled', !top);
    };
    window.addEventListener('scroll', onHeader, { passive: true });
    onHeader();
  }

  /* ---------- 上部メニュー：今いるページのボタンが見えるようにスクロール（スマホ） ---------- */
  var current = document.querySelector('.gnav__link[aria-current="page"]');
  var list = document.querySelector('.gnav__list');
  if (current && list && list.scrollWidth > list.clientWidth) {
    list.scrollLeft = current.parentNode.offsetLeft - list.clientWidth / 2 + current.offsetWidth / 2;
  }

  /* ---------- 出演アーティスト ---------- */
  var artists = window.DOTOPIA_ARTISTS || [];
  var photo = window.DOTOPIA_ARTIST_PHOTO;
  document.querySelectorAll('[data-artists]').forEach(function (list) {
    var showCredit = list.hasAttribute('data-credit');
    artists.forEach(function (a) {
      var li = document.createElement('li');
      li.className = 'artist';
      var fig = document.createElement('div');
      fig.className = 'artist__photo';
      var img = document.createElement('img');
      img.loading = 'lazy';
      img.width = 600;
      img.height = 600;
      if (photo) photo.attach(img, a);
      fig.appendChild(img);
      var name = document.createElement('p');
      name.className = 'artist__name';
      name.textContent = a.name;
      li.appendChild(fig);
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

  /* ---------- ページトップ ---------- */
  var pagetop = document.querySelector('.pagetop');
  if (pagetop) {
    var onScroll = function () {
      pagetop.classList.toggle('is-show', window.scrollY > 600);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- スクロールでぽんっと出る動き ---------- */
  document.querySelectorAll('.block, .day-cards, .areas, .tickets, .artist-grid, .purposes, .sponsor-logos').forEach(function (el) {
    el.classList.add('reveal');
  });
  var targets = document.querySelectorAll('.reveal, .sec-title');
  if (reduce || !('IntersectionObserver' in window)) {
    targets.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    targets.forEach(function (el) { io.observe(el); });
  }

  /* ---------- コラージュ写真の視差（スクロールに合わせて少しずれる） ---------- */
  var para = document.querySelectorAll('[data-parallax]');
  if (para.length && !reduce) {
    var ticking = false;
    var update = function () {
      para.forEach(function (el) {
        var r = el.parentNode.getBoundingClientRect();
        var center = r.top + r.height / 2 - window.innerHeight / 2;
        el.style.setProperty('--py', (center * parseFloat(el.getAttribute('data-parallax'))).toFixed(1) + 'px');
      });
      ticking = false;
    };
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* ---------- 無効ボタン（販売開始前） ---------- */
  document.querySelectorAll('a[aria-disabled="true"]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); });
  });

  /* ---------- 問い合わせフォーム ---------- */
  var form = document.getElementById('contact-form');
  if (form) {
    var params = new URLSearchParams(location.search);
    var type = params.get('type');
    var select = form.querySelector('#f-type');
    if (type && select && select.querySelector('option[value="' + type + '"]')) {
      select.value = type;
    }

    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var rules = [
      { id: 'f-name', err: 'e-name', check: function (el) { return el.value.trim() ? '' : 'お名前を入力してください。'; } },
      { id: 'f-email', err: 'e-email', check: function (el) {
        var v = el.value.trim();
        if (!v) return 'メールアドレスを入力してください。';
        if (!EMAIL_RE.test(v)) return 'メールアドレスの形式が正しくありません（例：name@example.com）。';
        return '';
      } },
      { id: 'f-message', err: 'e-message', check: function (el) { return el.value.trim() ? '' : 'お問い合わせ内容を入力してください。'; } },
      { id: 'f-agree', err: 'e-agree', check: function (el) { return el.checked ? '' : '個人情報の取り扱いへの同意が必要です。'; } }
    ];

    var validate = function (rule) {
      var el = document.getElementById(rule.id);
      var msg = rule.check(el);
      document.getElementById(rule.err).textContent = msg;
      el.setAttribute('aria-invalid', msg ? 'true' : 'false');
      return msg ? el : null;
    };

    rules.forEach(function (rule) {
      var el = document.getElementById(rule.id);
      el.addEventListener(el.type === 'checkbox' ? 'change' : 'blur', function () { validate(rule); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstBad = null;
      rules.forEach(function (rule) {
        var bad = validate(rule);
        if (bad && !firstBad) firstBad = bad;
      });
      var result = document.getElementById('form-result');
      if (firstBad) {
        result.hidden = true;
        firstBad.focus();
        return;
      }
      result.hidden = false;
      result.textContent = 'デモのため送信されません。（入力内容のチェックは正常に完了しました）';
      result.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }
})();
