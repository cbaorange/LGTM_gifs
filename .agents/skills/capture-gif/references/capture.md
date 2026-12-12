# 撮影とGIF生成

## 作品ごとの撮影設定

共通のDockerfileとComposeを使い、撮影条件は `animations/<作品名>/capture.json` に保存する。設定ファイルがなければ [テンプレート](../../../../animations/template/capture.json) をコピーし、初回の撮影前に `null` を作品の条件に置き換える。

- `width` と `height` は出力GIFの幅・高さ（px、正の整数）。
- `fps` はフレームレート（正の数）。
- `startMs` と `endMs` は作品のタイムライン上の撮影開始・終了時刻（ms）。開始を含み、終了を含めない。開始は0以上で、終了より前にする。

再撮影では保存済みの設定を使う。撮影条件の変更依頼がある場合は、対象作品の設定ファイルを更新してから撮影する。

## 撮影と変換

1. リポジトリのルートから既存のDocker Compose環境で実行する。撮影処理を一時実行する場合は、`docker compose -f generator/compose.yaml run --rm --no-deps --pull never -T generator node --input-type=module` にNode.jsの処理を標準入力で渡す。
2. コンテナ内の `/app/animations/<作品名>/capture.json` を読み、設定が有効か確認する。`1000 / fps` msごとに `startMs` から `endMs` の手前まで撮影する。Playwrightで `file:///app/animations/<作品名>/workspace.html` を開く。素材とフォントの読み込みを待ち、`.shared-field` 全体がビューポート内にあり、寸法が制作仕様に合うことを確かめる。
3. CSSアニメーションは一時停止して `currentTime` を撮影時刻に進め、JavaScriptで描画する場合は対象の実装に合わせて各コマの状態を再現する。Playwrightのロケーターで `.shared-field` だけを `scale: 'css'` で撮影し、連番PNGをホストの `generator/frames/` 配下の実行ごとの一時フォルダ（コンテナ内は `/app/frames/`）に保存する。異なる姿勢を撮ったコマに差があることを確認する。
4. FFmpegの `palettegen` と `paletteuse` で連番PNGをGIFに変換する。出力解像度を合わせ、撮影時刻に対応する再生タイミングとループを設定する。

## 検証と保存

合格条件は次の4項目とする。

- **形式**　`ffprobe` でGIF形式を確認する。
- **解像度**　`ffprobe` で幅・高さが出力設定と一致することを確認する。
- **フレームレート**　`ffprobe` のフレームの時刻や表示時間を使い、設定したフレームレートに合っていることを確認する。GIFの表示時間は10 ms刻みなので、端数がある場合は丸めを考慮する。
- **ループ再生**　出力したGIFをブラウザで開き、1周後に先頭から再生を繰り返すことを確認する。ループの判定は繰り返すことの確認までとする。

合格したGIFを `images/gifs/`（コンテナ内は `/app/images/`）に保存する。新作の保存名は [制作番号とファイル名](../../create-css-animation/references/naming.md) に従う。
