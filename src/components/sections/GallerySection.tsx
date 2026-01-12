'use client';

import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion, AnimatePresence } from 'framer-motion';
import { useHydratedConfig } from '@/hooks/useHydratedConfig';
import { translations } from '@/lib/translations';
import type { SiteConfig } from '@/store/configStore';

export default function GallerySection({ locale }: { locale: string }) {
  const { config } = useHydratedConfig();
  const t = translations[locale as keyof typeof translations];
  const [selectedImage, setSelectedImage] = useState<SiteConfig['galleryItems'][0] | null>(null);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  if (!config.galleryItems || config.galleryItems.length === 0) {
    return null;
  }

  return (
    <section id="gallery" className="section bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            {config.sectionLabels?.gallery?.title?.[locale as 'en' | 'ar'] || t.galleryTitle}
          </h2>
          <p className="section-subtitle">
            {config.sectionLabels?.gallery?.subtitle?.[locale as 'en' | 'ar'] || t.gallerySubtitle}
          </p>
        </motion.div>

        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {config.galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group cursor-pointer overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow"
              onClick={() => setSelectedImage(item)}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title[locale as 'en' | 'ar']}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h3 className="font-bold text-lg mb-1">
                    {item.title[locale as 'en' | 'ar']}
                  </h3>
                  {item.description && (
                    <p className="text-sm opacity-90 line-clamp-2">
                      {item.description[locale as 'en' | 'ar']}
                    </p>
                  )}
                  {item.category && (
                    <span className="inline-block mt-2 px-2 py-1 text-xs rounded-full bg-white/20">
                      {item.category[locale as 'en' | 'ar']}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-4xl max-h-[90vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 text-white bg-black/50 hover:bg-black/70 rounded-full p-2 transition-colors"
                aria-label="Close"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <img
                src={selectedImage.image}
                alt={selectedImage.title[locale as 'en' | 'ar']}
                className="w-full h-full object-contain rounded-lg"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-6 rounded-b-lg">
                <h3 className="text-white text-2xl font-bold mb-2">
                  {selectedImage.title[locale as 'en' | 'ar']}
                </h3>
                {selectedImage.description && (
                  <p className="text-white/90">
                    {selectedImage.description[locale as 'en' | 'ar']}
                  </p>
                )}
                {selectedImage.category && (
                  <span className="inline-block mt-3 px-3 py-1 text-sm rounded-full bg-white/20 text-white">
                    {selectedImage.category[locale as 'en' | 'ar']}
                  </span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

