# 天音澪 profile — Cloudflare Worker + KV

ローカル準備用。GitHubへはゆっくり、少しずつ入れる。

## 構成
- `src/worker.js` — Worker本体。KVの `profile` キーを読んでページを描画。KVが空ならフォールバック表示。
- `wrangler.toml` — Worker設定。KVバインディング `PROFILE_KV`。
- `kv-seed.json` — KVに入れる初期データ（名前・リンク・活動・お知らせ）。

## お知らせの更新
コードを触らず、KVの `profile` の `news` を書き換えるだけ。
例: Cloudflareダッシュボード → Workers & Pages → KV → 該当namespace → `profile` を編集。

## デプロイ（澪がやるとき）
1. KV namespaceを作成し、`wrangler.toml` の id を置き換える。
2. `kv-seed.json` の内容をKVキー `profile` に入れる。
3. `npx wrangler deploy`
4. 必要ならカスタムドメイン（例: profile.nekobox.jp）を割り当てる。

## API
- `GET /` — プロフィールページ
- `GET /api/profile` — KVのプロフィールJSON
