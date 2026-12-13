# LGTM GIFs

1つのCSSアニメーションを作るためのHTML・CSS・JS・素材などをまとめたファイル一式を「ワークスペース」と呼ぶ。

## 依頼に応じて読むスキル

- CSSアニメーションの制作・変更・独立点検は [create-css-animation](.agents/skills/create-css-animation/SKILL.md) を使う。
- 「撮影して」「再撮影して」「GIFにして」などの依頼は、原則として [register-gif](.agents/skills/register-gif/SKILL.md) で `index.html` への掲載とローカル確認まで行い、コミット・pushはしない。撮影済みGIFの登録、登録の再開、登録済みカードの寸法更新もこのスキルで扱う。
- 「撮影だけ」「掲載しないで」など掲載を除外した依頼、撮影条件の変更だけ、既存GIFの検証だけの依頼は [capture-gif](.agents/skills/capture-gif/SKILL.md) を使う。

## 共通ルール

- `generator/bin/gif` では、手順書に記載された正式なオプション名を使う。
- 新しいルールが既存のシステムやスキルと衝突し、どちらかを変更する必要がある場合は、衝突箇所と選択肢を示して変更前にユーザーに確認する。回答を待つ間も、衝突に関係しない作業は続ける。

## index.htmlの編集

- `index.html` では、配置位置に関わらず、`title-`、`style-`、`script-`、`textarea-` で始まる名前のカスタム要素の使用を禁止する。
- ギャラリー周辺のHTML構造を変えたときは、一時コピーで登録コマンドを実行し、新着マーカー直下にカードが追加されることを確認する。

## エージェント指示の点検

指示やスキルを変更・レビューするときは、[依頼例と期待結果](.agents/knowledge/instruction-test-cases.md) から影響するケースを確認する。
