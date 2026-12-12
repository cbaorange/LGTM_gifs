# 撮影とGIF生成

## 作品ごとの撮影設定

撮影条件は `animations/<作品名>/capture.json` に保存する。設定ファイルがなければ [テンプレート](../../../../animations/template/capture.json) をコピーし、初回の撮影前に `null` を作品の条件に置き換える。

- `width` と `height` は出力GIFの幅・高さ（px、正の整数）。
- `fps` はフレームレート（`0 < fps ≤ 100`）。
- `startMs` と `endMs` は作品のタイムライン上の撮影開始・終了時刻（ms）。開始を含み、終了を含めない。開始は0以上で、終了より前にする。

再撮影では保存済みの設定を使う。撮影条件の変更依頼がある場合は、対象作品の設定ファイルを更新してから撮影する。

## コマンド

[generator/bin/gif](../../../../generator/bin/gif) は、Docker内で [capture_and_register_gif.rb](../../../../generator/scripts/capture_and_register_gif.rb) を実行する。

既存の撮影イメージ `lgtm-gifs-generator:local` がある環境で、初回に `generator/bin/gif setup` を実行する。Rubyの版は [共通Dockerfile](../../../../generator/Dockerfile.ruby) で固定する。版を更新したときは `setup` を再実行する。

- 撮影とGIF生成は `generator/bin/gif capture <作品名>` を使う。
- 承認済みの版をGIF化してそのままギャラリーへ登録するときは [登録手順](../../create-css-animation/references/gallery-listing.md) の `capture-and-register` を使う。
- 既存GIFの差し替えが承認されている場合は、撮影コマンドに `--replace` を付ける。
- 作品固有のJavaScriptで各コマの描画を制御する場合は、[手動撮影の手順](manual-capture.md) を使う。

## 検証と保存

合格条件は次の4項目とする。

- **形式**　`ffprobe` でGIF形式を確認する。
- **解像度**　`ffprobe` で幅・高さが出力設定と一致することを確認する。
- **フレームレート**　`ffprobe` のフレームの時刻や表示時間を使い、設定したフレームレートに合っていることを確認する。撮影区間から求めたコマ数も照合する。GIFの表示時間は10 ms刻みなので、端数がある場合は丸めを考慮する。
- **ループ再生**　ブラウザでGIFを読み込み、アニメーションの繰り返し設定を確認する。実際の再生は登録後のローカル確認でも見る。

合格したGIFを `images/gifs/`（コンテナ内は `/app/images/`）に保存する。新作の保存名は [制作番号とファイル名](../../create-css-animation/references/naming.md) に従う。
