import type { Category, Work } from './types';

import corporateCover from '@/assets/works/corporate/cover.webp';
import recruitCover from '@/assets/works/recruit/cover.webp';
import recruitCoverWhite from '@/assets/works/recruit/cover-white.webp';
import recruitFv from '@/assets/works/recruit/fv.webp';
import recruitNumber from '@/assets/works/recruit/number.webp';
import lpfvCover from '@/assets/works/lp-fv/cover.webp';
import lpfvVariations from '@/assets/works/lp-fv/variations.webp';
import lpfvSp from '@/assets/works/lp-fv/sp.webp';
import lpfvMock from '@/assets/works/lp-fv/mock.webp';
import cvrCover from '@/assets/works/cvr/cover.webp';
import cvrGa4 from '@/assets/works/cvr/ga4.webp';
import bannerCover from '@/assets/works/banner/cover.webp';
import bannerCoverWhite from '@/assets/works/banner/cover-white.webp';
import bannerSetA from '@/assets/works/banner/set-a.webp';
import bannerSetB from '@/assets/works/banner/set-b.webp';
import brandLogo from '@/assets/works/branding/logo.webp';
import brandGuideline from '@/assets/works/branding/guideline.webp';

import sprayCover from '@/assets/works/product-lp/cover.webp';
import sprayFull from '@/assets/works/product-lp/lp-full.jpg';
import spray01 from '@/assets/works/product-lp/lp-01.webp';
import spray02 from '@/assets/works/product-lp/lp-02.webp';
import spray03 from '@/assets/works/product-lp/lp-03.webp';
import spray04 from '@/assets/works/product-lp/lp-04.webp';
import spray05 from '@/assets/works/product-lp/lp-05.webp';
import spray06 from '@/assets/works/product-lp/lp-06.webp';
import spray07 from '@/assets/works/product-lp/lp-07.webp';
import trainingCover from '@/assets/works/training-lp/cover.webp';
import newProductCover from '@/assets/works/new-product/cover.webp';

export const categories: Category[] = [
  {
    id: 'web',
    number: '01',
    label: 'Web Design',
    labelJa: 'Webデザイン',
    lead: 'コーポレートサイト・採用サイト・LPの設計から実装、公開後の運用改善まで。',
  },
  {
    id: 'graphic',
    number: '02',
    label: 'Graphic Design',
    labelJa: 'グラフィックデザイン',
    lead: '商品を訴求するビジュアルと、広告・販促用クリエイティブ。',
  },
  {
    id: 'branding',
    number: '03',
    label: 'Branding',
    labelJa: 'ブランディング',
    lead: 'ロゴ制作から、媒体をまたいで一貫させるためのルールづくりまで。',
  },
  {
    id: 'personal',
    number: '04',
    label: 'Personal Works',
    labelJa: '自主制作',
    lead: '紙媒体（DTP）への対応力を示すための自主制作です。実案件ではありません。',
  },
];

