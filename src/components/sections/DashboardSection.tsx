'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useHydratedConfig } from '@/hooks/useHydratedConfig';
import { translations } from '@/lib/translations';

export default function DashboardSection({ locale }: { locale: string }) {
  const { config } = useHydratedConfig();
  const t = translations[locale as keyof typeof translations];
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="dashboard" className="bg-gray-50 py-8 md:py-12 pb-3 md:pb-4">
      <div ref={ref} className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-title">{config.sectionLabels?.dashboard?.title?.[locale as 'en' | 'ar'] || t.dashboardTitle}</h2>
          <p className="section-subtitle">{config.sectionLabels?.dashboard?.subtitle?.[locale as 'en' | 'ar'] || t.dashboardSubtitle}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="relative max-w-5xl mx-auto"
        >
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div 
              className="px-6 py-4 flex items-center justify-between"
              style={{
                background: `linear-gradient(to right, var(--primary-color), var(--secondary-color))`
              }}
            >
              <div className="flex items-center space-x-3 rtl:space-x-reverse">
                <div className="text-white text-xl font-bold">{config.siteName}</div>
              </div>
              <div className="flex space-x-2 rtl:space-x-reverse">
                <div className="w-3 h-3 rounded-full bg-white/50"></div>
                <div className="w-3 h-3 bg-white/50 rounded-full"></div>
                <div className="w-3 h-3 bg-white rounded-full"></div>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-4 gap-4">
                {config.stats.map((stat, i) => (
                  <motion.div
                    key={stat.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="bg-white rounded-lg p-4 shadow-md"
                  >
                    <div className="text-2xl mb-1">{stat.icon}</div>
                    <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                    <div className="text-xs text-gray-600">{stat.label[locale as 'en' | 'ar']}</div>
                  </motion.div>
                ))}
              </div>
              
              <div className="bg-white rounded-lg p-4">
                <div className="h-24 flex items-end space-x-1 rtl:space-x-reverse">
                  {[50, 70, 55, 85, 65, 95, 80, 70, 85, 95, 80, 95].map((height, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={inView ? { height: `${height}%` } : {}}
                      transition={{ delay: 1 + i * 0.05, duration: 0.5 }}
                      className="flex-1 rounded-t mx-0.5"
                      style={{
                        background: `linear-gradient(to top, var(--primary-color), var(--secondary-color))`
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
