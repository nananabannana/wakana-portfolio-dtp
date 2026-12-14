import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { heroSlides } from '@/data/hero';
import { categories, findWork } from '@/data/works';
import type { Work } from '@/data/types';
import { useReview } from '@/lib/review';
import { Img } from './WorkParts';

/** コンテナ（max 1180px・左右余白）と左端をそろえるための余白 */
const EDGE = 'max(1.5rem, calc((100vw - 1180px) / 2 + 2.5rem))';

/**
 * ファーストビューの作品ギャラリー。
 * 横スクロール（スマートフォンではフリック）で作品画像を閲覧でき、クリックで詳細ページへ移動する。
 * 自動再生はしない。
 */
export default function HeroGallery() {
  const review = useReview();
  const track = useRef<HTMLOListElement>(null);
  const [current, setCurrent] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  /** 連続クリック時にスクロール完了前でも次へ進めるよう、直前の移動先を保持 */
  const pending = useRef<{ index: number; at: number } | null>(null);

  const slides = heroSlides
    .map((s) => ({ ...s, work: findWork(s.slug) }))
    .filter((s): s is typeof s & { work: Work } => !!s.work && !!s.work.cover && (s.work.published || review));

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const items = Array.from(el.children) as HTMLElement[];
    const left = el.scrollLeft + parseFloat(getComputedStyle(el).scrollPaddingLeft || '0');
    let idx = 0;
    items.forEach((item, i) => {
      if (item.offsetLeft - 4 <= left) idx = i;
    });
    setCurrent(idx);
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [update]);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const items = Array.from(el.children) as HTMLElement[];
    const base = pending.current && Date.now() - pending.current.at < 700 ? pending.current.index : current;
    const index = Math.min(items.length - 1, Math.max(0, base + dir));
    pending.current = { index, at: Date.now() };
    const target = items[index];
    const pad = parseFloat(getComputedStyle(el).scrollPaddingLeft || '0');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: target.offsetLeft - pad, behavior: reduce ? 'auto' : 'smooth' });
  };

  if (slides.length === 0) return null;

  return (
    <div role="region" aria-roledescription="カルーセル" aria-label="作品ギャラリー">
      <ol
        ref={track}
        onScroll={update}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] md:gap-6 [&::-webkit-scrollbar]:hidden"
        style={{ paddingInline: EDGE, scrollPaddingInline: EDGE }}
      >
        {slides.map(({ work, pad }, i) => {
          const cat = categories.find((c) => c.id === work.category)!;
          const cover = work.cover!;
          return (
            <li key={work.slug} className="shrink-0 snap-start">
              <Link to={`/works/${work.slug}`} className="group block" aria-label={`${work.title}の詳細を見る`}>
                <div
                  className={`flex h-[62vw] max-h-[560px] min-h-[260px] items-center justify-center overflow-hidden bg-tint sm:h-[48vw] md:h-[50vh] ${
                    pad ? 'aspect-[4/3] p-[10%]' : ''
                  }`}
                  style={cover.containBg ? { background: cover.containBg } : undefined}
                >
                  <Img
                    image={cover}
                    loading={i < 3 ? 'eager' : 'lazy'}
                    className={`block h-full transition-opacity duration-300 group-hover:opacity-85 ${pad ? 'w-full object-contain' : 'w-auto max-w-none'}`}
                  />
                </div>
                <p className="mt-3 flex items-baseline gap-3 text-xs">
                  <span className="font-['Inter'] tabular-nums text-faint">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-sub">
                    {cat.label}｜{work.kind}
                  </span>
                </p>
                <p className="mt-1 max-w-[80vw] text-sm font-bold leading-snug group-hover:underline sm:max-w-[28rem]">{work.title}</p>
              </Link>
            </li>
          );
        })}
      </ol>

      <div className="mx-auto mt-6 flex w-full max-w-[1180px] items-center gap-5 px-6 md:px-10">
        <p className="font-['Inter'] text-xs tabular-nums tracking-wider text-sub" aria-live="polite">
          <span className="text-ink">{String(current + 1).padStart(2, '0')}</span> / {String(slides.length).padStart(2, '0')}
        </p>
        <div className="h-px flex-1 bg-line" aria-hidden="true">
          <div className="h-px bg-ink transition-[width] duration-300" style={{ width: `${((current + 1) / slides.length) * 100}%` }} />
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => go(-1)}
            disabled={atStart}
            aria-label="前の作品"
            className="flex h-10 w-10 items-center justify-center border border-ink text-sm hover:bg-ink hover:text-paper disabled:cursor-default disabled:border-line disabled:text-faint disabled:hover:bg-transparent"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            disabled={atEnd}
            aria-label="次の作品"
            className="flex h-10 w-10 items-center justify-center border border-ink text-sm hover:bg-ink hover:text-paper disabled:cursor-default disabled:border-line disabled:text-faint disabled:hover:bg-transparent"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
