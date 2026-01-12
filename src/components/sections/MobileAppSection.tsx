'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useHydratedConfig } from '@/hooks/useHydratedConfig';
import { translations } from '@/lib/translations';

export default function MobileAppSection({ locale }: { locale: string }) {
  const { config } = useHydratedConfig();
  const t = translations[locale as keyof typeof translations];
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="section bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="section-title text-left">
              {config.sectionLabels?.mobileApp?.title?.[locale as 'en' | 'ar'] || t.mobileTitle}
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              {config.sectionLabels?.mobileApp?.subtitle?.[locale as 'en' | 'ar'] || t.mobileSubtitle}
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { icon: '📊', label: t.trackSales },
                { icon: '🔔', label: t.instantNotifications },
                { icon: '📄', label: t.createInvoices },
                { icon: '📈', label: t.variousReports },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center space-x-3 rtl:space-x-reverse bg-white rounded-lg p-4 shadow-md"
                >
                  <div className="text-2xl">{['📱', '🔔', '📄', '📊'][index]}</div>
                  <span className="font-medium">
                    {[t.trackSales, t.instantNotifications, t.createInvoices, t.variousReports][index]}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Side - Mobile Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative"
            >
              {/* Phone Frame */}
              <div className="w-64 h-[500px] bg-gray-900 rounded-[40px] p-3 shadow-2xl">
                <div className="w-full h-full bg-white rounded-[32px] overflow-hidden">
                  {/* Phone Content */}
                  <div 
                    className="h-full p-4"
                    style={{
                      background: `linear-gradient(to bottom right, var(--primary-color), var(--secondary-color))`,
                      opacity: 0.1
                    }}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-xl font-bold">{config.siteName}</div>
                      <div className="flex space-x-1">
                        <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                        <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                        <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                      </div>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-2 gap-2 mb-4">
                      {config.stats.map((stat) => (
                        <motion.div
                          key={stat.id}
                          animate={{ scale: [1, 1.05, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="bg-white rounded-lg p-3 shadow"
                        >
                          <div className="text-2xl mb-1">{stat.icon}</div>
                          <div className="text-lg font-bold text-primary-dynamic">{stat.value}</div>
                          <div className="text-xs text-gray-600">{stat.label[locale as 'en' | 'ar'].slice(0, 10)}</div>
                        </motion.div>
                      ))}
                    </div>

                    {/* Chart */}
                    <div className="bg-white rounded-lg p-3 shadow">
                      <div className="h-24 flex items-end space-x-1">
                        {[40, 60, 45, 75, 55, 80].map((height, i) => (
                          <motion.div
                            key={i}
                            animate={{ height: [`${height * 0.8}%`, `${height}%`, `${height * 0.8}%`] }}
                            transition={{ duration: 2, repeat: Infinity, delay: i * 0.1 }}
                            className="flex-1 rounded-t"
                            style={{
                              background: `linear-gradient(to top, var(--primary-color), var(--secondary-color))`
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Icons */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 10, 0],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -top-4 -right-4 bg-white rounded-full p-3 shadow-xl"
              >
                📱
              </motion.div>

              <motion.div
                animate={{
                  y: [0, 10, 0],
                  rotate: [0, -10, 0],
                }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="absolute -bottom-4 -left-4 bg-white rounded-full p-3 shadow-xl"
              >
                📊
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

