# DOTOPIA（仮称）公式HP デモ ― 作業ルール

北海道中標津町のフェス「DOTOPIA（仮称）道東の楽園フェス」公式HPのデモ。
**1つのプロジェクトに2案（パターンA・パターンB）** を入れ、切り替えバーで見比べる。
**修正するときは毎回このファイルを先に読むこと。**

---

## 1. 共通のルール

### 技術
- 静的サイトのみ（HTML / CSS / JavaScript）。WordPress などの CMS、PHP、データベースは使わない。
- **Web には公開しない**（GitHub Pages なども使わない）。確認はローカルのプレビューサーバーで行う。
  - 例：`demo` フォルダで `python3 -m http.server 8000` → `http://localhost:8000/`
- すべての `<head>` に `<meta name="robots" content="noindex, nofollow">` を入れる（選択画面 `index.html` も）。
- スマホ表示を最優先（375px 幅で確認）し、PC（1440px 幅）でも崩れないようにする。
- パスワード・API キー・ログイン情報はファイルに書かない。
- 画像には必ず `alt` を付ける。

### A・B の分離
- A・B の CSS と JavaScript は混ぜない。それぞれのフォルダ内で完結させる。
- 共通で読み込んでよいのは `shared/` の **切り替えバー（switcher.css / switcher.js）** と **アーティスト情報（data/artists.js）** だけ。
- A・B はページのファイル名をそろえる：
  `index.html` `about.html` `artist.html` `program.html` `ticket.html` `access.html` `faq.html` `support.html` `contact.html`
- ヘッダー・フッターは各ページの HTML に直接書いてある（共通テンプレートの仕組みはない）。
  **メニューやフッターを直すときは、そのパターンの9ページすべてを同じように直す。**

### 切り替えバー（デモ確認用・本番では外す）
- `shared/switcher.css` と `shared/switcher.js` を A・B の全ページで読み込む。
- 画面左下に半透明で浮かぶ「A｜B」ボタン＋「選択画面へ」リンク。いま見ているパターン側を塗りつぶす。
- 押すと、もう一方のパターンの **同じファイル名のページ** の先頭へ移動。キーボードの A / B キーでも切り替え（入力欄にいるときは反応しない）。
- ボタンは 44px 以上。パターンB右下の「TICKET」ボタンと重ならない（左下に置く）。
- **本番公開時は、各ページの `<link ... shared/switcher.css>` と `<script ... shared/switcher.js>` の2行を削除する。**

### 文言のルール
- 企画概要書の文言（依頼書の「6. HPに載せる文言」）だけを使う。事実を作らない。
- 決まっていないこと（チケット料金、駐車場、シャトルバス、再入場、年齢制限、払い戻しなど）は
  「詳細は決まり次第お知らせします」と書く。
- 載せないもの：後援団体の名前、目標来場者数。
- 主な文言
  - 名称：DOTOPIA（仮称）／道東の楽園フェス
  - キャッチ：音楽・食・自然・人がつながる
  - タグライン：MUSIC × FOOD × NATURE × CULTURE ／ DOTO HOKKAIDO NAKASHIBETSU
  - 開催日：2027年7月10日（土）・11日（日） ※雨天決行・荒天中止
  - 時間：OPEN 10:00 ／ CLOSE 20:00（両日共通予定・変更の場合あり）
  - 会場：ドッグラン ワンパーク前広場（北海道標津郡中標津町俵橋362-12）
  - 主催：中標津音楽FES 実行委員会
  - コピーライト表記：© DOTOPIA 実行委員会

### アーティスト
- 情報は **`shared/data/artists.js` の1か所だけ** で管理。ここを書き換えると A・B のトップと ARTIST ページに反映される。
- 写真は `shared/images/artists/` に「番号_名前.jpg」（例 `01_MINMI.jpg`）で置く。`.webp` `.png` も自動で探す。
  写真がない場合は自動で「PHOTO COMING SOON」の仮画像になる。
- 表示は正方形（`object-fit: cover`、`object-position: center top`＝顔が切れにくい上寄せ）。
- CC ライセンスの写真を使う場合は artists.js の `credit` に「作者 / ライセンス」を書く（ARTIST ページに小さく表示される）。

