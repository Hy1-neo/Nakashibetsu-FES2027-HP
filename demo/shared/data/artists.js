/* ============================================================
   出演アーティスト情報（A・B 共通／ここだけを書き換える）
   ------------------------------------------------------------
   - 並び順＝表示順（順不同表記）
   - 写真は shared/images/artists/ に「番号_名前.jpg」で置く
     例）01_MINMI.jpg   ※.webp / .png でも可（自動で探す）
   - 本人の写真がなければ、image に書いた仮のイメージ写真（本人ではない）を「IMAGE」表示つきで出す
     → それもなければ「PHOTO COMING SOON」の仮画像を表示
   - 本人の写真を入れたら、その人の image は消してよい（本人の写真が優先される）
   - credit：CCライセンス等でクレジット表記が必要な写真のみ記入
   - day：出演日（今は DAY2 MAIN FESTIVAL の出演者として掲載）
   ============================================================ */
window.DOTOPIA_ARTISTS = [
  { no: '01', name: 'MINMI',            day: 2, credit: '', image: '仮_artist_01.webp' },
  { no: '02', name: 'MONGOL800',        day: 2, credit: '', image: '仮_artist_02.webp' },
  { no: '03', name: 'かりゆし58',        day: 2, credit: '', image: '仮_artist_03.webp' },
  { no: '04', name: 'ORANGE RANGE',     day: 2, credit: '', image: '仮_artist_04.webp' },
  { no: '05', name: 'しなこ',            day: 2, credit: '', image: '仮_artist_05.webp' },
  { no: '06', name: 'KOGYARU',          day: 2, credit: '', image: '仮_artist_06.webp' },
  { no: '07', name: '竹下☆ぱらだいす',   day: 2, credit: '', image: '仮_artist_07.webp' }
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
    if (artist.image) list.push(BASE + encodeURIComponent(artist.image));
    img.alt = artist.name + ' のアーティスト写真';
    img.onerror = function () {
      i += 1;
      if (i < list.length) {
        if (artist.image && i === list.length - 1) {
          /* 仮のイメージ写真（本人ではない）を使うとき */
          img.alt = artist.name + '（イメージ写真・ご本人ではありません）';
          img.setAttribute('data-sample', 'true');
        }
        img.src = list[i];
      } else {
        img.removeAttribute('data-sample');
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
