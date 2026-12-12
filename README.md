# wakana-portfolio-dtp

IDEC株式会社の二次面接（インハウスデザイナー職）向けのポートフォリオです。
既存サイト（wakana-portfolio / https://wakana-portfolio.vercel.app）とは完全に別のプロジェクトで、
既存リポジトリのファイル・設定には一切依存していません。
既存サイトの画像は、必要なものだけを `src/assets/works/` に複製（WebP化）して使っています。

## 技術構成

- Vite 6 + React 18 + TypeScript
- React Router 7（`/` と `/works/:slug`）
- Tailwind CSS 4
- 依存パッケージは最小限（既存サイトのUIライブラリ類は持ち込んでいません）

## 開発

```bash
npm install
npm run dev      # 開発サーバー
npm run build    # 型チェック + 本番ビルド（dist/）
npm run preview  # ビルド結果の確認
```

## 作品・プロフィールの編集

- 作品：`src/data/works.ts`
- プロフィール・業務対応表：`src/data/profile.ts`

作品データのルール：

- **値が `null` の項目は「要確認」**。公開表示では非表示になります。推測で埋めないでください。
- `type` で区分を表します：`inhouse`（実績・インハウス）／`client`（実績・受託）／`work`（実績・区分未確認）／`personal`（自主制作）／`unknown`（実績か自主制作か未確認）。
  `unknown` は公開表示でバッジが出ないため、**面接前に必ず確定**してください。
- `published: false` の作品は表示されません（チラシ、EC用商品画像、製品カタログ、製品パンフレットの枠）。素材を追加したら `true` にします。
- `reviewNotes` は本人確認用のメモです。

## レビュー表示

URL の末尾に `?review` を付けると、要確認の項目・非公開の枠・確認メモが表示されます（`?review=0` で解除）。

- 例：`http://localhost:5173/?review`

## Wix画像のローカル化

旧ポートフォリオ（Wix）の画像3点（除菌スプレーLP、オンライン研修LP、新商品訴求画像）は、
現在 Wix の画像URLを直接参照しています。Wixサイトを削除すると表示されなくなるため、
次の手順でローカルに保存することを推奨します。

```bash
./scripts/localize-wix-images.sh
```

実行後、`src/data/works.ts` の `WIX` の各URLを `/images/wix/spray-lp.png` などに書き換えてください。

## デプロイ（Vercel）

既存プロジェクトとは別に、新しい Vercel プロジェクトを作成します。

1. GitHub に新しいリポジトリ `wakana-portfolio-dtp` を作成し、このフォルダを push
2. Vercel で「Add New → Project」から、そのリポジトリをインポート
3. Project Name を `wakana-portfolio-dtp` にする → `https://wakana-portfolio-dtp.vercel.app` になります
   （名前が使用済みの場合は、Vercelが別のURLを割り当てます）
4. Framework Preset は Vite（`vercel.json` で設定済み）

既存の Vercel プロジェクト（wakana-portfolio）の設定は変更しないでください。

## 検索エンジン

面接用のため `noindex, nofollow` を設定しています（`index.html` の meta と `vercel.json` のヘッダー）。
一般公開する場合は両方を削除してください。