### 協賛・企業版ふるさと納税（SUPPORT）
- 「協賛のご案内」と「企業版ふるさと納税のご案内」は **別ブロックに分け、混ぜない**。比較表（支払先／税の扱い／見返り／向いている企業）を入れる。
- **寄附した企業のロゴを協賛企業ロゴ一覧に並べない**（見返りにあたるため）。フッターの SPONSOR 枠は協賛企業だけ。
- 各ブロック下の「お問い合わせはこちら」ボタンは `contact.html?type=support` へ。フォームの種類が「協賛・企業版ふるさと納税」で選ばれた状態になる。

### 問い合わせフォーム（contact.html）
- HTML と JavaScript だけ。どこにも送信しない。送信ボタンで「デモのため送信されません」と表示。
- 項目：お名前（必須）／メールアドレス（必須・形式チェック）／お問い合わせの種類（一般／取材／出店／協賛・企業版ふるさと納税）／お問い合わせ内容（必須）／個人情報の取り扱いへの同意（必須チェック）。

### 写真・動画
- ファイル名の先頭に必ず「仮_」を付ける。横幅1920px以下、WebP、1枚300KB以下が目安。
- 使った素材はすべて `素材クレジット.md` に「ファイル名／素材サイト／作者名／元のURL／ライセンス／取得日」で記録。
- オレンジや黄緑が画面の大部分を占める写真は避ける。
- ロゴは `shared/images/仮_logo.png` を A・B 共通で使う（**現在は制作側で作った仮ロゴ。支給ロゴを同じファイル名で上書きすれば差し替わる**）。

### 色の禁止事項（A・B 共通）
- **オレンジ系と黄緑系の色は、文字・背景・ボタン・線のどこにも使わない。**（ロゴ画像の中の色は例外）

---

## 2. パターンA（白基調・落ち着いた情報重視）

- 参考：SWEET LOVE SHOWER 2026 チケットページ。**組み立て方だけ** を参考にし、コード・画像・ロゴ・文章・配色はコピーしない。
- 色
  | 用途 | 色 |
  |---|---|
  | 背景 | 白 `#FFFFFF` ／ 区切りの帯 `#F4F6F7` |
  | 文字 | 濃い紺 `#1A2733` |
  | メイン（見出し・メニュー） | 森の緑 `#1E4D3B` |
  | アクセント（リンク・小さな強調） | 空色 `#2A8FC7` |
  | ボタン・最重要の強調 | 赤 `#D9434B` |
- フォント：本文 Noto Sans JP、英字見出し Montserrat（Google Fonts）
- 見出し：英字の大見出し＋日本語の小見出し（例：`TICKETS` ／ 入場チケット）
- 構成の特徴
  - 上部にロゴとメニュー。スマホはハンバーガー。TICKET はメニュー内で目立たせ、券種リンク（DAY1／DAY2）がぶら下がる
  - 下層ページ上部にパンくずリスト（HOME ＞ TICKET）
  - 情報は表ではなく「太字ラベル＋短文＋箇条書き」を縦に積む。H2〜H5 で階層を分ける（SUPPORT の比較表だけは指示により表）
  - 券種はチケット型カード＋日付。購入ボタンは大きく（外部販売サイト想定、今は `#`・「販売開始前」）
  - 受付終了の表示見本（コメントで「表示見本」と明記）
  - フッター：スポンサーロゴ一覧（仮枠）、SNS アイコン、コピーライト
- トップ構成：キービジュアル → NEWS → ABOUT → ARTIST → PROGRAM → TICKET 案内 → ACCESS → SUPPORT → SPONSOR
- ファイル：`pattern-a/css/style.css` `pattern-a/js/main.js` `pattern-a/images/`

## 3. パターンB（動画で始まる・濃い色で迫力重視）

