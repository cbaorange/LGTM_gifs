# GIFの共通設定

## セットアップ

[generator/bin/gif](../../generator/bin/gif) は、Docker内で [capture_and_register_gif.rb](../../generator/scripts/capture_and_register_gif.rb) を実行する。

既存の撮影イメージ `lgtm-gifs-generator:local` がある環境で、初回に `generator/bin/gif setup` を実行する。Rubyの版は [共通Dockerfile](../../generator/Dockerfile.ruby) で固定する。版を更新したときは `setup` を再実行する。

## 作品ごとの撮影設定

撮影条件は `animations/<作品名>/capture.json` に保存する。設定ファイルがなければ [テンプレート](../../animations/template/capture.json) をコピーし、初回の撮影前に `null` を作品の条件に置き換える。

- `width` と `height` は出力GIFの幅・高さ（px、正の整数）。
- `fps` はフレームレート（`0 < fps ≤ 100`）。
- `startMs` と `endMs` は作品のタイムライン上の撮影開始・終了時刻（ms）。開始を含み、終了を含めない。開始は0以上で、終了より前にする。撮影区間には少なくとも2コマ必要。

再撮影では保存済みの設定を使う。撮影条件の変更依頼がある場合は、対象作品の設定ファイルを更新してから撮影する。
