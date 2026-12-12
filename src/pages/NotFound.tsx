import { Link } from 'react-router-dom';
import { Container } from '@/components/Layout';
import { useMeta } from '@/lib/meta';

export default function NotFound() {
  useMeta('ページが見つかりません');
  return (
    <Container className="py-32 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 text-2xl font-bold">ページが見つかりません</h1>
      <Link to="/" className="link-underline mt-8 inline-block text-sm">
        トップへ戻る
      </Link>
    </Container>
  );
}
