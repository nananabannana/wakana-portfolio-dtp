/**
 * トップのファーストビューで横に並べる作品（表示順）。
 * - slug : 作品の slug（クリックするとその詳細ページへ）
 * - pad  : 画像のまわりに余白をとって表示する（ロゴなど、素材そのものが小さいもの）
 * 非公開（published: false）や画像のない作品は自動的に除外されます。
 */
export const heroSlides: { slug: string; pad?: boolean }[] = [
  { slug: 'recruit-site' },
  { slug: 'product-lp' },
  { slug: 'new-product-visual' },
  { slug: 'logo-guideline', pad: true },
  { slug: 'ad-banners' },
  { slug: 'corporate-site' },
  { slug: 'lp-first-view' },
  { slug: 'training-lp' },
];
