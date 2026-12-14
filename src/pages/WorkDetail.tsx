import { Link, useParams } from 'react-router-dom';
import { Container } from '@/components/Layout';
import { Img, TypeBadge } from '@/components/WorkParts';
import type { Text, Work } from '@/data/types';
import { categories, findWork, visibleWorks } from '@/data/works';
import { Pending, ReviewNotes, useReview } from '@/lib/review';
import { useMeta } from '@/lib/meta';
import NotFound from './NotFound';

function Body({ value }: { value: Text | string[] }) {
  if (Array.isArray(value)) {
    return (
      <ul className="space-y-2">
        {value.map((v) => (
          <li key={v} className="relative pl-5 before:absolute before:left-0 before:top-[0.9em] before:h-px before:w-2.5 before:bg-ink">
            {v}
          </li>
        ))}
      </ul>
    );
  }
  return <p>{value}</p>;
}

/** 本文の1ブロック。値が null の場合、公開表示では出さず、レビュー表示では「要確認」 */
function Block({ label, ja, value, review }: { label: string; ja: string; value: Text | string[] | undefined; review: boolean }) {
  if (value == null && !review) return null;
  return (
    <section className="grid gap-3 border-t border-line py-8 md:grid-cols-12 md:gap-10 md:py-10">
      <h2 className="md:col-span-3">
        <span className="eyebrow block text-ink">{label}</span>
        <span className="text-xs text-faint">{ja}</span>
      </h2>
      <div className="text-[0.95rem] leading-[2] md:col-span-8">{value == null ? <Pending /> : <Body value={value} />}</div>
    </section>
  );
}

