'use client';

import { useConfigStore } from '@/store/configStore';
import { translations } from '@/lib/translations';

export default function BrandingTab({ locale }: { locale: string }) {
  const { config, updateConfig } = useConfigStore();
  const t = translations[locale as keyof typeof translations];

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-2xl font-bold text-gray-900 mb-6">
          {locale === 'ar' ? 'إعدادات العلامة التجارية' : 'Branding Settings'}
        </h3>
      </div>

      {/* Site Name */}
      <div>
        <label className="block text-gray-700 font-semibold mb-2">
          {t.siteName}
        </label>
        <input
          type="text"
          value={config.siteName}
          onChange={(e) => updateConfig({ siteName: e.target.value })}
          className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-primary-500 focus:outline-none transition-colors"
        />
      </div>

      {/* Tagline English */}
      <div>
        <label className="block text-gray-700 font-semibold mb-2">
          {locale === 'ar' ? 'الشعار (إنجليزي)' : 'Tagline (English)'}
        </label>
        <input
          type="text"
          value={config.tagline.en}
          onChange={(e) =>
            updateConfig({
              tagline: { ...config.tagline, en: e.target.value },
            })
          }
          className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-primary-500 focus:outline-none transition-colors"
        />
      </div>

      {/* Tagline Arabic */}
      <div>
        <label className="block text-gray-700 font-semibold mb-2">
          {locale === 'ar' ? 'الشعار (عربي)' : 'Tagline (Arabic)'}
        </label>
        <input
          type="text"
          value={config.tagline.ar}
          onChange={(e) =>
            updateConfig({
              tagline: { ...config.tagline, ar: e.target.value },
            })
          }
          className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-primary-500 focus:outline-none transition-colors"
          dir="rtl"
        />
      </div>

      {/* Logo URL */}
      <div>
        <label className="block text-gray-700 font-semibold mb-2">
          {locale === 'ar' ? 'رابط الشعار' : 'Logo URL'}
        </label>
        <input
          type="text"
          value={config.logo}
          onChange={(e) => updateConfig({ logo: e.target.value })}
          className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-primary-500 focus:outline-none transition-colors"
          placeholder="/logo.svg"
        />
      </div>

      <div className="border-t pt-6">
        <h4 className="text-lg font-bold text-gray-900 mb-4">
          {locale === 'ar' ? 'معلومات الاتصال' : 'Contact Information'}
        </h4>

        {/* Email */}
        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-2">
            {t.email}
          </label>
          <input
            type="email"
            value={config.email}
            onChange={(e) => updateConfig({ email: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-primary-500 focus:outline-none transition-colors"
          />
        </div>

        {/* Phone */}
        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-2">
            {t.phone}
          </label>
          <input
            type="tel"
            value={config.phone}
            onChange={(e) => updateConfig({ phone: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-primary-500 focus:outline-none transition-colors"
          />
        </div>

        {/* Address English */}
        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-2">
            {locale === 'ar' ? 'العنوان (إنجليزي)' : 'Address (English)'}
          </label>
          <input
            type="text"
            value={config.address.en}
            onChange={(e) =>
              updateConfig({
                address: { ...config.address, en: e.target.value },
              })
            }
            className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-primary-500 focus:outline-none transition-colors"
          />
        </div>

        {/* Address Arabic */}
        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            {locale === 'ar' ? 'العنوان (عربي)' : 'Address (Arabic)'}
          </label>
          <input
            type="text"
            value={config.address.ar}
            onChange={(e) =>
              updateConfig({
                address: { ...config.address, ar: e.target.value },
              })
            }
            className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-primary-500 focus:outline-none transition-colors"
            dir="rtl"
          />
        </div>
      </div>

      {/* Social Media */}
      <div className="border-t pt-6">
        <h4 className="text-lg font-bold text-gray-900 mb-4">
          {locale === 'ar' ? 'وسائل التواصل الاجتماعي' : 'Social Media'}
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Facebook</label>
            <input
              type="url"
              value={config.social.facebook || ''}
              onChange={(e) =>
                updateConfig({
                  social: { ...config.social, facebook: e.target.value },
                })
              }
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-primary-500 focus:outline-none transition-colors"
              placeholder="https://facebook.com/..."
            />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Twitter</label>
            <input
              type="url"
              value={config.social.twitter || ''}
              onChange={(e) =>
                updateConfig({
                  social: { ...config.social, twitter: e.target.value },
                })
              }
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-primary-500 focus:outline-none transition-colors"
              placeholder="https://twitter.com/..."
            />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-2">LinkedIn</label>
            <input
              type="url"
              value={config.social.linkedin || ''}
              onChange={(e) =>
                updateConfig({
                  social: { ...config.social, linkedin: e.target.value },
                })
              }
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-primary-500 focus:outline-none transition-colors"
              placeholder="https://linkedin.com/..."
            />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Instagram</label>
            <input
              type="url"
              value={config.social.instagram || ''}
              onChange={(e) =>
                updateConfig({
                  social: { ...config.social, instagram: e.target.value },
                })
              }
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-primary-500 focus:outline-none transition-colors"
              placeholder="https://instagram.com/..."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
