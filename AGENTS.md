# LGTM GIFs

`animations/<作品名>/` にまとめた1作品分のファイル一式を「ワークスペース」と呼ぶ。

- CSSアニメーションの制作・変更前に [制作・命名規則](.agents/knowledge/workspace.md) を読む。
- 制作・変更後（撮影不要の指定を除く）、撮影・再撮影・設定変更には [capture-gif](.agents/skills/capture-gif/SKILL.md) を使う。
- 「合格」「掲載して」、差し替え・掲載再開・再計測には [publish-gif](.agents/skills/publish-gif/SKILL.md) を使う。撮影から掲載まで明示されたら両方を順に行う。

## GIF操作

- 作品名は既存のディレクトリ名をそのまま使う。対象作品・版が曖昧なら確認する。コミット・pushは明示された操作のみ行う。
- リポジトリ直下で [gif-flow](generator/bin/gif-flow) を使う（Python 3.7以上、Docker）。初回と [Rubyのバージョン](generator/Dockerfile.ruby) 変更時は `lgtm-gifs-generator:local` を用意し、`generator/bin/gif-flow setup` を実行する。

## 再発防止

⛑️ は過去の失敗に基づく再発防止ルール。記録やユーザーの説明を根拠に自動で付け、移動・統合でも残す。削除・緩和の前に対象と変更案を示してユーザーに確認する。

- ⛑️ `index.html` 全体で、`title-`、`style-`、`script-`、`textarea-` で始まるカスタム要素を使わない。
