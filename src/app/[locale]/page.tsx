// Server component wrapper for static export
import HomePageClient from './page.client';

// Required for static export with dynamic routes
export function generateStaticParams() {
  return [
    { locale: 'en' },
    { locale: 'ar' },
  ];
}

export default function HomePage({ params }: { params: { locale: string } }) {
  return <HomePageClient params={params} />;
}
