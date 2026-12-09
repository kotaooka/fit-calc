# 開発者向け情報（fit-calc）

利用者向けの説明は [README.md](../README.md) にあります。

## ファイル構成

```
index.html             画面（スタイルを含む）。解説は docs/explanation.md から埋め込む
en/index.html          英語版の画面。tools/make-en.js が index.html・i18n/en.json・i18n/explanation.en.html から作る（手で直さない）
i18n/en.json           英語の訳（日本語の文 → 英語の文の辞書）
i18n/explanation.en.html 英語版の「解説」タブ。tools/build.py が docs/explanation.en.md から作る（手で直さない）
js/i18n.js             画面の文を <html lang> に合わせて訳す I18N.t()。{0} などに値を差し込む
js/i18n-en.js          英語の辞書（window.I18N_EN）。tools/make-en.js が作る（手で直さない）
js/fit.js              計算（ISO 286 の表と公差域、はめあい、ISO 965-1 の表とねじの寸法・はめあい、膜厚の効き）。Node でも読み込み可
js/app.js              画面処理（公差域の図、膜厚とすきまのグラフ、組み合わせ一覧、結果の表示、テーマ、入力の保存、Service Worker の登録）
sw.js                  オフライン用のキャッシュ処理（Service Worker）
manifest.webmanifest   アプリとして追加するための設定
en/manifest.webmanifest 英語版をアプリとして追加するための設定。tools/make-en.js が manifest.webmanifest と i18n/en.json から作る（手で直さない）
og.png / og-en.png     SNS 共有用の画像（tools/make_og.py で作る。英語は --en）
README.en.md           英語の README
icons/                 アプリアイコン（tools/make_icons.py で作る）
docs/explanation.md    「解説」タブの原稿（英語は docs/explanation.en.md）
docs/screenshots/      README 用のスクリーンショット（tools/screenshots.py で撮る）
tools/build.py         解説を index.html に埋め込み、英語の解説を i18n/explanation.en.html に書き出す
tools/make-en.js       英語版（en/index.html・en/manifest.webmanifest・js/i18n-en.js）を作る
tools/i18n-scan.js     JS の文字列から日本語の文を拾う（テストで使う）
tools/check-en.js      英語版の画面の確認（Playwright）
tests/test.js          検算テスト
.github/workflows/     push 時の自動テスト
docs/development.md    この文書
```

## 更新して公開するとき

- 解説を直すときは `docs/explanation.md` を編集し、`python tools/build.py`（`pip install markdown`）で index.html に埋め込んでください。埋め込み忘れは CI で検出します
- GitHub Pages は main ブランチのルートを公開しています

## 英語版

- 英語版は `en/`（`https://kotaooka.github.io/fit-calc/en/`）。入力の保存（`fit-calc-inputs`）と表示切替の保存キーは日本語版と共通
- 画面の文を変えたら、`i18n/en.json` に訳を足して `node tools/make-en.js` を実行する。訳が無い文があると、一覧を出して終了コード 1 で止まる
- `manifest.webmanifest` の name・short_name・description を変えたときも `node tools/make-en.js` を実行する。英語版の `en/manifest.webmanifest`（`lang` は `en`、`id`・`start_url`・`scope` は `./`、アイコンは `../icons/…`）を作り直し、英語版の `<link rel="manifest">` はそれを指す
- `js/` の画面の文は `tr('日本語の文')`（`js/fit.js` の中は `t()`）で囲む。値は `tr('{0}に組むおねじ', x)` のように `{0}` で差し込む（テンプレート文字列に日本語を直接書かない）。`js/fit.js` は Node では日本語のまま返す
- 英語は数値と単位の間を空け（`25 mm`）、生成のときに改行しない空白（U+00A0）に置き換える。英語の数値には桁区切りを入れない
- 解説を直したら、`docs/explanation.en.md` も同じように直して `python tools/build.py` と `node tools/make-en.js` を実行する
- `node tests/test.js` が、訳の漏れ・使っていない訳・生成したファイルの食い違い・英語版に残った日本語・`{0}` の不一致を確かめる
- 画面の動作は `node tools/check-en.js`（Playwright）で確かめる。日本語版と英語版に同じ入力を入れて数値が一致すること、全部の選択肢・図の種類・不正な入力・ボタン・コピーした文のあとで英語版に日本語が残らないこと、言語のリンク、最初の表示（下の「最初の表示」）が既定の入力の結果と同じこと、JS を 400 ms 遅らせても開いた直後の CLS が 0.1 以下のこと

## テスト

```
node tests/test.js    # 不一致があれば終了コード 1
```

## 実装のメモ

