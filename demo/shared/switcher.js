/* ============================================================
   A/B 切り替えバー（デモ確認用）
   - いま見ているパターンを塗りつぶし表示
   - もう一方のパターンの「同じファイル名のページ」へ移動
   - キーボードの A / B キーでも切り替え（入力中は反応しない）
   ※本番公開時は、各ページからこのJSと switcher.css の読み込みを削除する
   ============================================================ */
(function () {
  'use strict';

  var path = location.pathname;
  var match = path.match(/\/pattern-(a|b)\/([^\/]*)$/i);
  if (!match) return;

  var current = match[1].toLowerCase();
  var page = match[2] || 'index.html';
  // クエリ（?type=support など）は引き継がず、ページの先頭へ移動する
  function urlFor(p) { return '../pattern-' + p + '/' + page; }

  function build() {
    var bar = document.createElement('nav');
    bar.className = 'abswitch';
    bar.setAttribute('aria-label', 'デモのパターン切り替え');

    var group = document.createElement('div');
    group.className = 'abswitch__group';

    ['a', 'b'].forEach(function (p) {
      var el;
      if (p === current) {
        el = document.createElement('span');
        el.className = 'abswitch__btn is-current';
        el.setAttribute('aria-current', 'page');
        el.title = 'いま見ているパターン';
      } else {
        el = document.createElement('a');
        el.className = 'abswitch__btn';
        el.href = urlFor(p);
        el.title = 'パターン' + p.toUpperCase() + ' の同じページへ（キーボード: ' + p.toUpperCase() + '）';
      }
      el.textContent = p.toUpperCase();
      el.setAttribute('aria-label', 'パターン' + p.toUpperCase());
      group.appendChild(el);
    });

    var home = document.createElement('a');
    home.className = 'abswitch__home';
    home.href = '../index.html';
    home.textContent = '選択画面へ';

    bar.appendChild(group);
    bar.appendChild(home);
    document.body.appendChild(bar);
  }

  function isTyping(target) {
    if (!target) return false;
    var tag = (target.tagName || '').toLowerCase();
    return tag === 'input' || tag === 'textarea' || tag === 'select' || target.isContentEditable;
  }

  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
    if (isTyping(e.target) || isTyping(document.activeElement)) return;
    var k = (e.key || '').toLowerCase();
    if ((k === 'a' || k === 'b') && k !== current) {
      location.href = urlFor(k);
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }
})();
