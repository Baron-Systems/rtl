// Server component wrapper for static export
import AdminPageClient from './page.client';

// Required for static export with dynamic routes
export function generateStaticParams() {
  return [
    { locale: 'en' },
    { locale: 'ar' },
  ];
}

export default function AdminPage({ params }: { params: { locale: string } }) {
  return <AdminPageClient params={params} />;
}
