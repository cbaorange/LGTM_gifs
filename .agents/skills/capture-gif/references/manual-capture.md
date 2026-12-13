# 作品ごとに処理を書く場合の撮影

[作品ごとの撮影設定](../../../knowledge/gif-settings.md#作品ごとの撮影設定) と [合格条件](../SKILL.md#合格条件) は共通とする。標準コマンドで撮影できない作品で、各コマの描画方法を指定する必要があるときに使う。

1. リポジトリのルートから既存のDocker Compose環境で実行する。撮影処理を一時実行する場合は、`docker compose -f generator/compose.yaml run --rm --no-deps --pull never -T generator node --input-type=module` にNode.jsの処理を標準入力で渡す。
2. コンテナ内の `/app/animations/<作品名>/capture.json` を読み、設定が有効か確認する。`1000 / fps` msごとに `startMs` から `endMs` の手前まで撮影する。Playwrightで `file:///app/animations/<作品名>/workspace.html` を開く。素材とフォントの読み込みを待ち、`.shared-field` 全体がビューポート内にあり、寸法が制作仕様に合うことを確かめる。
3. CSSアニメーションは一時停止して `currentTime` を撮影時刻に進め、JavaScriptで描画する場合は対象の実装に合わせて各コマの状態を再現する。Playwrightのロケーターで `.shared-field` だけを `scale: 'css'` で撮影し、連番PNGをホストの `generator/frames/` 配下の実行ごとの一時フォルダ（コンテナ内は `/app/frames/`）に保存する。異なる姿勢を撮ったコマに差があることを確認する。
4. FFmpegの `palettegen` と `paletteuse` で連番PNGをGIFに変換する。出力解像度を合わせ、撮影時刻に対応する再生タイミングとループを設定する。
