import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { categories, worksByCategory } from '@/data/works';
import { useReview } from '@/lib/review';

export const Container = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-[1180px] px-6 md:px-10 ${className}`}>{children}</div>
);

export default function Layout() {
  const review = useReview();
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  useEffect(() => setOpen(false), [pathname, hash]);

  const nav = [
    { href: '/#profile', label: 'Profile' },
    ...categories
      .filter((c) => worksByCategory(c.id, review).length > 0)
      .map((c) => ({ href: `/#${c.id}`, label: c.label })),
    { href: '/#contact', label: 'Contact' },
  ];

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        本文へスキップ
      </a>

      {review && (
        <div className="bg-review px-4 py-2 text-center text-xs text-white">
          レビュー表示中：要確認の項目と非公開の枠を表示しています（<a className="underline" href="?review=0">解除</a>）
        </div>
      )}

      <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur">
        <Container className="flex h-16 items-center justify-between">
          <Link to="/" className="text-[0.8rem] font-semibold tracking-[0.2em]">
            WAKANA YAMAMOTO
          </Link>
          <nav aria-label="メインナビゲーション" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link to={n.href} className="link-underline text-[0.8rem] tracking-wide text-sub hover:text-ink">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <button
            type="button"
            className="-mr-2 p-2 text-[0.75rem] tracking-[0.15em] lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? 'CLOSE' : 'MENU'}
          </button>
        </Container>
        {open && (
          <nav id="mobile-nav" aria-label="メインナビゲーション" className="border-t border-line lg:hidden">
            <Container>
              <ul className="py-4">
                {nav.map((n) => (
                  <li key={n.href} className="border-b border-line last:border-0">
                    <Link to={n.href} className="block py-4 text-base">
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Container>
          </nav>
        )}
      </header>

      <main id="main">
        <Outlet />
      </main>

      <footer className="border-t border-line py-10">
        <Container className="flex flex-col gap-3 text-xs text-sub sm:flex-row sm:items-center sm:justify-between">
          <span className="tracking-[0.2em] text-ink">WAKANA YAMAMOTO</span>
          <span>掲載作品の権利は各クライアントに帰属します。無断転載はご遠慮ください。</span>
          <span>© 2026 Wakana Yamamoto</span>
        </Container>
      </footer>
    </>
  );
}