export default function WorkDetail() {
  const { slug = '' } = useParams();
  const review = useReview();
  const work = findWork(slug);
  useMeta(work?.title ?? null, work?.summary || undefined);

  if (!work || (!work.published && !review)) return <NotFound />;

  const category = categories.find((c) => c.id === work.category)!;
  const list = visibleWorks(review);
  const idx = list.findIndex((w) => w.slug === work.slug);
  const prev = idx > 0 ? list[idx - 1] : null;
  const next = idx < list.length - 1 ? list[idx + 1] : null;
  const tools = work.tools?.filter((t) => review || !t.verify);
  const cover = work.detailCover ?? work.cover;

  const meta: { k: string; v: React.ReactNode }[] = [
    { k: 'Client', v: work.client },
    { k: 'Period', v: work.period },
    { k: 'Role', v: work.role },
    {
      k: 'Tools',
      v: tools?.length
        ? tools.map((t) => (
            <span key={t.name} className="mr-3 inline-block">
              {t.name}
              {t.verify && review && <> <Pending /></>}
            </span>
          ))
        : null,
    },
  ];

  return (
    <article>
      <Container className="pt-10 md:pt-14">
        <nav aria-label="パンくずリスト" className="text-xs text-sub">
          <ol className="flex flex-wrap gap-2">
            <li>
              <Link to="/" className="link-underline">
                Top
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to={`/#${category.id}`} className="link-underline">
                {category.number} {category.label}
              </Link>
            </li>
          </ol>
        </nav>

        <header className="mt-10 md:mt-14">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm text-sub">{work.kind}</span>
            <TypeBadge type={work.type} />
            {!work.published && <span className="bg-review px-2 py-1 text-[0.7rem] text-white">非公開の枠</span>}
          </div>
          <h1 className="mt-4 max-w-4xl text-[1.75rem] font-bold leading-[1.5] md:text-[2.6rem]">{work.title}</h1>
          {work.summary && <p className="mt-5 max-w-3xl text-[0.95rem] leading-[2] text-sub">{work.summary}</p>}

          <dl className="mt-10 grid grid-cols-1 border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
            {meta.map((m) =>
              m.v == null && !review ? null : (
                <div key={m.k} className="border-b border-line py-4 sm:pr-6">
                  <dt className="eyebrow">{m.k}</dt>
                  <dd className="mt-1 text-sm leading-relaxed">{m.v ?? <Pending />}</dd>
                </div>
              ),
            )}
          </dl>
          {work.url && (
            <p className="mt-6">
              <a href={work.url.href} target="_blank" rel="noopener noreferrer" className="link-underline text-sm">
                {work.url.label} ↗<span className="sr-only">（新しいタブで開きます）</span>
              </a>
            </p>
          )}
        </header>
      </Container>

      {cover && (
        <Container className="mt-12 md:mt-16">
          <figure
            className={`${work.plainImages ? '' : 'bg-tint'} ${cover.framed ? 'px-[12%] py-[10%]' : ''}`}
            style={cover.containBg ? { background: cover.containBg } : undefined}
          >
            {cover.tall ? (
              <div className="mx-auto max-h-[80vh] max-w-[480px] overflow-y-auto" tabIndex={0} aria-label="LP全体（スクロールして閲覧）">
                <Img image={cover} loading="eager" className="block w-full" />
              </div>
            ) : (
              <Img
                image={cover}
                loading="eager"
                className={`mx-auto block w-auto max-w-full ${cover.containBg ? 'h-[min(72vh,620px)] object-contain' : 'h-auto max-h-[78vh]'}`}
              />
            )}
          </figure>
          {cover.tall && <p className="mt-3 text-center text-xs text-sub">枠内をスクロールすると、LPの全体をご覧いただけます。</p>}
        </Container>
      )}

      {work.storyboard && (
        <section aria-labelledby="storyboard-title" className="mt-16 md:mt-20">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-3 border-t border-ink pt-6">
              <div>
                <h2 id="storyboard-title" className="eyebrow text-ink">
                  Page Structure
                </h2>
                <p className="mt-1 text-sm text-sub">縦長のLPを章ごとに切り分け、構成の流れが一覧できるように並べています。</p>
              </div>
              <a href={work.storyboard.full} target="_blank" rel="noopener noreferrer" className="link-underline text-sm">
                LP全体を1枚で見る ↗<span className="sr-only">（新しいタブで開きます）</span>
              </a>
            </div>
          </Container>
          <div className="mx-auto mt-8 max-w-[1180px]">
            <ol
              className="flex snap-x snap-mandatory scroll-px-6 gap-5 overflow-x-auto px-6 pb-6 md:scroll-px-10 md:px-10"
              tabIndex={0}
              aria-label="LPの章（横にスクロールできます）"
            >
              {work.storyboard.images.map((c, i) => (
                <li key={c.src} className="w-[64vw] max-w-[240px] shrink-0 snap-start">
                  <p className="mb-3 flex gap-2 text-xs leading-snug">
                    <span className="font-['Inter'] tabular-nums text-faint">{String(i + 1).padStart(2, '0')}</span>
                    <span>{c.label}</span>
                  </p>
                  <a href={c.src} target="_blank" rel="noopener noreferrer" className="block border border-line bg-paper hover:opacity-90">
                    <img src={c.src} alt={`LPの${c.label}部分`} loading="lazy" decoding="async" className="block w-full" />
                  </a>
                </li>
              ))}
            </ol>
          </div>
          <Container>
            <p className="text-xs text-sub">横にスクロールすると、続きの章をご覧いただけます。画像をクリックすると拡大表示します。</p>
          </Container>
        </section>
      )}

      <Container className="mt-16 md:mt-20">
        <ReviewNotes notes={work.reviewNotes} />
        <Block label="Project" ja="制作物の概要" value={work.project} review={review} />
        <Block label="Background" ja="制作背景・目的" value={work.background} review={review} />
        <Block label="Challenge" ja="解決したい課題" value={work.challenge} review={review} />
        <Block label="Concept" ja="デザインコンセプト" value={work.concept} review={review} />
        <ProcessBlock work={work} review={review} />
        <Block label="Outcome" ja="成果・工夫" value={work.outcome} review={review} />
      </Container>

      {work.gallery.length > 0 && (
        <Container className="mt-12 md:mt-16">
          <div className="grid gap-10 md:gap-14">
            {work.gallery.map((g) => (
              <figure key={g.src}>
                <div className={work.plainImages ? '' : 'bg-tint'}>
                  <Img image={g} className="mx-auto block h-auto max-h-[85vh] w-auto max-w-full" />
                </div>
                {g.caption && <figcaption className="mt-3 text-xs text-sub">{g.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </Container>
      )}

      {work.related && work.related.length > 0 && (
        <Container className="mt-16">
          <div className="border-t border-line pt-6 text-sm">
            <span className="eyebrow mr-4">Related</span>
            {work.related
              .map(findWork)
              .filter((w): w is Work => !!w && (w.published || review))
              .map((w) => (
                <Link key={w.slug} to={`/works/${w.slug}`} className="link-underline mr-6">
                  {w.title}
                </Link>
              ))}
          </div>
        </Container>
      )}

      <Container className="mb-8 mt-20 md:mt-28">
        <nav aria-label="作品間の移動" className="grid grid-cols-2 border-y border-ink text-sm">
          <div className="border-r border-line py-6 pr-4">
            {prev && (
              <Link to={`/works/${prev.slug}`} className="group block">
                <span className="eyebrow">← Prev</span>
                <span className="mt-1 block leading-snug group-hover:underline">{prev.title}</span>
              </Link>
            )}
          </div>
          <div className="py-6 pl-4 text-right">
            {next && (
              <Link to={`/works/${next.slug}`} className="group block">
                <span className="eyebrow">Next →</span>
                <span className="mt-1 block leading-snug group-hover:underline">{next.title}</span>
              </Link>
            )}
          </div>
        </nav>
        <p className="mt-8 text-center">
          <Link to={`/#${category.id}`} className="link-underline text-sm">
            作品一覧へ戻る
          </Link>
        </p>
      </Container>
    </article>
  );
}

function ProcessBlock({ work, review }: { work: Work; review: boolean }) {
  if (!work.process && !review) return null;
  return (
    <section className="grid gap-3 border-t border-line py-8 md:grid-cols-12 md:gap-10 md:py-10">
      <h2 className="md:col-span-3">
        <span className="eyebrow block text-ink">Process</span>
        <span className="text-xs text-faint">制作プロセス</span>
      </h2>
      <div className="md:col-span-8">
        {work.process ? (
          <ol className="space-y-6">
            {work.process.map((p, i) => (
              <li key={p.title} className="grid grid-cols-[2.5rem_1fr] gap-2">
                <span className="font-['Inter'] text-sm tabular-nums text-faint">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <p className="font-bold">{p.title}</p>
                  <p className="mt-1 text-[0.95rem] leading-[1.9] text-sub">{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <Pending />
        )}
      </div>
    </section>
  );
}
