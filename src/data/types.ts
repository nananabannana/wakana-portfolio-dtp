/**
 * 作品データの型。
 *
 * 値が null の項目は「情報が未確定（要確認）」を意味する。
 * 公開表示では非表示になり、URL に ?review を付けたレビュー表示でのみ
 * 「要確認」として表示される。推測で埋めないこと。
 */

export type CategoryId = 'web' | 'graphic' | 'branding' | 'personal';

/**
 * 作品の区分。
 * - inhouse : 会社員として社内で担当した実績
 * - client  : フリーランスとして受託した実績
 * - work    : 実績だが、社内／受託の区分が未確認
 * - personal: 自主制作（実案件ではない）
 * - unknown : 実績か自主制作か未確認（面接前に必ず確定させる）
 */
export type WorkType = 'inhouse' | 'client' | 'work' | 'personal' | 'unknown';

export type Text = string | null;

export interface WorkImage {
  src: string;
  alt: string;
  caption?: string;
  /** 縦長のLPなど。詳細ページで縦スクロール枠に入れる */
  tall?: boolean;
  /** 背景をグレーにして余白を持たせる（ロゴなど） */
  framed?: boolean;
  /** 一覧カードで切り抜かず全体を表示する（横長のキービジュアルなど）。背景色を指定 */
  containBg?: string;
}

export interface ProcessStep {
  title: string;
  body: string;
}

export interface Tool {
  name: string;
  /** true の場合は情報源によって記載が異なるなど、要確認 */
  verify?: boolean;
}

export interface Work {
  slug: string;
  category: CategoryId;
  /** 制作物の種類（例: コーポレートサイト） */
  kind: string;
  title: string;
  type: WorkType;
  /** false の場合はサイトに表示しない（素材が揃っていない枠など） */
  published: boolean;
  client: Text;
  period: Text;
  /** 一覧用の一行説明 */
  summary: string;

  project: Text;
  background: Text;
  challenge: Text | string[];
  concept: Text;
  role: Text;
  tools: Tool[] | null;
  process: ProcessStep[] | null;
  outcome: Text | string[];

  cover: WorkImage | null;
  /** 詳細ページでだけ使う画像（背景を白にした版など）。未指定なら cover */
  detailCover?: WorkImage;
  /** true の場合、詳細ページの画像にグレーの背景を敷かない */
  plainImages?: boolean;
  gallery: WorkImage[];
  url?: { href: string; label: string } | null;
  /** 縦長LPを章ごとに切り分けて横に並べる表示 */
  storyboard?: { images: { src: string; label: string }[]; full: string } | null;
  /** 関連作品（slug） */
  related?: string[];
  /** レビュー表示でのみ見える、本人確認用メモ */
  reviewNotes: string[];
}

export interface Category {
  id: CategoryId;
  number: string;
  label: string;
  labelJa: string;
  lead: string;
}
