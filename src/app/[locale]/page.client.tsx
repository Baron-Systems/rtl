'use client';

import { useHydratedConfig } from '@/hooks/useHydratedConfig';
import HeroSection from '@/components/sections/HeroSection';
import FeaturesSection from '@/components/sections/FeaturesSection';
import ModulesSection from '@/components/sections/ModulesSection';
import StatsSection from '@/components/sections/StatsSection';
import DashboardSection from '@/components/sections/DashboardSection';
import MobileAppSection from '@/components/sections/MobileAppSection';
import BlogSection from '@/components/sections/BlogSection';
import GallerySection from '@/components/sections/GallerySection';
import CTASection from '@/components/sections/CTASection';
import ContactSection from '@/components/sections/ContactSection';

export default function HomePageClient({ params }: { params: { locale: string } }) {
  const { config } = useHydratedConfig();
  const visibility = config.sectionVisibility || {
    features: true,
    modules: true,
    stats: true,
    dashboard: true,
    mobileApp: true,
    blog: true,
    gallery: true,
    cta: true,
    contact: true,
  };

  return (
    <>
      <HeroSection locale={params.locale} />
      {visibility.features && <FeaturesSection locale={params.locale} />}
      {visibility.modules && <ModulesSection locale={params.locale} />}
      {visibility.stats && <StatsSection locale={params.locale} />}
      {visibility.dashboard && <DashboardSection locale={params.locale} />}
      {visibility.mobileApp && <MobileAppSection locale={params.locale} />}
      {visibility.blog && <BlogSection locale={params.locale} />}
      {visibility.gallery && <GallerySection locale={params.locale} />}
      {visibility.cta && <CTASection locale={params.locale} />}
      {visibility.contact && <ContactSection locale={params.locale} />}
    </>
  );
}

