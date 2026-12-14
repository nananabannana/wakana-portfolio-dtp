import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Work, WorkImage } from '@/data/types';
import { typeLabel } from '@/data/works';
import { Pending, useReview } from '@/lib/review';

/** 作品画像。読み込み失敗時は代替表示に切り替える */
export function Img({
  image,
  className = '',
  loading = 'lazy',
}: {
  image: WorkImage;
  className?: string;
  loading?: 'lazy' | 'eager';
}) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className={`flex items-center justify-center bg-tint p-6 text-center text-xs text-faint ${className}`} role="img" aria-label={image.alt}>
        画像を読み込めませんでした
      </div>
    );
  }
  return (
    <img
      src={image.src}
      alt={image.alt}
      loading={loading}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function TypeBadge({ type }: { type: Work['type'] }) {
  const review = useReview();
  const label = typeLabel[type];
  if (!label) return review ? <Pending label="区分 要確認" /> : null;
  const personal = type === 'personal';
  return (
    <span
      className={`inline-block border px-2 py-[3px] text-[0.68rem] leading-none tracking-wide ${
        personal ? 'border-ink bg-ink text-paper' : 'border-line text-sub'
      }`}
    >
      {label}
    </span>
  );
}

export function WorkCard({ work, index }: { work: Work; index: number }) {
  const review = useReview();
  const cover = work.cover;
  return (
    <article className="group">
      <Link to={`/works/${work.slug}`} className="block" aria-label={`${work.title}の詳細を見る`}>
        <div className="relative aspect-[4/3] overflow-hidden bg-tint" style={cover?.containBg ? { background: cover.containBg } : undefined}>
          {cover ? (
            <Img
              image={cover}
              className={`h-full w-full transition-opacity duration-300 group-hover:opacity-90 ${
                cover.framed ? 'object-contain p-[14%]' : cover.containBg ? 'object-contain' : cover.tall ? 'object-cover object-top' : 'object-cover'
              }`}
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-faint">素材準備中</div>
          )}
          {!work.published && review && (
            <span className="absolute left-3 top-3 bg-review px-2 py-1 text-[0.7rem] text-white">非公開の枠</span>
          )}
        </div>
      </Link>
      <div className="mt-5">
        <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="font-['Inter'] text-[0.72rem] tabular-nums text-faint">{String(index + 1).padStart(2, '0')}</span>
          <span className="text-[0.78rem] text-sub">{work.kind}</span>
          <TypeBadge type={work.type} />
        </div>
        <h3 className="text-lg font-bold leading-snug md:text-xl">
          <Link to={`/works/${work.slug}`} className="link-underline">
            {work.title}
          </Link>
        </h3>
        {work.summary && <p className="mt-2 text-sm leading-relaxed text-sub">{work.summary}</p>}
        <dl className="mt-4 grid grid-cols-[4.5rem_1fr] gap-y-1 border-t border-line pt-3 text-[0.78rem] leading-relaxed">
          {(work.client || review) && (
            <>
              <dt className="text-faint">Client</dt>
              <dd>{work.client ?? <Pending />}</dd>
            </>
          )}
          {(work.role || review) && (
            <>
              <dt className="text-faint">Role</dt>
              <dd>{work.role ?? <Pending />}</dd>
            </>
          )}
          {work.tools && (
            <>
              <dt className="text-faint">Tools</dt>
              <dd>
                {work.tools
                  .filter((t) => review || !t.verify)
                  .map((t) => t.name)
                  .join(' / ')}
              </dd>
            </>
          )}
        </dl>
      </div>
    </article>
  );
}
