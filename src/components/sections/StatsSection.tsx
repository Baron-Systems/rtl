'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useHydratedConfig } from '@/hooks/useHydratedConfig';
import { translations } from '@/lib/translations';

export default function StatsSection({ locale }: { locale: string }) {
  const { config } = useHydratedConfig();
  const t = translations[locale as keyof typeof translations];
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  // Deterministic positions based on index to avoid hydration mismatch
  const getPosition = (index: number) => {
    const positions = [
      { left: 10, top: 15 },
      { left: 25, top: 30 },
      { left: 45, top: 20 },
      { left: 60, top: 40 },
      { left: 75, top: 25 },
      { left: 85, top: 50 },
      { left: 15, top: 60 },
      { left: 35, top: 70 },
      { left: 55, top: 65 },
      { left: 70, top: 80 },
      { left: 20, top: 35 },
      { left: 40, top: 55 },
      { left: 65, top: 45 },
      { left: 80, top: 60 },
      { left: 30, top: 75 },
      { left: 50, top: 85 },
      { left: 90, top: 30 },
      { left: 5, top: 50 },
      { left: 95, top: 70 },
      { left: 12, top: 90 },
    ];
    return positions[index % positions.length];
  };

  return (
    <section 
      className="section text-white relative overflow-hidden"
      style={{
        background: `linear-gradient(to bottom right, var(--primary-color), var(--secondary-color))`
      }}
    >
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        {[...Array(20)].map((_, i) => {
          const pos = getPosition(i);
          return (
            <motion.div
              key={i}
              animate={{
                y: [0, -30, 0],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 3 + i * 0.2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute w-32 h-32 border-2 border-white rounded-full"
              style={{
                left: `${pos.left}%`,
                top: `${pos.top}%`,
              }}
            />
          );
        })}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center mb-16"
        >
          {config.sectionLabels?.stats?.title?.[locale as 'en' | 'ar'] || t.statsTitle}
        </motion.h2>

        <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {config.stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.1 }}
              className="text-center"
            >
              <motion.div
                animate={{
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.3,
                }}
                className="text-6xl mb-4"
              >
                {stat.icon}
              </motion.div>
              <motion.div
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : {}}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.8 }}
                className="text-4xl md:text-5xl font-bold mb-2"
              >
                {stat.value}
              </motion.div>
              <div className="text-lg opacity-90">
                {stat.label[locale as 'en' | 'ar']}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

