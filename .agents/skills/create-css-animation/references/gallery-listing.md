# ギャラリー登録と作業ブランチのpush

この手順の完了は、検証済みGIFと `index.html` の変更を作業ブランチにコミットし、そのブランチをpushしてリモートに反映されたことを確認した時点とする。`main` へのマージと公開は別手順で扱う。

## index.htmlへの登録

1. ユーザーが掲載を承認した版の検証済みGIFを使う。保存名は [制作番号とファイル名](naming.md) に従う。
2. `index.html` の `section.gif-gallery` に、既存の `.gif-gallery-item` ボタンと同じ構造で1作品につき1件登録する。`type="button"`、`aria-describedby="gif-copy-description"`、`.gif-gallery-image`、`.gif-gallery-title` を使う。
3. `img` の `src` は `./images/gifs/<作品名>.gif` とし、実ファイルと大文字・小文字まで一致させる。`alt` に絵と動きの内容を書き、`width` と `height` はGIFの実寸を記入する。既存の `gif-gallery.js` が `img.src` から絶対URLをコピーするため、コピー専用URLの追加は不要。

## ローカル検証とpush

1. 作業ブランチのページをローカルHTTPサーバーで開き、新しいカードでGIFが表示・再生されることを確認する。カードからコピーした絶対URLを別タブで開き、`200` と `Content-Type: image/gif` で同じGIFが返ることを確認する。サブパスで配信する場合はローカルでも同じ形式のパスで確認する。ローカルでコピーしたURLは検証用に使う。
2. 作業ブランチ名、制作番号、差分を確認する。対象のアニメーション、GIFと `index.html` の該当する変更を含め、無関係な差分を除いてコミットする。
3. 作業ブランチを対象リモートへ `git push` する。リモートの同名ブランチの先端コミットが手元と一致することを確認し、ブランチ名、コミット、確認結果を報告する。
