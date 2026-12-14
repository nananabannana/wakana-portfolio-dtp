/**
 * トップのファーストビューで横に並べる作品（表示順）。
 * - slug : 作品の slug（クリックするとその詳細ページへ）
 * - pad  : 画像のまわりに余白をとって表示する（ロゴなど、素材そのものが小さいもの）
 * 非公開（published: false）や画像のない作品は自動的に除外されます。
 */
export const heroSlides: { slug: string; pad?: boolean }[] = [
  { slug: 'logo-guideline', pad: true },
  { slug: 'recruit-site' },
  { slug: 'product-lp' },
  { slug: 'corporate-site' },
  { slug: 'new-product-visual' },
  { slug: 'ad-banners' },
  { slug: 'lp-first-view' },
  { slug: 'training-lp' },
];
