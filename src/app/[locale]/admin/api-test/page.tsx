// Server component wrapper for static export
import ApiTestPageClient from './page.client';

// Required for static export with dynamic routes
export function generateStaticParams() {
  return [
    { locale: 'en' },
    { locale: 'ar' },
  ];
}

export default function ApiTestPage({ params }: { params: { locale: string } }) {
  return <ApiTestPageClient />;
}
