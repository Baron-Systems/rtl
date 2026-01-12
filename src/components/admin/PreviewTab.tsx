'use client';

import { useConfigStore } from '@/store/configStore';
import Link from 'next/link';

export default function PreviewTab({ locale }: { locale: string }) {
  const { config } = useConfigStore();

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            {locale === 'ar' ? 'معاينة الموقع' : 'Website Preview'}
          </h3>
          <p className="text-gray-600">
            {locale === 'ar' 
              ? 'شاهد كيف يبدو موقعك بالإعدادات الحالية'
              : 'See how your website looks with the current settings'}
          </p>
        </div>
        <Link
          href={`/${locale}`}
          target="_blank"
          className="px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg"
        >
          {locale === 'ar' ? 'فتح الموقع' : 'Open Website'} →
        </Link>
      </div>

      {/* Preview Container */}
      <div className="bg-gray-100 rounded-xl p-4">
        <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
          {/* Browser Bar */}
          <div className="bg-gray-200 px-4 py-3 flex items-center space-x-2">
            <div className="flex space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="flex-1 bg-white rounded px-3 py-1 text-sm text-gray-600">
              https://yourwebsite.com
            </div>
          </div>

          {/* Preview Content */}
          <div className="p-6 max-h-[600px] overflow-y-auto">
            {/* Header Preview */}
            <div className="mb-8 pb-4 border-b">
              <div className="flex items-center justify-between">
                <div 
                  className="text-2xl font-bold"
                  style={{ color: config.primaryColor }}
                >
                  {config.siteName}
                </div>
                <div className="flex space-x-4 text-sm">
                  <span>{locale === 'ar' ? 'الرئيسية' : 'Home'}</span>
                  <span>{locale === 'ar' ? 'المميزات' : 'Features'}</span>
                  <span>{locale === 'ar' ? 'الوحدات' : 'Modules'}</span>
                  <span>{locale === 'ar' ? 'اتصل بنا' : 'Contact'}</span>
                </div>
              </div>
            </div>

            {/* Hero Section Preview */}
            <div className="mb-8 text-center">
              <h1 
                className="text-4xl font-bold mb-4"
                style={{ 
                  fontFamily: config.headingFont,
                  fontSize: config.fontSize.heading,
                }}
              >
                {config.tagline[locale as 'en' | 'ar']}
              </h1>
              <p 
                className="text-lg text-gray-600 mb-6"
                style={{ 
                  fontFamily: config.fontFamily,
                  fontSize: config.fontSize.base,
                }}
              >
                {locale === 'ar' 
                  ? 'حل شامل لإدارة جميع موارد مؤسستك'
                  : 'Comprehensive solution to manage all your organization resources'}
              </p>
              <div className="flex justify-center space-x-4">
                <div 
                  className="px-6 py-3 rounded-lg text-white font-semibold"
                  style={{ backgroundColor: config.primaryColor }}
                >
                  {locale === 'ar' ? 'ابدأ الآن' : 'Get Started'}
                </div>
                <div 
                  className="px-6 py-3 rounded-lg font-semibold"
                  style={{ 
                    border: `2px solid ${config.primaryColor}`,
                    color: config.primaryColor,
                  }}
                >
                  {locale === 'ar' ? 'معرفة المزيد' : 'Learn More'}
                </div>
              </div>
            </div>

            {/* Stats Preview */}
            <div className="grid grid-cols-4 gap-4 mb-8">
              {config.stats.map((stat) => (
                <div key={stat.id} className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-3xl mb-2">{stat.icon}</div>
                  <div 
                    className="text-2xl font-bold mb-1"
                    style={{ color: config.primaryColor }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600">
                    {stat.label[locale as 'en' | 'ar']}
                  </div>
                </div>
              ))}
            </div>

            {/* Features Preview */}
            <div className="mb-8">
              <h2 
                className="text-3xl font-bold text-center mb-8"
                style={{ fontFamily: config.headingFont }}
              >
                {locale === 'ar' ? 'مميزاتنا' : 'Our Features'}
              </h2>
              <div className="grid grid-cols-3 gap-4">
                {config.features.slice(0, 3).map((feature) => (
                  <div 
                    key={feature.id} 
                    className="p-4 rounded-lg border-2 hover:shadow-lg transition-shadow"
                    style={{ borderColor: `${config.primaryColor}20` }}
                  >
                    <div className="text-4xl mb-3">{feature.icon}</div>
                    <h3 className="font-bold mb-2">
                      {feature.title[locale as 'en' | 'ar']}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {feature.description[locale as 'en' | 'ar']}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Modules Preview */}
            <div className="mb-8">
              <h2 
                className="text-3xl font-bold text-center mb-8"
                style={{ fontFamily: config.headingFont }}
              >
                {locale === 'ar' ? 'الوحدات' : 'Modules'}
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {config.modules.slice(0, 4).map((module) => (
                  <div 
                    key={module.id} 
                    className="p-4 rounded-lg"
                    style={{ backgroundColor: `${config.primaryColor}10` }}
                  >
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="text-3xl">{module.icon}</span>
                      <h3 className="font-bold">
                        {module.title[locale as 'en' | 'ar']}
                      </h3>
                    </div>
                    <p className="text-sm text-gray-600">
                      {module.description[locale as 'en' | 'ar']}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Preview */}
            <div className="bg-gray-900 text-white p-6 rounded-lg -mx-6 -mb-6">
              <div className="grid grid-cols-3 gap-6 mb-4">
                <div>
                  <h4 className="font-bold mb-2">{config.siteName}</h4>
                  <p className="text-sm text-gray-400">
                    {config.tagline[locale as 'en' | 'ar']}
                  </p>
                </div>
                <div>
                  <h4 className="font-bold mb-2">
                    {locale === 'ar' ? 'اتصل بنا' : 'Contact'}
                  </h4>
                  <p className="text-sm text-gray-400">{config.email}</p>
                  <p className="text-sm text-gray-400">{config.phone}</p>
                </div>
                <div>
                  <h4 className="font-bold mb-2">
                    {locale === 'ar' ? 'العنوان' : 'Address'}
                  </h4>
                  <p className="text-sm text-gray-400">
                    {config.address[locale as 'en' | 'ar']}
                  </p>
                </div>
              </div>
              <div className="text-center text-sm text-gray-400 pt-4 border-t border-gray-800">
                © 2025 {config.siteName}. {locale === 'ar' ? 'جميع الحقوق محفوظة' : 'All Rights Reserved'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Color Palette Display */}
      <div className="bg-white rounded-lg p-6 border">
        <h4 className="font-bold mb-4">
          {locale === 'ar' ? 'لوحة الألوان الحالية' : 'Current Color Palette'}
        </h4>
        <div className="grid grid-cols-5 gap-4">
          <div>
            <div 
              className="w-full h-24 rounded-lg mb-2"
              style={{ backgroundColor: config.primaryColor }}
            />
            <p className="text-xs font-mono text-center">{config.primaryColor}</p>
            <p className="text-xs text-center text-gray-600">Primary</p>
          </div>
          <div>
            <div 
              className="w-full h-24 rounded-lg mb-2"
              style={{ backgroundColor: config.secondaryColor }}
            />
            <p className="text-xs font-mono text-center">{config.secondaryColor}</p>
            <p className="text-xs text-center text-gray-600">Secondary</p>
          </div>
          <div>
            <div 
              className="w-full h-24 rounded-lg mb-2"
              style={{ backgroundColor: config.accentColor }}
            />
            <p className="text-xs font-mono text-center">{config.accentColor}</p>
            <p className="text-xs text-center text-gray-600">Accent</p>
          </div>
          <div>
            <div 
              className="w-full h-24 rounded-lg mb-2 border"
              style={{ backgroundColor: config.backgroundColor }}
            />
            <p className="text-xs font-mono text-center">{config.backgroundColor}</p>
            <p className="text-xs text-center text-gray-600">Background</p>
          </div>
          <div>
            <div 
              className="w-full h-24 rounded-lg mb-2"
              style={{ backgroundColor: config.textColor }}
            />
            <p className="text-xs font-mono text-center">{config.textColor}</p>
            <p className="text-xs text-center text-gray-600">Text</p>
          </div>
        </div>
      </div>
    </div>
  );
}

