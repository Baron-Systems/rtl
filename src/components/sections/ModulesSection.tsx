'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useHydratedConfig } from '@/hooks/useHydratedConfig';
import { translations } from '@/lib/translations';

export default function ModulesSection({ locale }: { locale: string }) {
  const { config } = useHydratedConfig();
  const t = translations[locale as keyof typeof translations];
  const [selectedModule, setSelectedModule] = useState(config.modules?.[0] || null);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Update selectedModule when config.modules changes
  useEffect(() => {
    if (config.modules && config.modules.length > 0) {
      if (!selectedModule || !config.modules.find(m => m.id === selectedModule.id)) {
        setSelectedModule(config.modules[0]);
      }
    }
  }, [config.modules]);

  // If no modules or no selected module, don't render
  if (!config.modules || config.modules.length === 0 || !selectedModule) {
    return null;
  }

  return (
    <section id="modules" className="section gradient-bg">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">{config.sectionLabels?.modules?.title?.[locale as 'en' | 'ar'] || t.modulesTitle}</h2>
          <p className="section-subtitle">{config.sectionLabels?.modules?.subtitle?.[locale as 'en' | 'ar'] || t.modulesSubtitle}</p>
        </motion.div>

        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Module Tabs */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            {config.modules.map((module, index) => (
              <motion.button
                key={module.id}
                onClick={() => setSelectedModule(module)}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full text-left p-6 rounded-xl transition-all duration-300 ${
                  selectedModule.id === module.id
                    ? 'bg-white shadow-xl border-2'
                    : 'bg-white/50 hover:bg-white hover:shadow-lg'
                }`}
                style={selectedModule.id === module.id ? { borderColor: 'var(--primary-color)' } : {}}
              >
                <div className="flex items-center space-x-4 rtl:space-x-reverse">
                  <div className="text-4xl">{module.icon}</div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">
                      {module.title[locale as 'en' | 'ar']}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {module.description[locale as 'en' | 'ar']}
                    </p>
                  </div>
                  <motion.div
                    animate={{
                      rotate: selectedModule.id === module.id ? 90 : 0,
                    }}
                  >
                    <svg
                      className="w-6 h-6 text-primary-dynamic"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </motion.div>
                </div>
              </motion.button>
            ))}
          </motion.div>

          {/* Module Details */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedModule.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-2xl shadow-2xl p-8"
              >
                <div className="flex items-center space-x-4 rtl:space-x-reverse mb-6">
                  <div className="text-6xl">{selectedModule.icon}</div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">
                      {selectedModule.title[locale as 'en' | 'ar']}
                    </h3>
                    <p className="text-gray-600 mt-1">
                      {selectedModule.description[locale as 'en' | 'ar']}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-900 mb-4">
                    {locale === 'ar' ? 'الميزات الرئيسية:' : 'Key Features:'}
                  </h4>
                  {selectedModule.features.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center space-x-3 rtl:space-x-reverse"
                    >
                      <div 
                        className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: 'var(--primary-color)', opacity: 0.1 }}
                      >
                        <svg
                          className="w-4 h-4 text-primary-dynamic"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Decorative Chart */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="mt-8 rounded-xl p-6"
                  style={{
                    background: `linear-gradient(to bottom right, var(--primary-color), var(--secondary-color))`,
                    opacity: 0.1
                  }}
                >
                  <div className="h-32 flex items-end space-x-2 rtl:space-x-reverse">
                    {[60, 85, 70, 95, 75, 90].map((height, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${height}%` }}
                        transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                        className="flex-1 rounded-t"
                        style={{
                          background: `linear-gradient(to top, var(--primary-color), var(--secondary-color))`
                        }}
                      />
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

