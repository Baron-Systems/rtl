'use client';

import { useConfigStore } from '@/store/configStore';

export default function SettingsTab({ locale }: { locale: string }) {
  const { config, updateConfig, exportConfig } = useConfigStore();

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-2xl font-bold text-gray-900 mb-6">
          {locale === 'ar' ? 'إعدادات الأقسام' : 'Section Settings'}
        </h3>
        <p className="text-sm text-gray-600 mb-6">
          {locale === 'ar' ? 'قم بتخصيص العناوين والعناوين الفرعية لجميع أقسام الموقع' : 'Customize the titles and subtitles for all website sections'}
        </p>
      </div>

      {/* Features Section */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <h5 className="font-semibold text-gray-900 mb-3">Features Section</h5>
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                {locale === 'ar' ? 'العنوان (إنجليزي)' : 'Title (English)'}
              </label>
              <input
                type="text"
                value={config.sectionLabels.features.title.en}
                onChange={(e) =>
                  updateConfig({
                    sectionLabels: {
                      ...config.sectionLabels,
                      features: {
                        ...config.sectionLabels.features,
                        title: { ...config.sectionLabels.features.title, en: e.target.value },
                      },
                    },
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
                value={config.sectionLabels.features.title.ar}
                onChange={(e) =>
                  updateConfig({
                    sectionLabels: {
                      ...config.sectionLabels,
                      features: {
                        ...config.sectionLabels.features,
                        title: { ...config.sectionLabels.features.title, ar: e.target.value },
                      },
                    },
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
                {locale === 'ar' ? 'العنوان الفرعي (إنجليزي)' : 'Subtitle (English)'}
              </label>
              <textarea
                rows={2}
                value={config.sectionLabels.features.subtitle.en}
                onChange={(e) =>
                  updateConfig({
                    sectionLabels: {
                      ...config.sectionLabels,
                      features: {
                        ...config.sectionLabels.features,
                        subtitle: { ...config.sectionLabels.features.subtitle, en: e.target.value },
                      },
                    },
                  })
                }
                className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                {locale === 'ar' ? 'العنوان الفرعي (عربي)' : 'Subtitle (Arabic)'}
              </label>
              <textarea
                rows={2}
                value={config.sectionLabels.features.subtitle.ar}
                onChange={(e) =>
                  updateConfig({
                    sectionLabels: {
                      ...config.sectionLabels,
                      features: {
                        ...config.sectionLabels.features,
                        subtitle: { ...config.sectionLabels.features.subtitle, ar: e.target.value },
                      },
                    },
                  })
                }
                className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none resize-none"
                dir="rtl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Modules Section */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <h5 className="font-semibold text-gray-900 mb-3">Modules Section</h5>
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                {locale === 'ar' ? 'العنوان (إنجليزي)' : 'Title (English)'}
              </label>
              <input
                type="text"
                value={config.sectionLabels.modules.title.en}
                onChange={(e) =>
                  updateConfig({
                    sectionLabels: {
                      ...config.sectionLabels,
                      modules: {
                        ...config.sectionLabels.modules,
                        title: { ...config.sectionLabels.modules.title, en: e.target.value },
                      },
                    },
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
                value={config.sectionLabels.modules.title.ar}
                onChange={(e) =>
                  updateConfig({
                    sectionLabels: {
                      ...config.sectionLabels,
                      modules: {
                        ...config.sectionLabels.modules,
                        title: { ...config.sectionLabels.modules.title, ar: e.target.value },
                      },
                    },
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
                {locale === 'ar' ? 'العنوان الفرعي (إنجليزي)' : 'Subtitle (English)'}
              </label>
              <textarea
                rows={2}
                value={config.sectionLabels.modules.subtitle.en}
                onChange={(e) =>
                  updateConfig({
                    sectionLabels: {
                      ...config.sectionLabels,
                      modules: {
                        ...config.sectionLabels.modules,
                        subtitle: { ...config.sectionLabels.modules.subtitle, en: e.target.value },
                      },
                    },
                  })
                }
                className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                {locale === 'ar' ? 'العنوان الفرعي (عربي)' : 'Subtitle (Arabic)'}
              </label>
              <textarea
                rows={2}
                value={config.sectionLabels.modules.subtitle.ar}
                onChange={(e) =>
                  updateConfig({
                    sectionLabels: {
                      ...config.sectionLabels,
                      modules: {
                        ...config.sectionLabels.modules,
                        subtitle: { ...config.sectionLabels.modules.subtitle, ar: e.target.value },
                      },
                    },
                  })
                }
                className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none resize-none"
                dir="rtl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <h5 className="font-semibold text-gray-900 mb-3">Stats Section</h5>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              {locale === 'ar' ? 'العنوان (إنجليزي)' : 'Title (English)'}
            </label>
            <input
              type="text"
              value={config.sectionLabels.stats.title.en}
              onChange={(e) =>
                updateConfig({
                  sectionLabels: {
                    ...config.sectionLabels,
                    stats: {
                      ...config.sectionLabels.stats,
                      title: { ...config.sectionLabels.stats.title, en: e.target.value },
                    },
                  },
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
              value={config.sectionLabels.stats.title.ar}
              onChange={(e) =>
                updateConfig({
                  sectionLabels: {
                    ...config.sectionLabels,
                    stats: {
                      ...config.sectionLabels.stats,
                      title: { ...config.sectionLabels.stats.title, ar: e.target.value },
                    },
                  },
                })
              }
              className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none"
              dir="rtl"
            />
          </div>
        </div>
      </div>

      {/* Dashboard Section */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <h5 className="font-semibold text-gray-900 mb-3">Dashboard Section</h5>
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                {locale === 'ar' ? 'العنوان (إنجليزي)' : 'Title (English)'}
              </label>
              <input
                type="text"
                value={config.sectionLabels.dashboard.title.en}
                onChange={(e) =>
                  updateConfig({
                    sectionLabels: {
                      ...config.sectionLabels,
                      dashboard: {
                        ...config.sectionLabels.dashboard,
                        title: { ...config.sectionLabels.dashboard.title, en: e.target.value },
                      },
                    },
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
                value={config.sectionLabels.dashboard.title.ar}
                onChange={(e) =>
                  updateConfig({
                    sectionLabels: {
                      ...config.sectionLabels,
                      dashboard: {
                        ...config.sectionLabels.dashboard,
                        title: { ...config.sectionLabels.dashboard.title, ar: e.target.value },
                      },
                    },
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
                {locale === 'ar' ? 'العنوان الفرعي (إنجليزي)' : 'Subtitle (English)'}
              </label>
              <textarea
                rows={2}
                value={config.sectionLabels.dashboard.subtitle.en}
                onChange={(e) =>
                  updateConfig({
                    sectionLabels: {
                      ...config.sectionLabels,
                      dashboard: {
                        ...config.sectionLabels.dashboard,
                        subtitle: { ...config.sectionLabels.dashboard.subtitle, en: e.target.value },
                      },
                    },
                  })
                }
                className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                {locale === 'ar' ? 'العنوان الفرعي (عربي)' : 'Subtitle (Arabic)'}
              </label>
              <textarea
                rows={2}
                value={config.sectionLabels.dashboard.subtitle.ar}
                onChange={(e) =>
                  updateConfig({
                    sectionLabels: {
                      ...config.sectionLabels,
                      dashboard: {
                        ...config.sectionLabels.dashboard,
                        subtitle: { ...config.sectionLabels.dashboard.subtitle, ar: e.target.value },
                      },
                    },
                  })
                }
                className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none resize-none"
                dir="rtl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile App Section */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <h5 className="font-semibold text-gray-900 mb-3">Mobile App Section</h5>
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                {locale === 'ar' ? 'العنوان (إنجليزي)' : 'Title (English)'}
              </label>
              <input
                type="text"
                value={config.sectionLabels.mobileApp.title.en}
                onChange={(e) =>
                  updateConfig({
                    sectionLabels: {
                      ...config.sectionLabels,
                      mobileApp: {
                        ...config.sectionLabels.mobileApp,
                        title: { ...config.sectionLabels.mobileApp.title, en: e.target.value },
                      },
                    },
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
                value={config.sectionLabels.mobileApp.title.ar}
                onChange={(e) =>
                  updateConfig({
                    sectionLabels: {
                      ...config.sectionLabels,
                      mobileApp: {
                        ...config.sectionLabels.mobileApp,
                        title: { ...config.sectionLabels.mobileApp.title, ar: e.target.value },
                      },
                    },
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
                {locale === 'ar' ? 'العنوان الفرعي (إنجليزي)' : 'Subtitle (English)'}
              </label>
              <textarea
                rows={2}
                value={config.sectionLabels.mobileApp.subtitle.en}
                onChange={(e) =>
                  updateConfig({
                    sectionLabels: {
                      ...config.sectionLabels,
                      mobileApp: {
                        ...config.sectionLabels.mobileApp,
                        subtitle: { ...config.sectionLabels.mobileApp.subtitle, en: e.target.value },
                      },
                    },
                  })
                }
                className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                {locale === 'ar' ? 'العنوان الفرعي (عربي)' : 'Subtitle (Arabic)'}
              </label>
              <textarea
                rows={2}
                value={config.sectionLabels.mobileApp.subtitle.ar}
                onChange={(e) =>
                  updateConfig({
                    sectionLabels: {
                      ...config.sectionLabels,
                      mobileApp: {
                        ...config.sectionLabels.mobileApp,
                        subtitle: { ...config.sectionLabels.mobileApp.subtitle, ar: e.target.value },
                      },
                    },
                  })
                }
                className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none resize-none"
                dir="rtl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Blog Section */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <h5 className="font-semibold text-gray-900 mb-3">Blog Section</h5>
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                {locale === 'ar' ? 'العنوان (إنجليزي)' : 'Title (English)'}
              </label>
              <input
                type="text"
                value={config.sectionLabels.blog.title.en}
                onChange={(e) =>
                  updateConfig({
                    sectionLabels: {
                      ...config.sectionLabels,
                      blog: {
                        ...config.sectionLabels.blog,
                        title: { ...config.sectionLabels.blog.title, en: e.target.value },
                      },
                    },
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
                value={config.sectionLabels.blog.title.ar}
                onChange={(e) =>
                  updateConfig({
                    sectionLabels: {
                      ...config.sectionLabels,
                      blog: {
                        ...config.sectionLabels.blog,
                        title: { ...config.sectionLabels.blog.title, ar: e.target.value },
                      },
                    },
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
                {locale === 'ar' ? 'العنوان الفرعي (إنجليزي)' : 'Subtitle (English)'}
              </label>
              <textarea
                rows={2}
                value={config.sectionLabels.blog.subtitle.en}
                onChange={(e) =>
                  updateConfig({
                    sectionLabels: {
                      ...config.sectionLabels,
                      blog: {
                        ...config.sectionLabels.blog,
                        subtitle: { ...config.sectionLabels.blog.subtitle, en: e.target.value },
                      },
                    },
                  })
                }
                className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                {locale === 'ar' ? 'العنوان الفرعي (عربي)' : 'Subtitle (Arabic)'}
              </label>
              <textarea
                rows={2}
                value={config.sectionLabels.blog.subtitle.ar}
                onChange={(e) =>
                  updateConfig({
                    sectionLabels: {
                      ...config.sectionLabels,
                      blog: {
                        ...config.sectionLabels.blog,
                        subtitle: { ...config.sectionLabels.blog.subtitle, ar: e.target.value },
                      },
                    },
                  })
                }
                className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none resize-none"
                dir="rtl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <h5 className="font-semibold text-gray-900 mb-3">CTA Section</h5>
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                {locale === 'ar' ? 'العنوان (إنجليزي)' : 'Title (English)'}
              </label>
              <input
                type="text"
                value={config.sectionLabels.cta.title.en}
                onChange={(e) =>
                  updateConfig({
                    sectionLabels: {
                      ...config.sectionLabels,
                      cta: {
                        ...config.sectionLabels.cta,
                        title: { ...config.sectionLabels.cta.title, en: e.target.value },
                      },
                    },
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
                value={config.sectionLabels.cta.title.ar}
                onChange={(e) =>
                  updateConfig({
                    sectionLabels: {
                      ...config.sectionLabels,
                      cta: {
                        ...config.sectionLabels.cta,
                        title: { ...config.sectionLabels.cta.title, ar: e.target.value },
                      },
                    },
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
                {locale === 'ar' ? 'العنوان الفرعي (إنجليزي)' : 'Subtitle (English)'}
              </label>
              <textarea
                rows={2}
                value={config.sectionLabels.cta.subtitle.en}
                onChange={(e) =>
                  updateConfig({
                    sectionLabels: {
                      ...config.sectionLabels,
                      cta: {
                        ...config.sectionLabels.cta,
                        subtitle: { ...config.sectionLabels.cta.subtitle, en: e.target.value },
                      },
                    },
                  })
                }
                className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                {locale === 'ar' ? 'العنوان الفرعي (عربي)' : 'Subtitle (Arabic)'}
              </label>
              <textarea
                rows={2}
                value={config.sectionLabels.cta.subtitle.ar}
                onChange={(e) =>
                  updateConfig({
                    sectionLabels: {
                      ...config.sectionLabels,
                      cta: {
                        ...config.sectionLabels.cta,
                        subtitle: { ...config.sectionLabels.cta.subtitle, ar: e.target.value },
                      },
                    },
                  })
                }
                className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none resize-none"
                dir="rtl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <h5 className="font-semibold text-gray-900 mb-3">Contact Section</h5>
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                {locale === 'ar' ? 'العنوان (إنجليزي)' : 'Title (English)'}
              </label>
              <input
                type="text"
                value={config.sectionLabels.contact.title.en}
                onChange={(e) =>
                  updateConfig({
                    sectionLabels: {
                      ...config.sectionLabels,
                      contact: {
                        ...config.sectionLabels.contact,
                        title: { ...config.sectionLabels.contact.title, en: e.target.value },
                      },
                    },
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
                value={config.sectionLabels.contact.title.ar}
                onChange={(e) =>
                  updateConfig({
                    sectionLabels: {
                      ...config.sectionLabels,
                      contact: {
                        ...config.sectionLabels.contact,
                        title: { ...config.sectionLabels.contact.title, ar: e.target.value },
                      },
                    },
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
                {locale === 'ar' ? 'العنوان الفرعي (إنجليزي)' : 'Subtitle (English)'}
              </label>
              <textarea
                rows={2}
                value={config.sectionLabels.contact.subtitle.en}
                onChange={(e) =>
                  updateConfig({
                    sectionLabels: {
                      ...config.sectionLabels,
                      contact: {
                        ...config.sectionLabels.contact,
                        subtitle: { ...config.sectionLabels.contact.subtitle, en: e.target.value },
                      },
                    },
                  })
                }
                className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                {locale === 'ar' ? 'العنوان الفرعي (عربي)' : 'Subtitle (Arabic)'}
              </label>
              <textarea
                rows={2}
                value={config.sectionLabels.contact.subtitle.ar}
                onChange={(e) =>
                  updateConfig({
                    sectionLabels: {
                      ...config.sectionLabels,
                      contact: {
                        ...config.sectionLabels.contact,
                        subtitle: { ...config.sectionLabels.contact.subtitle, ar: e.target.value },
                      },
                    },
                  })
                }
                className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none resize-none"
                dir="rtl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Section */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <h5 className="font-semibold text-gray-900 mb-3">Gallery Section</h5>
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                {locale === 'ar' ? 'العنوان (إنجليزي)' : 'Title (English)'}
              </label>
              <input
                type="text"
                value={config.sectionLabels?.gallery?.title?.en || 'Our Gallery'}
                onChange={(e) =>
                  updateConfig({
                    sectionLabels: {
                      ...config.sectionLabels,
                      gallery: {
                        title: { 
                          en: e.target.value, 
                          ar: config.sectionLabels?.gallery?.title?.ar || 'معرض الصور' 
                        },
                        subtitle: config.sectionLabels?.gallery?.subtitle || {
                          en: 'Explore our work, projects, and achievements',
                          ar: 'استكشف أعمالنا ومشاريعنا وإنجازاتنا'
                        },
                      },
                    },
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
                value={config.sectionLabels?.gallery?.title?.ar || 'معرض الصور'}
                onChange={(e) =>
                  updateConfig({
                    sectionLabels: {
                      ...config.sectionLabels,
                      gallery: {
                        title: { 
                          en: config.sectionLabels?.gallery?.title?.en || 'Our Gallery', 
                          ar: e.target.value 
                        },
                        subtitle: config.sectionLabels?.gallery?.subtitle || {
                          en: 'Explore our work, projects, and achievements',
                          ar: 'استكشف أعمالنا ومشاريعنا وإنجازاتنا'
                        },
                      },
                    },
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
                {locale === 'ar' ? 'العنوان الفرعي (إنجليزي)' : 'Subtitle (English)'}
              </label>
              <textarea
                rows={2}
                value={config.sectionLabels?.gallery?.subtitle?.en || 'Explore our work, projects, and achievements'}
                onChange={(e) =>
                  updateConfig({
                    sectionLabels: {
                      ...config.sectionLabels,
                      gallery: {
                        title: config.sectionLabels?.gallery?.title || {
                          en: 'Our Gallery',
                          ar: 'معرض الصور'
                        },
                        subtitle: { 
                          en: e.target.value, 
                          ar: config.sectionLabels?.gallery?.subtitle?.ar || 'استكشف أعمالنا ومشاريعنا وإنجازاتنا' 
                        },
                      },
                    },
                  })
                }
                className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                {locale === 'ar' ? 'العنوان الفرعي (عربي)' : 'Subtitle (Arabic)'}
              </label>
              <textarea
                rows={2}
                value={config.sectionLabels?.gallery?.subtitle?.ar || 'استكشف أعمالنا ومشاريعنا وإنجازاتنا'}
                onChange={(e) =>
                  updateConfig({
                    sectionLabels: {
                      ...config.sectionLabels,
                      gallery: {
                        title: config.sectionLabels?.gallery?.title || {
                          en: 'Our Gallery',
                          ar: 'معرض الصور'
                        },
                        subtitle: { 
                          en: config.sectionLabels?.gallery?.subtitle?.en || 'Explore our work, projects, and achievements', 
                          ar: e.target.value 
                        },
                      },
                    },
                  })
                }
                className="w-full px-3 py-2 rounded border focus:border-primary-500 focus:outline-none resize-none"
                dir="rtl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Section Visibility Controls */}
      <div className="border-t pt-6 mt-8">
        <h4 className="text-xl font-bold text-gray-900 mb-4">
          {locale === 'ar' ? 'إظهار/إخفاء الأقسام' : 'Show/Hide Sections'}
        </h4>
        <p className="text-sm text-gray-600 mb-6">
          {locale === 'ar' ? 'اختر الأقسام التي تريد إظهارها على الموقع' : 'Choose which sections to display on your website'}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { key: 'features', label: { en: 'Features Section', ar: 'قسم المميزات' } },
            { key: 'modules', label: { en: 'Modules Section', ar: 'قسم الوحدات' } },
            { key: 'stats', label: { en: 'Stats Section', ar: 'قسم الإحصائيات' } },
            { key: 'dashboard', label: { en: 'Dashboard Section', ar: 'قسم لوحة التحكم' } },
            { key: 'mobileApp', label: { en: 'Mobile App Section', ar: 'قسم التطبيق' } },
            { key: 'blog', label: { en: 'Blog Section', ar: 'قسم المدونة' } },
            { key: 'gallery', label: { en: 'Gallery Section', ar: 'قسم المعرض' } },
            { key: 'cta', label: { en: 'CTA Section', ar: 'قسم الدعوة للعمل' } },
            { key: 'contact', label: { en: 'Contact Section', ar: 'قسم الاتصال' } },
          ].map((section) => (
            <div
              key={section.key}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border-2 transition-colors"
              style={{
                borderColor: config.sectionVisibility?.[section.key as keyof typeof config.sectionVisibility]
                  ? 'var(--primary-color)'
                  : '#e5e7eb',
              }}
            >
              <label className="flex-1 cursor-pointer">
                <span className="font-semibold text-gray-900">
                  {section.label[locale as 'en' | 'ar']}
                </span>
              </label>
              <button
                onClick={() =>
                  updateConfig({
                    sectionVisibility: {
                      ...(config.sectionVisibility || {
                        features: true,
                        modules: true,
                        stats: true,
                        dashboard: true,
                        mobileApp: true,
                        blog: true,
                        gallery: true,
                        cta: true,
                        contact: true,
                      }),
                      [section.key]: !config.sectionVisibility?.[section.key as keyof typeof config.sectionVisibility],
                    },
                  })
                }
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  config.sectionVisibility?.[section.key as keyof typeof config.sectionVisibility]
                    ? 'bg-green-500 text-white hover:bg-green-600'
                    : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
                }`}
              >
                {config.sectionVisibility?.[section.key as keyof typeof config.sectionVisibility]
                  ? (locale === 'ar' ? 'إظهار' : 'Show')
                  : (locale === 'ar' ? 'إخفاء' : 'Hide')}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Export Config Section */}
      <div className="mt-8 p-6 bg-blue-50 border border-blue-200 rounded-lg">
        <h3 className="text-xl font-bold text-gray-900 mb-4">
          {locale === 'ar' ? 'تصدير الإعدادات' : 'Export Configuration'}
        </h3>
        <p className="text-sm text-gray-600 mb-4">
          {locale === 'ar' 
            ? 'قم بتنزيل ملف JSON الحالي للإعدادات. يمكنك بعد ذلك استبدال ملف public/config.json بهذا الملف وإعادة النشر.'
            : 'Download the current configuration as a JSON file. You can then replace public/config.json with this file and redeploy.'}
        </p>
        <button
          onClick={() => {
            if (exportConfig) {
              exportConfig();
            }
          }}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center space-x-2 rtl:space-x-reverse"
        >
          <span>📥</span>
          <span>{locale === 'ar' ? 'تصدير الإعدادات كـ JSON' : 'Export Config as JSON'}</span>
        </button>
        <p className="text-xs text-gray-500 mt-3">
          {locale === 'ar' 
            ? 'ملاحظة: بعد التصدير، استبدل ملف public/config.json بالملف المُصدّر وأعد البناء والنشر.'
            : 'Note: After exporting, replace public/config.json with the exported file and rebuild/redeploy.'}
        </p>
      </div>
    </div>
  );
}