export const works: Work[] = [
  /* ───────────── 01 WEB DESIGN ───────────── */
  {
    slug: 'corporate-site',
    category: 'web',
    kind: 'コーポレートサイト',
    title: 'ゴム製品メーカーのコーポレートサイト',
    type: 'inhouse',
    published: true,
    client: '石本ゴム工業株式会社',
    period: '2021年6月〜7月（約1ヶ月）',
    summary: '環境配慮を事業の柱とするメーカーのサイトを、デザインから実装まで約1ヶ月で一人で制作。',
    project: 'コーポレートサイトの新規制作。デザインから実装まで、すべての工程を一人で担当し、約1ヶ月で仕上げました。',
    background: 'レスポンシブに対応した、シンプルなサイトをご要望いただきました。',
    challenge: '短い制作期間の中で、製品・技術の情報を明確に伝えるサイトにすること。',
    concept:
      '環境に配慮した会社であるというメッセージを伝えるため、自然・誠実・信頼を表現。過度な装飾を避けたシンプルなレイアウトで、製品・技術の情報を明確に伝える構成にしました。',
    role: 'デザイン、実装（全工程）',
    tools: [{ name: 'Photoshop' }, { name: 'HTML' }, { name: 'CSS' }],
    process: null,
    outcome: null,
    cover: {
      src: corporateCover,
      alt: '石本ゴム工業株式会社コーポレートサイトのトップページ。「自然との共生を再生ゴム事業で支える」という縦書きのコピーと、緑の背景に地球のガラス玉の写真。',
    },
    gallery: [],
    url: { href: 'https://ishimotorubber.co.jp/', label: '公開サイトを見る' },
    reviewNotes: [
      '公開サイトが現在も本人制作時のデザインのままか確認してください。変わっている場合はリンクを外します。',
      'Process・Outcome は元資料に記載がないため空欄です。',
    ],
  },
  {
    slug: 'recruit-site',
    category: 'web',
    kind: '採用サイト',
    title: '新ブランドに合わせた採用サイト',
    type: 'inhouse',
    published: true,
    client: '株式会社スリーエーコンサルティング',
    period: '2022年1月〜4月（約4ヶ月）',
    summary: 'ロゴ刷新に合わせ、採用サイトをゼロから構築。プロジェクトリーダーとして設計から実装まで担当。',
    project:
      'ロゴリニューアルに伴い、新しいブランドイメージを体現した採用サイトをゼロから構築しました。プロジェクトリーダーとして、コンセプト設計・情報設計・デザイン・実装の全工程を担当しています。',
    background:
      '社名変更と同時に新しい企業ビジョンを打ち出すタイミングで、既存の採用ページは旧ブランドのままでした。新ロゴ・新カラーパレットの確定を受け、採用サイトも一新する必要がありました。',
    challenge: [
      '旧ブランドのまま残った採用ページへの信頼度の低さ',
      '社員の魅力・職場の雰囲気が伝わりにくい、テキスト中心の構成',
      'スマートフォンに最適化されていない既存レイアウト',
      'ページごとに手動更新が必要な、運用コストの高い実装',
    ],
    concept:
      '企業のイメージカラーを基調に、明るく勢いのある企業像を表現。ファーストビューに社員写真を大きく配置して「人」を感じられる構成にし、見出しの階層を明確にして流し読みにも対応しました。',
    role: 'プロジェクトリーダー／コンセプト設計、情報設計、デザイン、実装',
    tools: [
      { name: 'Adobe XD' },
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'JavaScript' },
      { name: 'PHP' },
    ],
    process: [
      { title: '調査・分析', body: '競合採用サイト10社をベンチマーク。求職者が知りたいことを整理し、コンテンツの優先順位を設定しました。' },
      { title: '情報設計', body: 'サイトマップとユーザーフローを設計。「会社を知る → 社員を知る → 応募する」という導線を軸にページ階層を組み立てました。' },
      { title: 'ワイヤーフレーム', body: 'ワイヤーフレームで認識合わせを実施。スマートフォン版も同時に設計し、レイアウトの差異を最小化しました。' },
      { title: 'ビジュアルデザイン', body: '新ブランドカラーとロゴを用いてUIを制作。過度にポップにならないよう、余白とタイポグラフィでバランスを取りました。' },
      { title: '実装', body: 'ヘッダー・フッターをPHPのincludeで共通化し、CSS変数でカラーを一元管理。将来の変更に対応しやすい構造にしました。' },
    ],
    outcome: [
      '2022年4月、スケジュール通りに公開',
      'PHPによる共通部品化で、ヘッダー・フッター変更時の更新作業を削減',
      '新ロゴ・カラーパレットに準拠し、コーポレートサイトとのブランドの一貫性を確保',
      'スマートフォン・タブレット・PCの全デバイスに対応',
    ],
    cover: {
      src: recruitCover,
      alt: '採用サイトをPC・タブレット・スマートフォンで表示したモックアップ。赤を基調に、社員がジャンプする写真のファーストビュー。',
    },
    detailCover: {
      src: recruitCoverWhite,
      alt: '採用サイトをPC・タブレット・スマートフォンで表示したモックアップ。赤を基調に、社員がジャンプする写真のファーストビュー。',
    },
    plainImages: true,
    gallery: [
      { src: recruitFv, alt: '採用サイトのファーストビュー。「何をするかじゃない、誰とするかだ。」のコピーと社員の写真。', caption: 'ファーストビュー' },
      { src: recruitNumber, alt: '「NUMBER 数字で見る3AC」ページ。業界シェア、創業年数、お客様数、平均年齢などを赤枠のカードで整理したレイアウト。', caption: '数字で見る3AC：情報をカード単位で整理' },
    ],
    url: { href: 'https://wyweb.shop/recruit/', label: 'サイトを見る' },
    related: ['logo-guideline'],
    reviewNotes: [
      'デモURLが2種類あります（データ：wyweb.shop/recruit/、現行サイトのボタン：wakana-portfolio.com/recruit/index.php）。どちらを載せるか確認してください。',
      '現行サイトには「採用ページへのアクセス増加に貢献」とありますが、具体的な数値がないため掲載を見送っています。',
    ],
  },
  {
    slug: 'product-lp',
    category: 'web',
    kind: '製品LP',
    title: '除菌スプレー「one wipe」の製品LP',
    type: 'work',
    published: true,
    client: null,
    period: null,
    summary: '多目的クリーナー「one wipe」の特長を、縦スクロールで順に伝えるスマートフォン向け製品LP。',
    project: '除菌スプレー「one wipe」のスマートフォン向けLPのデザインを制作しました。',
    background: null,
    challenge: null,
    concept: null,
    role: 'デザイン',
    tools: [{ name: 'Photoshop' }, { name: 'Adobe XD' }],
    process: null,
    outcome: '制作時間：約12時間',
    cover: {
      src: sprayCover,
      alt: '製品LPのファーストビュー。「洗浄、その先へ。」のコピーと、水しぶきを背景にしたone wipeのボトル写真。',
      containBg: '#fff',
    },
    gallery: [],
    storyboard: {
      full: sprayFull,
      images: [
        { src: spray01, label: 'ファーストビュー・商品紹介' },
        { src: spray02, label: '4つのポイント（01・02）' },
        { src: spray03, label: '4つのポイント（03・04）' },
        { src: spray04, label: '品質・安心感' },
        { src: spray05, label: 'お悩みと解決策' },
        { src: spray06, label: '導入事例' },
        { src: spray07, label: 'お客様の声・試験結果' },
      ],
    },
    reviewNotes: [
      'クライアント名・制作時期・背景・課題・コンセプトが未記載です。',
      '担当範囲は旧ポートフォリオの「LPデザイン制作」から「デザイン」としています。コーディングも担当したか確認してください。',
    ],
  },
  {
    slug: 'training-lp',
    category: 'web',
    kind: 'オンライン研修LP',
    title: 'ISO審査員研修（オンライン版）のLP',
    type: 'work',
    published: true,
    client: null,
    period: null,
    summary: 'オンライン版ISO9001審査員研修コースの申込みを促すLPを、デザインからコーディングまで制作。',
    project: 'オンライン研修のLP制作。デザインとコーディングを担当しました。',
    background: null,
    challenge: null,
    concept: null,
    role: 'デザイン、コーディング',
    tools: [{ name: 'Photoshop' }, { name: 'HTML' }, { name: 'CSS' }, { name: 'jQuery' }],
    process: null,
    outcome: null,
    cover: {
      src: trainingCover,
      alt: 'オンライン版ISO9001審査員研修コースのLPのファーストビュー。「最安値に挑戦」の大きな見出しと価格訴求、ノートパソコンの前で話す男性の写真。',
    },
    gallery: [],
    url: { href: 'https://wyweb.shop/training-course/', label: 'サイトを見る' },
    reviewNotes: [
      'クライアント名が元資料に記載されていません。社内業務か受託かも分かれば区分を「インハウス／受託」に更新できます。',
      '公開URL（wyweb.shop）が採用サイトと同じドメインです。社内案件か、デモ用の掲載先かを確認してください。',
    ],
  },
  {
    slug: 'lp-first-view',
    category: 'web',
    kind: '広告用LP',
    title: '広告用LPのファーストビュー',
    type: 'client',
    published: true,
    client: '株式会社SHIFT AI',
    period: '2025年10月〜12月（約3ヶ月）',
    summary: '訴求軸の異なるFVを、ブランドトーンを保ったまま短時間で制作するワークフローを構築。',
    project:
      '広告配信に使用するLPのファーストビュー（FV）を複数制作しました。ブランドトーンを維持しながら、訴求軸の異なるFVを短時間で納品する仕組みをつくりました。',
    background:
      '複数のキャンペーンが並行して展開され、訴求メッセージごとに異なるFVが必要でした。制作に時間がかかると広告スケジュールに支障が出るため、品質とスピードの両立が求められました。',
    challenge: [
      'FV制作に平均4〜5時間かかり、広告スケジュールに支障が出ていた',
      '複数の制作者が関与し、FVごとのトーンにばらつきがあった',
      'コピーに合わせたビジュアル選定の基準が曖昧だった',
    ],
    concept:
      'ファーストビューを「続きを読むかどうかを決める場所」と捉え、キャッチコピーを最上位に置いて価値をすぐ伝える構成に。背景ビジュアルはコピーとの意味の整合性を重視して選定しました。',
    role: '構成設計、デザイン',
    tools: [{ name: 'Figma' }, { name: 'Photoshop' }],
    process: [
      { title: 'ガイドラインの確認', body: 'ブランドガイドラインを精査し、カラー・フォント・余白・画像スタイルの基準を整理しました。' },
      { title: 'テンプレート設計', body: 'Figmaの自動レイアウトで、コピー・サブコピー・CTA・ビジュアルの4要素を差し替えるだけで完成するテンプレートを設計しました。' },
      { title: 'ビジュアル選定の基準づくり', body: '訴求軸ごとのビジュアル選択基準を言語化し、迷わず素材を選べるようにしました。' },
      { title: '制作・改善', body: '確立したテンプレートで制作し、配信後のデータをもとにパターンをテンプレートへ反映しました。' },
    ],
    outcome: [
      'FV1件あたり約2時間での納品を安定化',
      '3ヶ月で15件以上を納品',
      '再利用できるFVテンプレートを5パターン構築',
    ],
    cover: {
      src: lpfvCover,
      alt: '広告用LPのファーストビューをPCとスマートフォンで表示したモックアップ。',
    },
    gallery: [
      { src: lpfvVariations, alt: '訴求軸の異なる3種類のスマートフォン用ファーストビュー。', caption: '訴求軸ごとのバリエーション' },
      { src: lpfvMock, alt: 'ファーストビューをPCとスマートフォンに表示したモックアップ。', caption: 'PC・スマートフォン表示' },
      { src: lpfvSp, alt: 'スマートフォン用ファーストビュー2点。', caption: 'スマートフォン用FV' },
    ],
    reviewNotes: [
      '数値（約2時間、15件以上、5パターン、従来4〜5時間）は現行サイトの記載をそのまま使用しています。面接で根拠を聞かれても答えられるか確認してください。',
    ],
  },
  {
    slug: 'form-improvement',
    category: 'web',
    kind: 'Web運用・改善',
    title: '資料請求ページの改善（CVR約20%改善）',
    type: 'client',
    published: true,
    client: '株式会社SHIFT AI',
    period: '2024年10月〜12月（約3ヶ月）',
    summary: 'GA4とヒートマップで離脱箇所を特定し、フォームとFVを改善。公開後の運用改善の事例。',
    project:
      'GA4・ヒートマップによる行動分析をもとに、資料請求ページのUI改善と入力フォームの最適化（EFO）を実施しました。',
    background:
      '広告で流入数は増えていたものの、資料請求の完了率が伸び悩んでいました。広告費を追加せずに成果を伸ばすため、既存流入の転換率向上に取り組みました。',
    challenge: [
      'フォーム入力途中の離脱率が高い',
      '入力エラー後の離脱が多い',
      '必須項目が多く、入力の心理的ハードルが高い',
      'FVの文言が抽象的で、資料の価値が伝わりにくい',
    ],
    concept: '思い込みで改善せず、データで課題を特定してから施策を立てる。',
    role: 'UI設計、EFO施策、データ分析',
    tools: [{ name: 'Figma' }, { name: 'WordPress' }, { name: 'Google Analytics 4' }, { name: 'Hotjar' }],
    process: [
      { title: 'データ分析', body: 'GA4のファネルとヒートマップで、フォーム入力開始後の離脱が最大の課題と特定しました。' },
      { title: '仮説立案', body: '原因を「項目数の多さ」「エラー表示のわかりにくさ」「訴求の弱さ」の3つに絞り、優先度を設定しました。' },
      { title: '改善案の設計', body: '項目削減（9項目→5項目）、入力中に表示するエラー、具体的なベネフィットを示すFV文言を設計しました。' },
      { title: '実装・計測', body: 'WordPressで改善版を公開し、施策前後の数値を比較して効果を確認しました。' },
    ],
    outcome: ['施策前比でCVRが約20%向上', 'フォーム入力開始後の離脱率が35%改善'],
    cover: {
      src: cvrCover,
      alt: '資料請求ページの改善前と改善後を並べた比較画像。',
    },
    gallery: [
      { src: cvrGa4, alt: 'GA4の経路データ。施策前後でプレゼントページからサンクスページへの遷移率が16.9%から20.25%に上昇。', caption: 'GA4の経路データ（施策前後）' },
    ],
    reviewNotes: [
      'GA4の画像では遷移率が16.9%→20.25%（+3.35ポイント、相対で約20%）です。面接で「20%改善」の意味（相対値）を説明できるようにしておくと安心です。',
      '現行サイトにある「SP完了率+28%」はページ内での根拠が確認できなかったため掲載していません。',
    ],
  },

  /* ───────────── 02 GRAPHIC DESIGN ───────────── */
  {
    slug: 'flyer',
    category: 'graphic',
    kind: 'チラシ',
    title: 'チラシ',
    type: 'unknown',
    published: false,
    client: null,
    period: null,
    summary: '',
    project: null, background: null, challenge: null, concept: null, role: null,
    tools: null, process: null, outcome: null,
    cover: null,
    gallery: [],
    reviewNotes: ['掲載できるチラシの素材が、現在・過去どちらのポートフォリオにも見つかりませんでした。素材があれば提供してください。'],
  },
  {
    slug: 'new-product-visual',
    category: 'graphic',
    kind: '新商品訴求画像',
    title: 'スマートロック新商品のトップビジュアル',
    type: 'work',
    published: true,
    client: null,
    period: null,
    summary: 'スマートロック「RemoteLOCK 8j」の新商品を訴求する、Webサイトのトップビジュアル。',
    project: '新商品訴求のためのWebサイトのトップ画像を制作しました。',
    background: null,
    challenge: null,
    concept: null,
    role: null,
    tools: [{ name: 'Photoshop' }],
    process: null,
    outcome: null,
    cover: {
      src: newProductCover,
      alt: '黒からオレンジのドット模様の背景に、赤いスマートロック「RemoteLOCK 8j」の製品写真と「美しさを極めたスマートロック」のコピー。ブラックのカラーバリエーションを円形で添えている。',
      containBg: '#000',
    },
    gallery: [],
    reviewNotes: [
      'クライアント名・担当範囲が元資料に記載されていません。',
    ],
  },
  {
    slug: 'ec-product-images',
    category: 'graphic',
    kind: 'EC用商品画像',
    title: 'EC用商品画像',
    type: 'unknown',
    published: false,
    client: null,
    period: null,
    summary: '',
    project: null, background: null, challenge: null, concept: null, role: null,
    tools: null, process: null, outcome: null,
    cover: null,
    gallery: [],
    reviewNotes: ['旧ポートフォリオの「ECデザイン」ページには新商品訴求画像と除菌スプレーLPのみが掲載されており、EC用商品画像の素材は見つかりませんでした。'],
  },
  {
    slug: 'ad-banners',
    category: 'graphic',
    kind: '広告バナー',
    title: '広告配信用バナー',
    type: 'client',
    published: true,
    client: '株式会社SHIFT AI',
    period: '2024年1月〜現在（継続中）',
    summary: '複数の訴求軸・サイズに対応するバナーを、テンプレート化で品質を揃えながら継続制作。',
    project:
      '広告運用を支援するため、複数の訴求軸に対応した広告バナーを継続的に制作しています。Figmaのコンポーネントで制作フローを整え、スピードと品質を両立しました。',
    background:
      '広告配信の拡大に伴い、短期間で多数のバナーバリエーションが必要になっていました。A/Bテストを前提とした量産と、ブランドトーンの維持の両立が求められました。',
    challenge: [
      '1件あたりの制作時間が長く、テスト用の複数パターンが揃わない',
      '制作者ごとにトーンが異なり、ブランドの一貫性が保てない',
      '広告配信のスケジュールに制作が追いつかない',
    ],
    concept:
      'スクロール中の一瞬で価値が伝わること。最も重要な訴求を大きく配置し、テキスト量を絞り、CTAはコントラストを確保して押せることを明示しました。',
    role: 'デザイン、テンプレート設計',
    tools: [{ name: 'Figma' }, { name: 'Photoshop' }, { name: 'ChatGPT' }, { name: 'Midjourney' }],
    process: [
      { title: 'ルールの整理', body: 'ブランドガイドラインを精査し、色・フォント・余白・画像トーンのルールを整理・文書化しました。' },
      { title: 'テンプレート設計', body: '訴求内容・写真・CTAを差し替えるだけで完成するテンプレートをFigmaで設計しました。' },
      { title: '素材制作の効率化', body: '画像生成AIとPhotoshopの生成機能を背景・合成に活用し、素材調達の時間を短縮しました。' },
      { title: 'サイズ展開・品質チェック', body: '1つのデザインから複数サイズへ展開し、チェックリストに基づいて品質を確認しました。' },
    ],
    outcome: [
      '制作工数を従来比約50%削減',
      '1バナーあたり約1時間で制作',
      '2024年1月から継続して担当',
    ],
    cover: {
      src: bannerCover,
      alt: 'スマートフォンに表示された2種類の広告バナーのモックアップ。',
    },
    detailCover: {
      src: bannerCoverWhite,
      alt: 'スマートフォンに表示された2種類の広告バナーのモックアップ。',
    },
    plainImages: true,
    gallery: [
      { src: bannerSetA, alt: '訴求軸の異なる広告バナー2点。イラストを使った講座の案内と、文字中心の副業セミナーの案内。', caption: '訴求軸の異なるバリエーション' },
      { src: bannerSetB, alt: '人物写真を使ったセミナー案内バナー2点。', caption: '同一トーンでのパターン展開' },
    ],
    reviewNotes: [
      '「1バナーあたり約1時間」は旧ポートフォリオ、「工数約50%削減」は現行サイトの記載です。',
      '現行サイトにある「月次制作数×2」は根拠となる記載がページ内に見当たらないため掲載していません。',
    ],
  },

  /* ───────────── 03 BRANDING ───────────── */
  {
    slug: 'logo-guideline',
    category: 'branding',
    kind: 'ロゴ・ブランドガイドライン',
    title: '社名変更に伴うロゴとブランドガイドライン',
    type: 'inhouse',
    published: true,
    client: '株式会社スリーエーコンサルティング',
    period: '2021年10月〜12月（約3ヶ月）',
    summary: '社内コンペで自身の案が採用。ロゴ制作から、全媒体で使うためのガイドライン策定まで担当。',
    project:
      '社名変更に伴うロゴのリニューアル。デザインチーフとして、コンセプト設計・ロゴデザイン・ブランドガイドライン策定を担当しました。',
    background:
      '社名変更を機に事業方針と提供価値を刷新するタイミングでした。名刺・封筒・Web・資料など全媒体でブランドの一貫性を保つため、ロゴと合わせてデザインルールの整備が必要でした。',
    challenge: [
      '旧社名ベースのロゴが、新しい企業ビジョンと合っていない',
      '媒体ごとにデザインがばらばらで、ブランドの一貫性がない',
      'ロゴの使用ルールが明文化されておらず、担当者によって扱いが異なる',
    ],
    concept:
      '「3つの矢（Advice / Assist / After follow）」が同じ方向へ進む姿を、三本の線で表現。各線が独立しながら同じ方向を向くことで、3つのサービスが一体となって顧客へ向かう姿勢を示しました。',
    role: 'デザインチーフ／コンセプト設計、ロゴデザイン、ガイドライン策定',
    tools: [{ name: 'Illustrator' }],
    process: [
      { title: 'ヒアリング', body: '経営層へのヒアリングで、新社名・ビジョン・ターゲットを整理し、方向性を言語化しました。' },
      { title: 'コンセプト設計', body: '「3つの矢」が同じ方向へ推進するというコンセプトを設定しました。' },
      { title: 'スケッチ展開', body: '手描きで複数案を展開し、抽象化の度合いやフォルムの安定感を比較検討しました。' },
      { title: 'デジタル化・調整', body: 'Illustratorでデジタル化し、線の角度・太さ・余白を調整。印刷とデジタルの両方での再現性を確認しました。' },
      { title: 'ガイドライン策定', body: '使用ルール、カラー規定、最小サイズ、禁止事項、媒体別ルールをまとめました。' },
    ],
    outcome: [
      '社内コンペで自身のスケッチ案が採用',
      'ブランドガイドラインを策定し、名刺・封筒・Web・資料へ一貫して展開できる状態に',
      '新ロゴとカラーは、その後の採用サイトにも展開',
    ],
    cover: {
      src: brandLogo,
      alt: 'スリーエーコンサルティングのロゴ。三本の斜線で構成された円形のシンボルマークと、赤と黒のロゴタイプ。',
      framed: true,
    },
    gallery: [
      { src: brandGuideline, alt: 'ロゴの組み合わせ一覧。横組み・縦組み・略称「3AC」の各パターンを、カラー・グレー背景・モノクロで並べたガイドラインの一部。', caption: 'ガイドライン：組み合わせとカラーバリエーション' },
    ],
    related: ['recruit-site'],
    reviewNotes: [
      'ガイドラインに「Hex/CMYK/Pantone値」「推奨書体・組版ルール」が含まれると現行サイトにあります。紙媒体の知識をアピールできるため、該当ページの画像があれば追加を推奨します。',
      '名刺・封筒などへの実際の展開物の画像があれば、「ビジュアル展開」として追加できます。',
    ],
  },

  /* ───────────── 04 PERSONAL WORKS ───────────── */
  {
    slug: 'product-catalog',
    category: 'personal',
    kind: '製品カタログ（自主制作）',
    title: '製品カタログ',
    type: 'personal',
    published: false,
    client: null,
    period: null,
    summary: '',
    project: null, background: null, challenge: null, concept: null, role: null,
    tools: null, process: null, outcome: null,
    cover: null,
    gallery: [],
    reviewNotes: ['制作物の画像・PDFと、各項目の内容を提供いただければ掲載します。'],
  },
  {
    slug: 'product-pamphlet',
    category: 'personal',
    kind: '製品パンフレット（自主制作）',
    title: '製品パンフレット',
    type: 'personal',
    published: false,
    client: null,
    period: null,
    summary: '',
    project: null, background: null, challenge: null, concept: null, role: null,
    tools: null, process: null, outcome: null,
    cover: null,
    gallery: [],
    reviewNotes: ['制作物の画像・PDFと、各項目の内容を提供いただければ掲載します。'],
  },
];

export const typeLabel: Record<Work['type'], string | null> = {
  inhouse: '実績｜インハウス',
  client: '実績｜受託',
  work: '実績',
  personal: '自主制作',
  unknown: null,
};

export function visibleWorks(review: boolean) {
  return works.filter((w) => w.published || review);
}

export function worksByCategory(id: Category['id'], review: boolean) {
  return visibleWorks(review).filter((w) => w.category === id);
}

export function findWork(slug: string) {
  return works.find((w) => w.slug === slug);
}
