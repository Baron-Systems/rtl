'use client';

import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion, AnimatePresence } from 'framer-motion';
import { useHydratedConfig } from '@/hooks/useHydratedConfig';
import { translations } from '@/lib/translations';
import type { SiteConfig } from '@/store/configStore';

export default function BlogSection({ locale }: { locale: string }) {
  const { config } = useHydratedConfig();
  const t = translations[locale as keyof typeof translations];
  const [selectedPost, setSelectedPost] = useState<SiteConfig['blogPosts'][0] | null>(null);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  if (!config.blogPosts || config.blogPosts.length === 0) {
    return null;
  }

  return (
    <section id="blog" className="bg-gray-50 pt-3 md:pt-4 pb-16 md:pb-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">{config.sectionLabels?.blog?.title?.[locale as 'en' | 'ar'] || t.blogTitle}</h2>
          <p className="section-subtitle">{config.sectionLabels?.blog?.subtitle?.[locale as 'en' | 'ar'] || t.blogSubtitle}</p>
        </motion.div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {config.blogPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              {post.image && (
                <div className="h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title[locale as 'en' | 'ar']}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
              )}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span
                    className="px-3 py-1 rounded-full text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--primary-color)',
                      color: 'white',
                    }}
                  >
                    {post.category[locale as 'en' | 'ar']}
                  </span>
                  <span className="text-sm text-gray-500">{post.date}</span>
                </div>
                <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--foreground)' }}>
                  {post.title[locale as 'en' | 'ar']}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {post.excerpt[locale as 'en' | 'ar']}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    {t.by} {post.author}
                  </span>
                  <button
                    onClick={() => setSelectedPost(post)}
                    className="text-sm font-semibold hover:underline transition-colors"
                    style={{ color: 'var(--primary-color)' }}
                  >
                    {t.readMore} →
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Blog Post Modal */}
      <AnimatePresence>
        {selectedPost && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedPost(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              >
                {selectedPost.image && (
                  <div className="h-64 overflow-hidden">
                    <img
                      src={selectedPost.image}
                      alt={selectedPost.title[locale as 'en' | 'ar']}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="px-4 py-2 rounded-full text-sm font-semibold"
                      style={{
                        backgroundColor: 'var(--primary-color)',
                        color: 'white',
                      }}
                    >
                      {selectedPost.category[locale as 'en' | 'ar']}
                    </span>
                    <button
                      onClick={() => setSelectedPost(null)}
                      className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                      aria-label="Close"
                    >
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                  </div>
                  <h2
                    className="text-3xl font-bold mb-4"
                    style={{ color: 'var(--foreground)' }}
                  >
                    {selectedPost.title[locale as 'en' | 'ar']}
                  </h2>
                  <div className="flex items-center space-x-4 rtl:space-x-reverse mb-6 text-gray-600">
                    <span className="text-sm">
                      {t.by} <strong>{selectedPost.author}</strong>
                    </span>
                    <span className="text-sm">•</span>
                    <span className="text-sm">{selectedPost.date}</span>
                  </div>
                  <div
                    className="prose prose-lg max-w-none"
                    style={{ color: 'var(--foreground)' }}
                  >
                    <p className="text-gray-700 whitespace-pre-line leading-relaxed">
                      {selectedPost.content[locale as 'en' | 'ar']}
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}