- 参考：LUCKY FES トップページ。**組み立て方と動きの種類だけ** を参考にし、コード・画像・動画・ロゴ・文章・配色はコピーしない。
- 色
  | 用途 | 色 |
  |---|---|
  | 背景（基調） | 濃い紺 `#0E1726` ／ セクション切り替え `#16233A` |
  | 文字 | 白 `#FFFFFF` ／ 補足 `#B8C2CF` |
  | メイン（見出しの線・リンク） | ターコイズ `#21B8C4` |
  | アクセント（TICKET ボタン・最重要） | ピンク寄りの赤 `#F0456A` |
- フォント：本文 Noto Sans JP、英字見出し Bebas Neue（Google Fonts）
- 見出し：英語を大きく、その下に日本語を小さく（例：`LINEUP` ／ ラインナップ）
- 構成の特徴
  - ローディング画面（ロゴのみ・約1.5秒で消える。JS が動かなくても CSS で自動的に消える）
  - ファーストビューは全画面動画（muted / autoplay / loop / playsinline / poster）＋半透明の紺を重ねる
    - `prefers-reduced-motion: reduce` の人には動画を止めて静止画
  - ロゴ左上、メニューはドロップダウングループ（ABOUT／GUIDE／ARTIST）＋単独リンク（TICKET／ACCESS）。スマホは全画面メニュー
  - 右下に常に浮かぶ「TICKET」ボタン（切り替えバーは左下なので重ならない）
  - NEWS 3件＋View More、LINEUP（DAY1／DAY2 ブロック）、AREA タイル、写真スライドショー＋AFTER MOVIE、SPONSOR ランク別仮枠
  - スクロールでふわっと現れる動き（IntersectionObserver＋CSS の transform/opacity のみ。軽く）
- トップ構成：ローディング → 動画FV → NEWS → ABOUT → LINEUP → PROGRAM → AREA → スライドショー＋AFTER MOVIE → TICKET → ACCESS → SUPPORT＋SPONSOR → フッター
- ファイル：`pattern-b/css/style.css` `pattern-b/js/main.js` `pattern-b/images/` `pattern-b/videos/仮_hero.mp4`

---

## 4. フォルダ構成

```
demo/
├─ index.html            … 最初に開く「A／B を選ぶ」画面
├─ CLAUDE.md             … このファイル
├─ 素材クレジット.md       … 写真・動画の出典記録
├─ shared/
│   ├─ switcher.css / switcher.js   … 切り替えバー（本番では外す）
│   ├─ data/artists.js              … アーティスト情報（1か所で管理）
│   └─ images/
│       ├─ 仮_logo.png              … ロゴ（仮。支給ロゴで上書き）
│       ├─ 仮_coming_soon.svg       … アーティスト写真がないときの仮画像
│       ├─ 仮_thumb_a.webp / 仮_thumb_b.webp … 選択画面の見本画像
│       └─ artists/                 … アーティスト写真（番号_名前.jpg）
├─ pattern-a/   index.html ほか8ページ, css/style.css, js/main.js, images/
└─ pattern-b/   index.html ほか8ページ, css/style.css, js/main.js, images/, videos/
```

---

## 5. 現在の状態（仮置きのもの）

- ロゴ：`shared/images/仮_logo.png` は制作側の仮ロゴ。
- アーティスト写真：全員未配置（「PHOTO COMING SOON」表示）。
- 写真・動画：Unsplash / Pexels のフリー素材（`素材クレジット.md`。作者名は要確認）。
- リンク先が `#` のもの：NEWS の各記事と View More、SNS アイコン、プライバシーポリシー、AFTER MOVIE、チケット購入ボタン（販売開始前）。
- NEWS の日付は仮（2026.12.10）。依頼書の例「出演アーティスト第1弾は近日発表」は、アーティストを掲載済みのため「第1弾を発表しました」にしている。
- Google マップは `https://www.google.com/maps?q=住所&output=embed` の埋め込み（APIキー不要）。

## 6. 確認方法

```
cd demo
python3 -m http.server 8000
```
ブラウザで `http://localhost:8000/` を開く（ファイルを直接ダブルクリックで開くと、切り替えバーのパス判定は動くが、
一部ブラウザで動画やフォントの挙動が変わるため、サーバー経由で確認する）。
