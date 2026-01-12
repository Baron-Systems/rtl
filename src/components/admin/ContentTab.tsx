'use client';

import { useState } from 'react';
import { useConfigStore } from '@/store/configStore';
import { motion } from 'framer-motion';

export default function ContentTab({ locale }: { locale: string }) {
  const { config, updateConfig } = useConfigStore();
  const [editingFeatureId, setEditingFeatureId] = useState<string | null>(null);
  const [editingModuleId, setEditingModuleId] = useState<string | null>(null);
  const [editingBlogId, setEditingBlogId] = useState<string | null>(null);
  const [editingGalleryId, setEditingGalleryId] = useState<string | null>(null);

  const updateFeature = (id: string, updates: any) => {
    const updatedFeatures = config.features.map((f) =>
      f.id === id ? { ...f, ...updates } : f
    );
    updateConfig({ features: updatedFeatures });
  };

  const updateModule = (id: string, updates: any) => {
    const updatedModules = config.modules.map((m) =>
      m.id === id ? { ...m, ...updates } : m
    );
    updateConfig({ modules: updatedModules });
  };

  const updateStat = (id: string, updates: any) => {
    const updatedStats = config.stats.map((s) =>
      s.id === id ? { ...s, ...updates } : s
    );
    updateConfig({ stats: updatedStats });
  };

  const addStat = () => {
    const newId = Date.now().toString();
    const newStat = {
      id: newId,
      value: '0',
      icon: '📊',
      label: { en: 'New Statistic', ar: 'إحصائية جديدة' },
    };
    updateConfig({ stats: [...config.stats, newStat] });
  };

  const deleteStat = (id: string) => {
    if (confirm(locale === 'ar' ? 'هل أنت متأكد من حذف هذه الإحصائية؟' : 'Are you sure you want to delete this statistic?')) {
      const updatedStats = config.stats.filter((s) => s.id !== id);
      updateConfig({ stats: updatedStats });
    }
  };

  const addFeature = () => {
    const newId = Date.now().toString();
    const newFeature = {
      id: newId,
      icon: '✨',
      title: { en: 'New Feature', ar: 'ميزة جديدة' },
      description: { en: 'Feature description', ar: 'وصف الميزة' },
    };
    updateConfig({ features: [...config.features, newFeature] });
    setEditingFeatureId(newId);
  };

  const deleteFeature = (id: string) => {
    if (confirm(locale === 'ar' ? 'هل أنت متأكد من حذف هذه الميزة؟' : 'Are you sure you want to delete this feature?')) {
      const updatedFeatures = config.features.filter((f) => f.id !== id);
      updateConfig({ features: updatedFeatures });
      if (editingFeatureId === id) {
        setEditingFeatureId(null);
      }
    }
  };

  const addModule = () => {
    const newId = Date.now().toString();
    const newModule = {
      id: newId,
      icon: '📦',
      title: { en: 'New Module', ar: 'وحدة جديدة' },
      description: { en: 'Module description', ar: 'وصف الوحدة' },
      features: ['Feature 1', 'Feature 2'],
    };
    updateConfig({ modules: [...config.modules, newModule] });
    setEditingModuleId(newId);
  };

  const deleteModule = (id: string) => {
    if (confirm(locale === 'ar' ? 'هل أنت متأكد من حذف هذه الوحدة؟' : 'Are you sure you want to delete this module?')) {
      const updatedModules = config.modules.filter((m) => m.id !== id);
      updateConfig({ modules: updatedModules });
      if (editingModuleId === id) {
        setEditingModuleId(null);
      }
    }
  };

  const updateBlogPost = (id: string, updates: any) => {
    const updatedPosts = config.blogPosts.map((p) =>
      p.id === id ? { ...p, ...updates } : p
    );
    updateConfig({ blogPosts: updatedPosts });
  };

  const addBlogPost = () => {
    const newId = Date.now().toString();
    const today = new Date().toISOString().split('T')[0];
    const newPost = {
      id: newId,
      title: { en: 'New Blog Post', ar: 'مقال جديد' },
      content: { en: 'Blog post content...', ar: 'محتوى المقال...' },
      excerpt: { en: 'Short description...', ar: 'وصف مختصر...' },
      author: 'Admin',
      date: today,
      category: { en: 'News', ar: 'أخبار' },
    };
    updateConfig({ blogPosts: [...config.blogPosts, newPost] });
    setEditingBlogId(newId);
  };

  const deleteBlogPost = (id: string) => {
    if (confirm(locale === 'ar' ? 'هل أنت متأكد من حذف هذا المقال؟' : 'Are you sure you want to delete this blog post?')) {
      const updatedPosts = config.blogPosts.filter((p) => p.id !== id);
      updateConfig({ blogPosts: updatedPosts });
      if (editingBlogId === id) {
        setEditingBlogId(null);
      }
    }
  };

  const updateGalleryItem = (id: string, updates: any) => {
    const galleryItems = config.galleryItems || [];
    const updatedItems = galleryItems.map((item) =>
      item.id === id ? { ...item, ...updates } : item
    );
    updateConfig({ galleryItems: updatedItems });
  };

  const addGalleryItem = () => {
    const galleryItems = config.galleryItems || [];
    const newId = Date.now().toString();
    const newItem = {
      id: newId,
      image: '',
      title: { en: 'New Gallery Item', ar: 'عنصر معرض جديد' },
      description: { en: '', ar: '' },
      category: { en: '', ar: '' },
    };
    updateConfig({ galleryItems: [...galleryItems, newItem] });
    setEditingGalleryId(newId);
  };

  const deleteGalleryItem = (id: string) => {
    if (confirm(locale === 'ar' ? 'هل أنت متأكد من حذف هذا العنصر؟' : 'Are you sure you want to delete this gallery item?')) {
      const galleryItems = config.galleryItems || [];
      const updatedItems = galleryItems.filter((item) => item.id !== id);
      updateConfig({ galleryItems: updatedItems });
      if (editingGalleryId === id) {
        setEditingGalleryId(null);
      }
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-2xl font-bold text-gray-900 mb-6">
          {locale === 'ar' ? 'إدارة المحتوى' : 'Content Management'}
        </h3>
      </div>

      {/* Statistics */}
      <div className="border-b pb-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-bold text-gray-900">
            {locale === 'ar' ? 'الإحصائيات' : 'Statistics'}
          </h4>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={addStat}
            className="px-4 py-2 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center space-x-2 rtl:space-x-reverse"
          >
            <span>+</span>
            <span>{locale === 'ar' ? 'إضافة إحصائية' : 'Add Statistic'}</span>
          </motion.button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {config.stats.map((stat) => (
            <div key={stat.id} className="bg-gray-50 rounded-lg p-4 relative">
              <button
                onClick={() => deleteStat(stat.id)}
                className="absolute top-2 right-2 p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title={locale === 'ar' ? 'حذف' : 'Delete'}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </button>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    {locale === 'ar' ? 'القيمة' : 'Value'}
                  </label>
                  <input
                    type="text"
                    value={stat.value}
                    onChange={(e) => updateStat(stat.id, { value: e.target.value })}
                    className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    {locale === 'ar' ? 'الرمز' : 'Icon'}
                  </label>
                  <input
                    type="text"
                    value={stat.icon}
                    onChange={(e) => updateStat(stat.id, { icon: e.target.value })}
                    className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    {locale === 'ar' ? 'التسمية (إنجليزي)' : 'Label (English)'}
                  </label>
                  <input
                    type="text"
                    value={stat.label.en}
                    onChange={(e) =>
                      updateStat(stat.id, {
                        label: { ...stat.label, en: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    {locale === 'ar' ? 'التسمية (عربي)' : 'Label (Arabic)'}
                  </label>
                  <input
                    type="text"
                    value={stat.label.ar}
                    onChange={(e) =>
                      updateStat(stat.id, {
                        label: { ...stat.label, ar: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none"
                    dir="rtl"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="border-b pb-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-bold text-gray-900">
            {locale === 'ar' ? 'المميزات' : 'Features'}
          </h4>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={addFeature}
            className="px-4 py-2 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center space-x-2 rtl:space-x-reverse"
          >
            <span>+</span>
            <span>{locale === 'ar' ? 'إضافة ميزة' : 'Add Feature'}</span>
          </motion.button>
        </div>
        <div className="space-y-4">
          {config.features.map((feature) => (
            <motion.div
              key={feature.id}
              initial={false}
              animate={{ height: editingFeatureId === feature.id ? 'auto' : '80px' }}
              className="bg-gray-50 rounded-lg overflow-hidden"
            >
              <div className="p-4 flex items-center justify-between">
                <div
                  className="flex items-center space-x-3 flex-1 cursor-pointer"
                  onClick={() =>
                    setEditingFeatureId(
                      editingFeatureId === feature.id ? null : feature.id
                    )
                  }
                >
                  <span className="text-3xl">{feature.icon}</span>
                  <div>
                    <p className="font-semibold">{feature.title[locale as 'en' | 'ar']}</p>
                    <p className="text-sm text-gray-600">
                      {feature.description[locale as 'en' | 'ar'].slice(0, 50)}...
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteFeature(feature.id);
                    }}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title={locale === 'ar' ? 'حذف' : 'Delete'}
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                  <svg
                    className={`w-6 h-6 transition-transform cursor-pointer ${
                      editingFeatureId === feature.id ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    onClick={() =>
                      setEditingFeatureId(
                        editingFeatureId === feature.id ? null : feature.id
                      )
                    }
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>

              {editingFeatureId === feature.id && (
                <div className="p-4 pt-0 space-y-3">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">
                      {locale === 'ar' ? 'الرمز' : 'Icon (Emoji)'}
                    </label>
                    <input
                      type="text"
                      value={feature.icon}
                      onChange={(e) => updateFeature(feature.id, { icon: e.target.value })}
                      className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        {locale === 'ar' ? 'العنوان (إنجليزي)' : 'Title (English)'}
                      </label>
                      <input
                        type="text"
                        value={feature.title.en}
                        onChange={(e) =>
                          updateFeature(feature.id, {
                            title: { ...feature.title, en: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        {locale === 'ar' ? 'العنوان (عربي)' : 'Title (Arabic)'}
                      </label>
                      <input
                        type="text"
                        value={feature.title.ar}
                        onChange={(e) =>
                          updateFeature(feature.id, {
                            title: { ...feature.title, ar: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none"
                        dir="rtl"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">
                      {locale === 'ar' ? 'الوصف (إنجليزي)' : 'Description (English)'}
                    </label>
                    <textarea
                      rows={2}
                      value={feature.description.en}
                      onChange={(e) =>
                        updateFeature(feature.id, {
                          description: { ...feature.description, en: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none resize-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">
                      {locale === 'ar' ? 'الوصف (عربي)' : 'Description (Arabic)'}
                    </label>
                    <textarea
                      rows={2}
                      value={feature.description.ar}
                      onChange={(e) =>
                        updateFeature(feature.id, {
                          description: { ...feature.description, ar: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none resize-none"
                      dir="rtl"
                    />
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modules */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-bold text-gray-900">
            {locale === 'ar' ? 'الوحدات' : 'Modules'}
          </h4>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={addModule}
            className="px-4 py-2 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center space-x-2 rtl:space-x-reverse"
          >
            <span>+</span>
            <span>{locale === 'ar' ? 'إضافة وحدة' : 'Add Module'}</span>
          </motion.button>
        </div>
        <div className="space-y-4">
          {config.modules.map((module) => (
            <motion.div
              key={module.id}
              initial={false}
              animate={{ height: editingModuleId === module.id ? 'auto' : '80px' }}
              className="bg-gray-50 rounded-lg overflow-hidden"
            >
              <div className="p-4 flex items-center justify-between">
                <div
                  className="flex items-center space-x-3 flex-1 cursor-pointer"
                  onClick={() =>
                    setEditingModuleId(
                      editingModuleId === module.id ? null : module.id
                    )
                  }
                >
                  <span className="text-3xl">{module.icon}</span>
                  <div>
                    <p className="font-semibold">{module.title[locale as 'en' | 'ar']}</p>
                    <p className="text-sm text-gray-600">
                      {module.description[locale as 'en' | 'ar'].slice(0, 50)}...
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteModule(module.id);
                    }}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title={locale === 'ar' ? 'حذف' : 'Delete'}
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                  <svg
                    className={`w-6 h-6 transition-transform cursor-pointer ${
                      editingModuleId === module.id ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    onClick={() =>
                      setEditingModuleId(
                        editingModuleId === module.id ? null : module.id
                      )
                    }
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>

              {editingModuleId === module.id && (
                <div className="p-4 pt-0 space-y-3">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">
                      {locale === 'ar' ? 'الرمز' : 'Icon (Emoji)'}
                    </label>
                    <input
                      type="text"
                      value={module.icon}
                      onChange={(e) => updateModule(module.id, { icon: e.target.value })}
                      className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        {locale === 'ar' ? 'العنوان (إنجليزي)' : 'Title (English)'}
                      </label>
                      <input
                        type="text"
                        value={module.title.en}
                        onChange={(e) =>
                          updateModule(module.id, {
                            title: { ...module.title, en: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        {locale === 'ar' ? 'العنوان (عربي)' : 'Title (Arabic)'}
                      </label>
                      <input
                        type="text"
                        value={module.title.ar}
                        onChange={(e) =>
                          updateModule(module.id, {
                            title: { ...module.title, ar: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none"
                        dir="rtl"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">
                      {locale === 'ar' ? 'الوصف (إنجليزي)' : 'Description (English)'}
                    </label>
                    <textarea
                      rows={2}
                      value={module.description.en}
                      onChange={(e) =>
                        updateModule(module.id, {
                          description: { ...module.description, en: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none resize-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">
                      {locale === 'ar' ? 'الوصف (عربي)' : 'Description (Arabic)'}
                    </label>
                    <textarea
                      rows={2}
                      value={module.description.ar}
                      onChange={(e) =>
                        updateModule(module.id, {
                          description: { ...module.description, ar: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none resize-none"
                      dir="rtl"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">
                      {locale === 'ar' ? 'المميزات (مفصولة بفواصل)' : 'Features (comma-separated)'}
                    </label>
                    <input
                      type="text"
                      value={module.features.join(', ')}
                      onChange={(e) =>
                        updateModule(module.id, {
                          features: e.target.value.split(',').map((f) => f.trim()).filter((f) => f),
                        })
                      }
                      className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none"
                      placeholder={locale === 'ar' ? 'ميزة 1، ميزة 2، ميزة 3' : 'Feature 1, Feature 2, Feature 3'}
                    />
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Blog Posts */}
      <div className="border-t pt-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-bold text-gray-900">
            {locale === 'ar' ? 'المدونة' : 'Blog Posts'}
          </h4>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={addBlogPost}
            className="px-4 py-2 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center space-x-2 rtl:space-x-reverse"
          >
            <span>+</span>
            <span>{locale === 'ar' ? 'إضافة مقال' : 'Add Blog Post'}</span>
          </motion.button>
        </div>
        <div className="space-y-4">
          {config.blogPosts.map((post) => (
            <motion.div
              key={post.id}
              initial={false}
              animate={{ height: editingBlogId === post.id ? 'auto' : '80px' }}
              className="bg-gray-50 rounded-lg overflow-hidden"
            >
              <div className="p-4 flex items-center justify-between">
                <div
                  className="flex items-center space-x-3 flex-1 cursor-pointer"
                  onClick={() =>
                    setEditingBlogId(
                      editingBlogId === post.id ? null : post.id
                    )
                  }
                >
                  <div className="flex-1">
                    <p className="font-semibold">{post.title[locale as 'en' | 'ar']}</p>
                    <p className="text-sm text-gray-600">
                      {post.excerpt[locale as 'en' | 'ar'].slice(0, 50)}...
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteBlogPost(post.id);
                    }}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title={locale === 'ar' ? 'حذف' : 'Delete'}
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                  <svg
                    className={`w-6 h-6 transition-transform cursor-pointer ${
                      editingBlogId === post.id ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    onClick={() =>
                      setEditingBlogId(
                        editingBlogId === post.id ? null : post.id
                      )
                    }
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>

              {editingBlogId === post.id && (
                <div className="p-4 pt-0 space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        {locale === 'ar' ? 'العنوان (إنجليزي)' : 'Title (English)'}
                      </label>
                      <input
                        type="text"
                        value={post.title.en}
                        onChange={(e) =>
                          updateBlogPost(post.id, {
                            title: { ...post.title, en: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        {locale === 'ar' ? 'العنوان (عربي)' : 'Title (Arabic)'}
                      </label>
                      <input
                        type="text"
                        value={post.title.ar}
                        onChange={(e) =>
                          updateBlogPost(post.id, {
                            title: { ...post.title, ar: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none"
                        dir="rtl"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        {locale === 'ar' ? 'الوصف المختصر (إنجليزي)' : 'Excerpt (English)'}
                      </label>
                      <textarea
                        rows={2}
                        value={post.excerpt.en}
                        onChange={(e) =>
                          updateBlogPost(post.id, {
                            excerpt: { ...post.excerpt, en: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        {locale === 'ar' ? 'الوصف المختصر (عربي)' : 'Excerpt (Arabic)'}
                      </label>
                      <textarea
                        rows={2}
                        value={post.excerpt.ar}
                        onChange={(e) =>
                          updateBlogPost(post.id, {
                            excerpt: { ...post.excerpt, ar: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none resize-none"
                        dir="rtl"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">
                      {locale === 'ar' ? 'المحتوى (إنجليزي)' : 'Content (English)'}
                    </label>
                    <textarea
                      rows={4}
                      value={post.content.en}
                      onChange={(e) =>
                        updateBlogPost(post.id, {
                          content: { ...post.content, en: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none resize-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">
                      {locale === 'ar' ? 'المحتوى (عربي)' : 'Content (Arabic)'}
                    </label>
                    <textarea
                      rows={4}
                      value={post.content.ar}
                      onChange={(e) =>
                        updateBlogPost(post.id, {
                          content: { ...post.content, ar: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none resize-none"
                      dir="rtl"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        {locale === 'ar' ? 'المؤلف' : 'Author'}
                      </label>
                      <input
                        type="text"
                        value={post.author}
                        onChange={(e) =>
                          updateBlogPost(post.id, { author: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        {locale === 'ar' ? 'التاريخ' : 'Date'}
                      </label>
                      <input
                        type="date"
                        value={post.date}
                        onChange={(e) =>
                          updateBlogPost(post.id, { date: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        {locale === 'ar' ? 'صورة (URL)' : 'Image (URL)'}
                      </label>
                      <input
                        type="url"
                        value={post.image || ''}
                        onChange={(e) =>
                          updateBlogPost(post.id, { image: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none"
                        placeholder="https://example.com/image.jpg"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        {locale === 'ar' ? 'الفئة (إنجليزي)' : 'Category (English)'}
                      </label>
                      <input
                        type="text"
                        value={post.category.en}
                        onChange={(e) =>
                          updateBlogPost(post.id, {
                            category: { ...post.category, en: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        {locale === 'ar' ? 'الفئة (عربي)' : 'Category (Arabic)'}
                      </label>
                      <input
                        type="text"
                        value={post.category.ar}
                        onChange={(e) =>
                          updateBlogPost(post.id, {
                            category: { ...post.category, ar: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none"
                        dir="rtl"
                      />
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Gallery Items */}
      <div className="border-t pt-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-bold text-gray-900">
            {locale === 'ar' ? 'معرض الصور' : 'Gallery Items'}
          </h4>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={addGalleryItem}
            className="px-4 py-2 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center space-x-2 rtl:space-x-reverse"
          >
            <span>+</span>
            <span>{locale === 'ar' ? 'إضافة صورة' : 'Add Gallery Item'}</span>
          </motion.button>
        </div>
        <div className="space-y-4">
          {(config.galleryItems || []).map((item) => (
            <motion.div
              key={item.id}
              initial={false}
              animate={{ height: editingGalleryId === item.id ? 'auto' : '80px' }}
              className="bg-gray-50 rounded-lg overflow-hidden"
            >
              <div className="p-4 flex items-center justify-between">
                <div
                  className="flex items-center space-x-3 flex-1 cursor-pointer"
                  onClick={() =>
                    setEditingGalleryId(
                      editingGalleryId === item.id ? null : item.id
                    )
                  }
                >
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.title[locale as 'en' | 'ar']}
                      className="w-16 h-16 object-cover rounded"
                    />
                  )}
                  <div className="flex-1">
                    <p className="font-semibold">{item.title[locale as 'en' | 'ar']}</p>
                    {item.description && (
                      <p className="text-sm text-gray-600">
                        {item.description[locale as 'en' | 'ar'].slice(0, 50)}...
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteGalleryItem(item.id);
                    }}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title={locale === 'ar' ? 'حذف' : 'Delete'}
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                  <svg
                    className={`w-6 h-6 transition-transform cursor-pointer ${
                      editingGalleryId === item.id ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    onClick={() =>
                      setEditingGalleryId(
                        editingGalleryId === item.id ? null : item.id
                      )
                    }
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>

              {editingGalleryId === item.id && (
                <div className="p-4 pt-0 space-y-3">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">
                      {locale === 'ar' ? 'صورة (URL)' : 'Image URL'}
                    </label>
                    <input
                      type="url"
                      value={item.image}
                      onChange={(e) =>
                        updateGalleryItem(item.id, { image: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none"
                      placeholder="https://example.com/image.jpg"
                    />
                    {item.image && (
                      <img
                        src={item.image}
                        alt="Preview"
                        className="mt-2 w-32 h-32 object-cover rounded"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                    )}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        {locale === 'ar' ? 'العنوان (إنجليزي)' : 'Title (English)'}
                      </label>
                      <input
                        type="text"
                        value={item.title.en}
                        onChange={(e) =>
                          updateGalleryItem(item.id, {
                            title: { ...item.title, en: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        {locale === 'ar' ? 'العنوان (عربي)' : 'Title (Arabic)'}
                      </label>
                      <input
                        type="text"
                        value={item.title.ar}
                        onChange={(e) =>
                          updateGalleryItem(item.id, {
                            title: { ...item.title, ar: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none"
                        dir="rtl"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        {locale === 'ar' ? 'الوصف (إنجليزي)' : 'Description (English)'}
                      </label>
                      <textarea
                        rows={3}
                        value={item.description?.en || ''}
                        onChange={(e) =>
                          updateGalleryItem(item.id, {
                            description: {
                              en: e.target.value,
                              ar: item.description?.ar || '',
                            },
                          })
                        }
                        className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        {locale === 'ar' ? 'الوصف (عربي)' : 'Description (Arabic)'}
                      </label>
                      <textarea
                        rows={3}
                        value={item.description?.ar || ''}
                        onChange={(e) =>
                          updateGalleryItem(item.id, {
                            description: {
                              en: item.description?.en || '',
                              ar: e.target.value,
                            },
                          })
                        }
                        className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none resize-none"
                        dir="rtl"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        {locale === 'ar' ? 'الفئة (إنجليزي)' : 'Category (English)'}
                      </label>
                      <input
                        type="text"
                        value={item.category?.en || ''}
                        onChange={(e) =>
                          updateGalleryItem(item.id, {
                            category: {
                              en: e.target.value,
                              ar: item.category?.ar || '',
                            },
                          })
                        }
                        className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none"
                        placeholder="Optional"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        {locale === 'ar' ? 'الفئة (عربي)' : 'Category (Arabic)'}
                      </label>
                      <input
                        type="text"
                        value={item.category?.ar || ''}
                        onChange={(e) =>
                          updateGalleryItem(item.id, {
                            category: {
                              en: item.category?.en || '',
                              ar: e.target.value,
                            },
                          })
                        }
                        className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none"
                        dir="rtl"
                        placeholder="اختياري"
                      />
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

