# アニメーションWebPの直接撮影

リポジトリ直下から実行する。既存の撮影用Dockerイメージ `lgtm-gifs-ruby:local` と、ホスト側にPython 3.9〜3.13を用意する。初回はWebP専用のフォルダにPillowを入れる。

```sh
python3 -m pip install --only-binary=:all: --target generator/webp-packages Pillow==11.3.0
```

## 撮影

```sh
generator/bin/gif-flow webp -- w1B_tapioca
generator/bin/gif-flow webp --quality 60 -- w1B_tapioca
```

- 既定の品質は [webp.json](webp.json) の `quality` で変更する。0〜100の整数で、大きいほど高画質。100も非可逆圧縮。実行時の `--quality` はその回のみ優先する。
- 各作品の `capture.json` の幅・高さ・FPS・開始時刻・終了時刻を使う。GIF用の色数とディザリングは使わない。
- ブラウザで撮影したPNGから無限ループのWebPを生成する。連続する同一画像は、合計表示時間を維持して結合されることがある。
- 保存先は `generator/staging-webp/<作品名>/<版ID>.webp`。作品ファイルと出力が同じなら同じ版IDになる。撮影結果はGit管理外で、掲載処理は行わない。
