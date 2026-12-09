/* ==========================================================================
   DOTOPIA（仮称）公式HP デモ ― パターンA
   - スマホのハンバーガーメニュー
   - 出演アーティスト一覧の表示（shared/data/artists.js から）
   - ページトップボタン
   - 問い合わせフォームの入力チェック（送信はしない）
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- ハンバーガーメニュー ---------- */
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('gnav');
  if (btn && nav) {
    var setOpen = function (open) {
      btn.setAttribute('aria-expanded', String(open));
      btn.querySelector('.menu-btn__label').textContent = open ? 'CLOSE' : 'MENU';
      nav.classList.toggle('is-open', open);
      document.body.classList.toggle('menu-open', open);
    };
    btn.addEventListener('click', function () {
      setOpen(btn.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        btn.focus();
      }
    });
    window.matchMedia('(min-width: 1080px)').addEventListener('change', function (mq) {
      if (mq.matches) setOpen(false);
    });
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
