# LGTM GIFs

1つのCSSアニメーションを作るためのHTML・CSS・JS・素材などをまとめたファイル一式を「ワークスペース」と呼ぶ。

- CSSアニメーションの制作・変更・独立点検は [create-css-animation スキル](.agents/skills/create-css-animation/SKILL.md) を読む。
- GIFの撮影・生成は [capture-gif スキル](.agents/skills/capture-gif/SKILL.md) を読む。
- 撮影から `index.html` への登録までを一括で行う場合や、登録だけを行う場合は [ギャラリー登録と作業ブランチのpush](.agents/skills/create-css-animation/references/gallery-listing.md) を読む。

新しいルールが既存のシステムやスキルと衝突し、どちらかを変更する必要がある場合は、衝突箇所と選択肢を示して変更前にユーザーに確認する。回答を待つ間も、衝突に関係しない作業は続ける。

## GIFのギャラリー登録

- `generator/bin/gif` では、`--title` や `--alt` など手順書に記載された正式なオプション名を使う。表示名を `--help` にする場合は `--title '--help'` と指定する。
- `index.html` では、配置位置に関わらず、`title-`、`style-`、`script-`、`textarea-` で始まる名前のカスタム要素の使用を禁止する。
- ギャラリー周辺のHTML構造を変えたときは、一時コピーで登録コマンドを実行し、新着マーカー直下にカードが追加されることを確認する。
