import { Link } from 'react-router-dom';
import { Container } from '@/components/Layout';
import { WorkCard } from '@/components/WorkParts';
import HeroGallery from '@/components/HeroGallery';
import { categories, findWork, worksByCategory } from '@/data/works';
import { dutyMap, profile, profileReviewNotes } from '@/data/profile';
import { ReviewNotes, useReview } from '@/lib/review';
import { useMeta } from '@/lib/meta';
import photo from '@/assets/works/profile/photo.webp';

function SectionHead({ number, label, title, lead }: { number?: string; label: string; title: string; lead?: string }) {
  return (
    <div className="mb-12 grid gap-4 border-t border-ink pt-6 md:mb-16 md:grid-cols-12 md:gap-10">
      <div className="md:col-span-4">
        <p className="eyebrow">
          {number && <span className="mr-3 text-ink">{number}</span>}
          {label}
        </p>
      </div>
      <div className="md:col-span-8">
        <h2 className="text-2xl font-bold leading-snug md:text-[2rem]">{title}</h2>
        {lead && <p className="mt-3 text-[0.95rem] text-sub">{lead}</p>}
      </div>
    </div>
  );
}

export default function Home() {
  const review = useReview();
  useMeta(null);

  return (
    <>
      {/* ───── HERO（作品ギャラリー） ───── */}
      <section aria-labelledby="hero-title" className="pb-16 pt-8 md:pb-24 md:pt-12">
        <Container>
          <div className="mb-7 grid items-end gap-5 md:mb-9 md:grid-cols-12">
            <div className="md:col-span-8">
              <p className="eyebrow mb-4">{profile.title}</p>
              <h1 id="hero-title" className="text-[1.6rem] font-bold leading-[1.5] tracking-[0.04em] sm:text-[2rem] md:text-[2.5rem]">
                {profile.heroCopy.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h1>
            </div>
            <div className="md:col-span-4 md:text-right">
              <p className="text-base font-bold">{profile.nameJa}</p>
              <p className="font-['Inter'] text-xs tracking-wide text-sub">{profile.nameEn}</p>
            </div>
          </div>
        </Container>

        <HeroGallery />

        <Container className="mt-12 md:mt-16">
          <div className="grid gap-6 md:grid-cols-12">
            <p className="text-[0.95rem] leading-[2] text-sub md:col-span-7">{profile.heroLead}</p>
            <div className="md:col-span-4 md:col-start-9 md:text-right">
              <Link to={`/#${categories[0].id}`} className="link-underline text-sm font-medium">
                作品一覧を見る →
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* ───── PROFILE ───── */}
      <section id="profile" aria-labelledby="profile-title" className="scroll-mt-20 py-16 md:py-24">
        <Container>
          <ReviewNotes notes={profileReviewNotes} title="プロフィールの確認事項" />
          <div className="mb-12 grid gap-4 border-t border-ink pt-6 md:mb-16 md:grid-cols-12 md:gap-10">
            <p className="eyebrow md:col-span-4">Profile</p>
            <h2 id="profile-title" className="text-2xl font-bold md:col-span-8 md:text-[2rem]">
              プロフィール
            </h2>
          </div>

          <div className="grid gap-12 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-4">
              <img src={photo} alt="山本和加奈のポートレート写真" className="aspect-square w-40 object-cover md:w-full md:max-w-[260px]" loading="lazy" />
            </div>
            <div className="space-y-5 text-[0.95rem] leading-[2] md:col-span-8">
              {profile.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          {/* Strengths */}
          <div className="mt-20 grid gap-6 md:grid-cols-12 md:gap-10">
            <h3 className="eyebrow md:col-span-4">Strengths｜強み</h3>
            <ol className="grid gap-px bg-line sm:grid-cols-2 md:col-span-8">
              {profile.strengths.map((s, i) => (
                <li key={s.title} className="bg-paper p-6 sm:p-7">
                  <span className="font-['Inter'] text-xs text-faint">{String(i + 1).padStart(2, '0')}</span>
                  <p className="mt-2 font-bold">{s.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-sub">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* Career */}
          <div className="mt-20 grid gap-6 md:grid-cols-12 md:gap-10">
            <h3 className="eyebrow md:col-span-4">Career｜経歴</h3>
            <ol className="md:col-span-8">
              {profile.experiences.map((e) => (
                <li key={e.period} className="grid gap-2 border-b border-line py-6 first:pt-0 sm:grid-cols-[8rem_1fr]">
                  <p className="font-['Inter'] text-sm tabular-nums text-sub">{e.period}</p>
                  <div>
                    <p className="font-bold">{e.position}</p>
                    <p className="text-sm text-sub">{e.company}</p>
                    <ul className="mt-3 space-y-1 text-sm leading-relaxed">
                      {e.bullets.map((b) => (
                        <li key={b} className="relative pl-4 before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-2 before:bg-faint">
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Tools */}
          <div className="mt-20 grid gap-6 md:grid-cols-12 md:gap-10">
            <h3 className="eyebrow md:col-span-4">Tools & Skills｜使用ツール</h3>
            <dl className="grid gap-6 sm:grid-cols-2 md:col-span-8">
              {profile.toolGroups.map((g) => (
                <div key={g.label} className="border-t border-line pt-3">
                  <dt className="font-['Inter'] text-xs tracking-[0.15em] text-faint uppercase">{g.label}</dt>
                  <dd className="mt-2 text-sm leading-[1.9]">{g.items.join('　/　')}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Philosophy */}
          <div className="mt-20 grid gap-6 md:grid-cols-12 md:gap-10">
            <h3 className="eyebrow md:col-span-4">Approach｜制作の考え方</h3>
            <div className="grid gap-8 sm:grid-cols-3 md:col-span-8">
              {profile.philosophy.map((p) => (
                <div key={p.title}>
                  <p className="font-bold">{p.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-sub">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ───── INDEX：業務と実績の対応 ───── */}
      <section aria-labelledby="index-title" className="bg-tint py-16 md:py-24">
        <Container>
          <div className="mb-10 grid gap-4 md:grid-cols-12 md:gap-10">
            <p className="eyebrow md:col-span-4">Index</p>
            <div className="md:col-span-8">
              <h2 id="index-title" className="text-2xl font-bold md:text-[2rem]">
                求められるスキルと関連する作品
              </h2>
              <p className="mt-3 text-[0.95rem] text-sub">ブランディングとWebを中心に、スキルごとに関連する作品をまとめました。</p>
            </div>
          </div>
          <div className="md:grid md:grid-cols-12 md:gap-10">
            <dl className="md:col-span-8 md:col-start-5">
              {dutyMap.map((d) => {
                const items = d.slugs.map(findWork).filter((w) => w && (w.published || review));
                return (
                  <div key={d.duty} className="grid gap-2 border-b border-line py-5 first:border-t sm:grid-cols-[14rem_1fr]">
                    <dt className="text-sm font-bold">{d.duty}</dt>
                    <dd className="text-sm">
                      <ul className="flex flex-wrap gap-x-5 gap-y-1">
                        {items.map((w) => (
                          <li key={w!.slug}>
                            <Link to={`/works/${w!.slug}`} className="link-underline text-ink">
                              {w!.kind}
                            </Link>
                          </li>
                        ))}
                      </ul>
                      {d.note && <p className="mt-2 text-xs text-sub">{d.note}</p>}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </Container>
      </section>

      {/* ───── WORKS ───── */}
      {categories.map((c) => {
        const list = worksByCategory(c.id, review);
        if (list.length === 0) return null;
        return (
          <section key={c.id} id={c.id} aria-label={c.label} className="scroll-mt-20 py-16 md:py-24">
            <Container>
              <SectionHead number={c.number} label={c.label} title={c.labelJa} lead={c.lead} />
              <div className="grid gap-x-10 gap-y-16 md:grid-cols-2 md:gap-y-20">
                {list.map((w, i) => (
                  <WorkCard key={w.slug} work={w} index={i} />
                ))}
              </div>
              {c.bridge && findWork(c.bridge.slug) && (
                <Link
                  to={`/works/${c.bridge.slug}`}
                  className="group mt-16 flex items-center justify-between gap-6 border-y border-ink py-6 md:mt-20"
                >
                  <span>
                    <span className="eyebrow block">Next Case</span>
                    <span className="mt-1 block text-base font-bold md:text-lg">
                      {c.bridge.text}：{findWork(c.bridge.slug)!.title}
                    </span>
                  </span>
                  <span aria-hidden="true" className="text-xl transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              )}
            </Container>
          </section>
        );
      })}

      {/* ───── CONTACT ───── */}
      <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 border-t border-line py-20 md:py-28">
        <Container>
          <div className="grid gap-6 md:grid-cols-12 md:gap-10">
            <p className="eyebrow md:col-span-4">Contact</p>
            <div className="md:col-span-8">
              <h2 id="contact-title" className="text-2xl font-bold md:text-[2rem]">
                お問い合わせ
              </h2>
              <p className="mt-4 text-[0.95rem] text-sub">ご覧いただき、ありがとうございました。</p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-10">
                <a
                  href={profile.contact.formUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center bg-ink px-8 text-sm font-medium text-paper hover:opacity-85"
                >
                  フォームから連絡する
                </a>
                <a href={`mailto:${profile.contact.email}`} className="link-underline text-sm">
                  {profile.contact.email}
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
