import { useEffect } from 'react';

const SITE = '山本和加奈 | Designer — Web / Graphic / Branding';

/** ページごとの title と meta description を設定する */
export function useMeta(title: string | null, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} | 山本和加奈` : SITE;
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    }
  }, [title, description]);
}
