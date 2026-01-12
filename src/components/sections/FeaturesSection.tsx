'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useHydratedConfig } from '@/hooks/useHydratedConfig';
import { translations } from '@/lib/translations';

export default function FeaturesSection({ locale }: { locale: string }) {
  const { config } = useHydratedConfig();
  const t = translations[locale as keyof typeof translations];
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="features" className="section bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">{config.sectionLabels?.features?.title?.[locale as 'en' | 'ar'] || t.whyChooseUs}</h2>
          <p className="section-subtitle">{config.sectionLabels?.features?.subtitle?.[locale as 'en' | 'ar'] || t.featuresSectionSubtitle}</p>
        </motion.div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {config.features.map((feature, index) => (
            <motion.div
              key={feature.id}
              variants={itemVariants}
              whileHover={{
                scale: 1.05,
                transition: { duration: 0.2 },
              }}
              className="card group"
            >
              <motion.div
                animate={{
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.2,
                }}
                className="text-6xl mb-4"
              >
                {feature.icon}
              </motion.div>
              <h3 
                className="text-xl font-bold text-gray-900 mb-3 transition-colors group-hover:text-primary-dynamic"
                style={{ '--primary-color': 'var(--primary-color)' } as React.CSSProperties}
              >
                {feature.title[locale as 'en' | 'ar']}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description[locale as 'en' | 'ar']}
              </p>
              
              {/* Decorative Element */}
              <div 
                className="mt-4 h-1 w-0 group-hover:w-full transition-all duration-300 rounded-full"
                style={{
                  background: `linear-gradient(to right, var(--primary-color), var(--secondary-color))`
                }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