- **最初の表示**：公開中のページでは JS が約 0.5 秒遅れて届くので、後から中身が入ると画面がずれる（CLS）。`index.html` の `#fKpi`・`#fMsgs`・`#fRes`・`#fListTitle` には既定の入力（25 mm・H7/g6・軸の膜厚 10〜20 µm）の結果をそのまま書いておき、JS は同じ中身で置き換える。図（`#fZone`・`#fSweepFig`・`#fListFig`・`#howtoFig`）は空のあいだ SVG の viewBox と同じ比の `aspect-ratio` で場所を取る（図が幅 480 px 未満で狭い図に切り替えるのに合わせ、`@media` で比を変える。`#fListFig` の比は既定の入力の行数のもの）。計算・既定の入力・結果の文を変えたら、この中身も書き直して `i18n/en.json` の訳をそろえる（`tools/check-en.js` が食い違いを見つける）
- **単位**：寸法は mm、寸法許容差・すきま・膜厚は µm。すきまは直径で、正がすきま、負がしめしろ（干渉）
- **ISO 286 の区分**：細分 25 区分（`B`）で持ち、IT・d〜p などの主区分 13 区分の表は `fine()` で細分に広げる。境目の値は下の区分に入る（10 mm は 6〜10）
- **穴の寸法許容差**：C〜H は EI = −es。K・M・N は 8 級以下で ES = −ei + Δ（N は 9 級以上で 0、3 mm 以下は −4）。P〜U は 7 級以下で ES = −ei + Δ、8 級以上で −ei。J は表 `J_ES`
- **軸 j・k**：j は 5・6 級と 7 級で ei が違い、8 級は 3 mm 以下だけ。k の ei は IT4〜IT7 で正、それ以外は 0
- **ねじの表**：ISO 965-1 の表 1〜5 をそのまま持つ（式から計算して丸めると、M10 の TD2 などで表と合わないため）。有効径の公差は呼び径の区分（1.5〜355 mm の 8 区分）とピッチで引き、表にない組み合わせは誤りとして返す
- **膜厚の効き**：平行部 2t、ねじの有効径 4t、ねじの外径・内径 2t（`factor`）。最小すきまは両方の膜厚が最大、最大すきまは両方が最小の組み合わせ
- **ねじとナットの断面**（`drawThrShape`）：mm 座標で ISO 68-1 の基準山形（おねじの頂 3H/8・谷 d3、めねじの頂 D1・谷 D）を作り、有効径の寸法許容差の半分だけ半径方向にずらす。膜厚は輪郭に幅 2t の線を引いて内側の半分を本体の塗りで隠す（法線方向に t 太る）。重なりは、膜厚込みのボルトの形をマスクにして、膜厚込みのナットを赤で塗る。拡大図は同じ図形を一様に拡大して描くので、形はゆがまない
- **入力の保存**：localStorage のキー `fit-calc-inputs`。読み書きはすべて try/catch で囲み、保存できない環境でも動きます
- **テーマ**：QC Workbench の全ツールで共通のキー `qc-workbench-theme`

## ツールの使い方

### `tools/screenshots.py`

- README 用のスクリーンショットを撮り直す（docs/screenshots/ に保存）

```
pip install playwright pillow && python -m playwright install chromium
npm pack @fontsource/biz-udpgothic @fontsource/ibm-plex-mono  → 展開したフォルダを FONT_DIR に置く
python tools/screenshots.py [FONT_DIR]     # 英語版の en-*.png も撮る
```

- Python は 3.11 以上
- スクリプトが一時的な HTTP サーバーを自分で立ててページを開く（`http.server` を別に起動しなくてよい）
- 画面と同じ字体（BIZ UDPGothic・IBM Plex Mono）で撮るため、Google Fonts への要求を FONT_DIR のフォントで返す
- og.png はこのスクリプトでは作らない（下の `tools/make_og.py`）

### `tools/make_og.py`

- SNS 共有用の og.png（1200×630、地の色 #1d5c96）をリポジトリのルートに作る。左にツール名・説明・規格や手法の札、右にツールの中身が分かる図を描く（画面のスクリーンショットは使わない）
- ツール名・説明・札を変えたら作り直す。変えるのはファイルの上の「ツールごとに変えるところ」だけ

```
python tools/make_og.py [TTF のフォルダ]          # og.png
python tools/make_og.py --en [TTF のフォルダ]     # og-en.png
```

- 字体は BIZ UDPゴシックの TTF（`BIZUDPGothic-Regular.ttf`・`BIZUDPGothic-Bold.ttf`、Google Fonts の `ofl/bizudpgothic`）。置いたフォルダを引数で指定する。Windows に入っていれば指定は要らない

## コードの根拠（規格・資料）

コードの各所が依っている規格・表・資料です。`` の中は、その根拠を使っている宣言です。

### `js/fit.js`

- `(function (root) {`：はめあい（ISO 286 / JIS B 0401）とメートルねじ（ISO 965-1 / JIS B 0209-1）の計算。Node でも読み込み可
- `const B = [0, 3, 6, 10, 14, 18, 24, 30, 40, 50, 65, 80, 100, 120, 140,`：================= ISO 286 =================
- `const T_FD = {`：================= ISO 965-1 =================
- `const T_FD = {`：表 1：基礎となる寸法許容差 [µm]（ピッチごと）。e・f・g は es（負）、G は EI（正）
- `const T_TD1 = {`：表 2：めねじの内径の公差 TD1 [µm]（4〜8 級）
- `const T_TD = {`：表 3：おねじの外径の公差 Td [µm]（4 / 6 / 8 級）
- `const D_RANGES = [[1.5, 2.8], [2.8, 5.6], [5.6, 11.2], [11.2, 22.4], [`：表 4・5：有効径の公差。呼び径の区分ごと、ピッチごと。めねじ TD2（4〜8 級）、おねじ Td2（3〜9 級）
- `const COARSE = [[1.6, 0.35], [2, 0.4], [2.5, 0.45], [3, 0.5], [3.5, 0.`：選べるねじ（ISO 261 / JIS B 0205 の並目と、よく使う細目）
- `const THREAD_REC = {`：JIS B 0209-1（ISO 965-1）の推奨公差域クラス。精度の区分 × はめあい長さ（S / N / L の順）
- `const major = { cmin: I.EI - E.es - 2 * ti1 - 2 * te1 };`：外径（おねじの山とめねじの谷）：めねじの谷径の最小は d + EI（ISO 965 では最大を定めない）
