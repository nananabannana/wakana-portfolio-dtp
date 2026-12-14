/**
 * プロフィール情報。
 * 経歴・ツール・考え方は現行ポートフォリオ（wakana-portfolio.vercel.app）と
 * 旧ポートフォリオ（Wix）の記載をもとにしています。
 */

export const profile = {
  nameJa: '山本 和加奈',
  nameEn: 'Wakana Yamamoto',
  title: 'Designer — Branding / Web / Graphic',
  heroCopy: ['Webと紙、媒体をまたいで', '正しく伝わるデザインを。'],
  heroLead:
    'ロゴとブランドガイドラインの策定から、そのルールを活かしたWebサイト・LPの設計・実装、公開後の改善まで携わってきました。ブランドと製品の情報を、紙と一貫したかたちでWebでも正確に、わかりやすく届けることを大切にしています。',
  bio: [
    '2017年から営業企画職として、PR広告や商品企画、店頭用POPの企画に携わりました。',
    '2020年からはWebデザイナーとして、インハウスでWebサイト・LP・広告クリエイティブの制作、サイトの運用・更新、SEOやコンテンツマーケティングを担当。社名変更に伴うロゴのリニューアルではデザインチーフを務め、ガイドラインの策定まで行いました。',
    '2024年からはフリーランスとして、LP・広告バナーの制作や、データ分析にもとづくページ改善に取り組んでいます。',
  ],
  experiences: [
    {
      period: '2024 —',
      company: '個人事業主',
      position: 'Webデザイナー / Webマーケター（フリーランス）',
      bullets: ['Webサイト・LPのデザイン・コーディング', '広告用バナーの制作', 'CVR改善・EFO施策の立案と実施'],
    },
    {
      period: '2020 — 2023',
      company: '株式会社スリーエーコンサルティング',
      position: 'Webデザイナー / Webマーケター（インハウス）',
      bullets: [
        'Webサイト・LP・広告クリエイティブの制作',
        'Webサイトの運用・保守・更新・ライティング',
        'Webマーケティング・SEO・コンテンツマーケティング',
        '社名変更に伴うロゴ・ブランドガイドラインの制作',
      ],
    },
    {
      period: '2017 — 2019',
      company: '株式会社アルファ',
      position: '営業企画',
      bullets: ['PR広告・商品企画（BtoB）', '店頭用POPの企画と営業'],
    },
  ],
  toolGroups: [
    { label: 'Design', items: ['Illustrator', 'Photoshop', 'Figma', 'Adobe XD'] },
    { label: 'Web', items: ['HTML / CSS', 'JavaScript', 'PHP', 'WordPress（CMSでの運用・更新）', 'Studio'] },
    { label: 'Print', items: ['印刷用データ作成（名刺のトンボ処理など）'] },
    { label: 'Analytics', items: ['Google Analytics 4', 'Google Search Console', 'Hotjar', 'SEO'] },
    { label: 'Other', items: ['ChatGPT などの生成AI', '英語（TOEIC 865点）'] },
  ],
  strengths: [
    {
      title: 'ブランドをWebへ展開する',
      body: 'ロゴとガイドラインを策定し、そのルールで採用サイトをゼロから構築。ブランドのルールを守りながら、Webで伝わる表現に落とし込みます。',
    },
    {
      title: '情報を顧客の視点で整理する',
      body: '競合調査やヒアリングをもとに、サイトマップや導線を設計。製品の特長を、読み手が知りたい順に組み立てます。',
    },
    {
      title: '実装と運用を理解した設計',
      body: 'HTML/CSS/PHPを自ら書けるため、制作後の更新や運用まで見据えた、現実的なデザインを提案できます。',
    },
    {
      title: '数値で確かめて改善する',
      body: 'GA4やヒートマップで課題を特定し、施策を立てて効果を検証する。公開して終わりにしない改善を続けてきました。',
    },
  ],
  philosophy: [
    {
      title: '目的から逆算する',
      body: '「誰に・何を・どう伝えるか」を言語化してから制作に入ります。見た目だけでなく、成果につながるアウトプットを目指します。',
    },
    {
      title: '根拠をもって判断する',
      body: '感覚だけに頼らず、データや調査を根拠に判断します。仮説を立て、検証し、次の改善につなげます。',
    },
    {
      title: 'シンプルを選ぶ',
      body: '読み手に余計な負担をかけないよう、情報を取捨選択し、余白で整理する「引き算のデザイン」を心がけています。',
    },
  ],
  contact: {
    formUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLScbLXdawglUiOaSR24W4SCs8fiv1xS8kRKuHl4w7-dG-mHKIg/viewform',
    email: 'bizwakana@gmail.com',
  },
};

/** 求められるスキルと、関連する作品の対応表（Web・ブランディングを先に） */
export const dutyMap: { duty: string; slugs: string[]; note?: string }[] = [
  { duty: 'ブランドルールの策定と、その範囲での一貫した表現', slugs: ['logo-guideline', 'recruit-site', 'ad-banners'] },
  { duty: 'LP・製品Webページの情報設計・UIデザイン', slugs: ['recruit-site', 'product-lp', 'corporate-site'] },
  { duty: '閲覧導線・情報の探しやすさの改善', slugs: ['form-improvement', 'recruit-site'] },
  { duty: 'B2B製造業のWeb制作', slugs: ['corporate-site'] },
  { duty: 'Illustrator・Photoshopでのグラフィック制作', slugs: ['logo-guideline', 'new-product-visual', 'ad-banners'] },
  { duty: 'テンプレートによる品質・一貫性の維持', slugs: ['lp-first-view', 'ad-banners'] },
  {
    duty: '製品カタログ（紙）からWebへの展開',
    slugs: ['product-catalog', 'product-webpage'],
    note: '紙媒体の実務経験は多くないため、自主制作で取り組んでいます。',
  },
];

/** レビュー表示でのみ表示する、プロフィールに関する確認事項 */
export const profileReviewNotes = [
  'キャッチコピー・リード文・「強み」の文章は、今回の面接向けに新たに書き起こしたものです。ご自身の言葉として違和感がないか確認してください。',
  'リード文と「強み」は、「ブランドをつくり、Webまで展開できる人」という立ち位置に合わせて書き直しました。',
  '現行サイトの「5+ Years」「3+業種」などの数値は、根拠を確認できなかったため掲載していません。',
  'InDesign は使用経験なし。名刺制作でのトンボ処理の経験を「Print」として追加しました。',
  '「TOEIC 865点」「日英翻訳・英文サイト制作に対応」は旧ポートフォリオの記載です。TOEICの取得年を確認してください。',
  '現在の業務（求人広告・採用支援など）を経歴に追記するか確認してください。',
  '対応表の「紙媒体の実務経験は多くない」という一文は、ご自身の認識と合っているか確認してください。',
];
