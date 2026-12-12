import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

/**
 * レビュー表示モード。
 * URL に ?review を付けると有効、?review=0 で解除。
 * 有効中は要確認項目・非公開の枠・確認メモが表示される（セッション中は維持）。
 */
const KEY = 'portfolio-review';
const ReviewContext = createContext(false);

function readInitial(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  try {
    if (params.has('review')) {
      const on = params.get('review') !== '0';
      sessionStorage.setItem(KEY, on ? '1' : '0');
      return on;
    }
    return sessionStorage.getItem(KEY) === '1';
  } catch {
    return params.has('review') && params.get('review') !== '0';
  }
}

export function ReviewProvider({ children }: { children: ReactNode }) {
  const [review] = useState(readInitial);
  useEffect(() => {
    document.documentElement.dataset.review = review ? 'on' : 'off';
  }, [review]);
  return <ReviewContext.Provider value={review}>{children}</ReviewContext.Provider>;
}

export const useReview = () => useContext(ReviewContext);

/** 要確認バッジ（レビュー表示時のみ使う） */
export function Pending({ label = '要確認' }: { label?: string }) {
  return (
    <span className="inline-block rounded-sm border border-review/40 bg-review/5 px-1.5 py-0.5 text-[0.7rem] font-medium leading-none text-review">
      {label}
    </span>
  );
}

export function ReviewNotes({ notes, title = '確認事項' }: { notes: string[]; title?: string }) {
  const review = useReview();
  if (!review || notes.length === 0) return null;
  return (
    <aside className="my-10 border-l-2 border-review bg-review/5 px-5 py-4 text-sm leading-relaxed text-ink">
      <p className="mb-2 font-medium text-review">{title}（レビュー表示のみ）</p>
      <ul className="list-disc space-y-1 pl-5">
        {notes.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
    </aside>
  );
}
