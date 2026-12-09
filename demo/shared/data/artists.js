/* ============================================================
   出演アーティスト情報（A・B 共通／ここだけを書き換える）
   ------------------------------------------------------------
   - 並び順＝表示順（順不同表記）
   - 写真は shared/images/artists/ に「番号_名前.jpg」で置く
     例）01_MINMI.jpg   ※.webp / .png でも可（自動で探す）
   - 写真がなければ「PHOTO COMING SOON」の仮画像を表示
   - credit：CCライセンス等でクレジット表記が必要な写真のみ記入
   - day：出演日（今は DAY2 MAIN FESTIVAL の出演者として掲載）
   ============================================================ */
window.DOTOPIA_ARTISTS = [
  { no: '01', name: 'MINMI',            day: 2, credit: '' },
  { no: '02', name: 'MONGOL800',        day: 2, credit: '' },
  { no: '03', name: 'かりゆし58',        day: 2, credit: '' },
  { no: '04', name: 'ORANGE RANGE',     day: 2, credit: '' },
  { no: '05', name: 'しなこ',            day: 2, credit: '' },
  { no: '06', name: 'KOGYARU',          day: 2, credit: '' },
  { no: '07', name: '竹下☆ぱらだいす',   day: 2, credit: '' }
];

/* 写真の読み込み補助（表示の作り方は A・B それぞれの main.js が担当） */
window.DOTOPIA_ARTIST_PHOTO = (function () {
  var BASE = '../shared/images/artists/';
  var EXTS = ['jpg', 'webp', 'png', 'jpeg'];
  var PLACEHOLDER = '../shared/images/仮_coming_soon.svg';

  function candidates(artist) {
    return EXTS.map(function (ext) {
      return BASE + encodeURIComponent(artist.no + '_' + artist.name) + '.' + ext;
    });
  }

  /* img 要素に写真を設定。見つからなければ次の拡張子 → 最後に仮画像 */
  function attach(img, artist) {
    var list = candidates(artist);
    var i = 0;
    img.alt = artist.name + ' のアーティスト写真';
    img.onerror = function () {
      i += 1;
      if (i < list.length) {
        img.src = list[i];
      } else {
        img.onerror = null;
        img.src = PLACEHOLDER;
        img.alt = artist.name + '（写真準備中）';
        img.setAttribute('data-placeholder', 'true');
      }
    };
    img.src = list[0];
  }

  return { attach: attach, placeholder: PLACEHOLDER };
})();
