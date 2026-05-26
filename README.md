# UPDATO Googleマップ初回改善パック LP

UPDATOのMEO改善サービス（Googleマップ初回改善パック）を紹介するランディングページです。

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **Deploy:** Vercel 対応

---

## 🚀 起動方法

### 1. 依存関係をインストール

```bash
npm install
```

### 2. 開発サーバーを起動

```bash
npm run dev
```

http://localhost:3000 にアクセスして表示を確認できます。

### 3. 本番ビルド

```bash
npm run build
npm run start
```

---

## 📁 プロジェクト構成

```
updatp-lp/
├── app/
│   ├── layout.tsx          # ルートレイアウト（メタタグ・フォント）
│   ├── page.tsx            # トップページ（全セクション統合）
│   └── globals.css         # グローバルスタイル
│
├── components/
│   ├── Header.tsx          # ヘッダー（ロゴ + ナビ + CTA）
│   ├── Hero.tsx            # ファーストビュー
│   ├── Issues.tsx          # 課題提起
│   ├── DataSection.tsx     # データで見るMEO重要性
│   ├── ServiceOverview.tsx # サービス概要
│   ├── ServiceFeatures.tsx # サービス内容（5つのカード）
│   ├── Includes.tsx        # パックに含まれる内容
│   ├── WhyChoose.tsx       # UPDATOが選ばれる理由
│   ├── Pricing.tsx         # 料金
│   ├── Process.tsx         # ご契約後の流れ
│   ├── FAQ.tsx             # よくある質問（アコーディオン）
│   ├── About.tsx           # About UPDATO
│   ├── FinalCTA.tsx        # 最後のCTA
│   ├── Footer.tsx          # フッター
│   └── shared/
│       ├── CTAButton.tsx   # 共通CTAボタン（FORM_URLS も定義）
│       ├── Logo.tsx        # ロゴ表示（画像がなくても崩れない）
│       └── Section.tsx     # セクション共通ラッパー + SectionHeading
│
├── public/
│   └── logo.png            # ★UPDATOロゴ画像をここに配置（任意）
│
├── tailwind.config.ts      # Tailwind設定（カラー・アニメーション）
├── next.config.js          # Next.js 設定
├── tsconfig.json           # TypeScript 設定
└── package.json
```

---

## ✏️ 編集ガイド

### 1. テキストを変更したい

各セクションのコンポーネント（`components/` 直下の .tsx ファイル）を直接編集します。
たとえば、料金セクションを変更したい場合は [`components/Pricing.tsx`](components/Pricing.tsx) を編集してください。

### 2. CTAボタンのリンク先（Googleフォーム）を変更したい

[`components/shared/CTAButton.tsx`](components/shared/CTAButton.tsx) の末尾にある定数を編集します。

```typescript
export const FORM_URLS = {
  consultation: "https://forms.gle/YmomYin2hmeDaxXJ6", // 無料相談フォーム
  booking: "https://forms.gle/aTEJUKdyESLhu84L9",      // 予約フォーム
};
```

すべてのCTAボタンが自動的に新しいURLを参照します。

### 3. ロゴ画像を表示したい

PNG画像を `public/logo.png` に配置してください。
画像がない場合は、自動的に "U" マークのフォールバックが表示されます。

### 4. カラーを変更したい

[`tailwind.config.ts`](tailwind.config.ts) の `colors` を編集します。

```typescript
colors: {
  navy: { DEFAULT: "#1F3A5F", ... },
  brand: {
    blue: "#2563EB",
    cyan: "#06B6D4",
    orange: "#FB923C",
    orangeDark: "#F97316",
  },
}
```

### 5. セクションの順番を変えたい

[`app/page.tsx`](app/page.tsx) で各コンポーネントの呼び出し順を変更します。

```tsx
<main>
  <Hero />
  <Issues />
  {/* ↑↓ で並び替え */}
</main>
```

### 6. メタタグ（SEO）を編集したい

[`app/layout.tsx`](app/layout.tsx) の `metadata` を編集します。
タイトル、説明文、OGP情報を1か所で管理しています。

---

## 🌐 Vercel へのデプロイ

### 方法A：GitHubと連携（推奨）

1. GitHubに新しいリポジトリを作成し、このプロジェクトをpush
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <YOUR_REPO_URL>
   git push -u origin main
   ```

2. [Vercel](https://vercel.com/) にログインし、「New Project」をクリック
3. 作成したGitHubリポジトリを選択
4. 設定はデフォルトのままで「Deploy」をクリック
5. 数分でデプロイ完了。`https://your-project.vercel.app` でアクセス可能

### 方法B：Vercel CLI を使う

```bash
npm install -g vercel
vercel login
vercel
```

対話形式でデプロイ設定を行えます。

### カスタムドメインの設定

Vercel ダッシュボードの「Settings」→「Domains」から、独自ドメインを追加できます。

---

## 📋 サイト構成（14セクション）

| # | セクション | ファイル |
|---|------------|----------|
| 1 | ヘッダー | `components/Header.tsx` |
| 2 | ファーストビュー | `components/Hero.tsx` |
| 3 | 課題提起 | `components/Issues.tsx` |
| 4 | データで見るMEO重要性 | `components/DataSection.tsx` |
| 5 | サービス概要 | `components/ServiceOverview.tsx` |
| 6 | サービス内容 | `components/ServiceFeatures.tsx` |
| 7 | パックに含まれる内容 | `components/Includes.tsx` |
| 8 | UPDATOが選ばれる理由 | `components/WhyChoose.tsx` |
| 9 | 料金 | `components/Pricing.tsx` |
| 10 | ご契約後の流れ | `components/Process.tsx` |
| 11 | よくある質問 | `components/FAQ.tsx` |
| 12 | About UPDATO | `components/About.tsx` |
| 13 | 最後のCTA | `components/FinalCTA.tsx` |
| 14 | フッター | `components/Footer.tsx` |

---

## 🎨 デザイン仕様

- **基調色:** ネイビー（#1F3A5F） / ブルー（#2563EB） / シアン（#06B6D4）
- **アクセント:** オレンジ（#FB923C）
- **背景:** 白基調
- **レスポンシブ:** スマホファースト（375px / 768px / 1280px 以上対応）
- **アクセシビリティ:** セマンティック HTML、ARIA-label、フォーカスリング

---

## ⚠️ 注意事項

- 料金の通常価格は **30,000円（税込）**、モニター価格は **20,000円（税込）** で表示しています。
- 「順位上昇」「来店数増加」などの **成果保証表現** は使用していません。
- すべての外部リンクは `target="_blank"` + `rel="noopener noreferrer"` で別タブ表示。

---

## 📞 連絡先

- 無料相談：https://forms.gle/YmomYin2hmeDaxXJ6
- 予約：https://forms.gle/aTEJUKdyESLhu84L9

---

© 2026 UPDATO. All rights reserved.
