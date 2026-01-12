'use client';

import { useConfigStore } from '@/store/configStore';

export default function ThemeTab({ locale }: { locale: string }) {
  const { config, updateConfig } = useConfigStore();

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-2xl font-bold text-gray-900 mb-6">
          {locale === 'ar' ? 'إعدادات المظهر' : 'Theme Settings'}
        </h3>
      </div>

      {/* Colors */}
      <div className="border-b pb-6">
        <h4 className="text-lg font-bold text-gray-900 mb-4">
          {locale === 'ar' ? 'الألوان' : 'Colors'}
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              {locale === 'ar' ? 'اللون الأساسي' : 'Primary Color'}
            </label>
            <div className="flex items-center space-x-3 rtl:space-x-reverse">
              <input
                type="color"
                value={config.primaryColor}
                onChange={(e) => updateConfig({ primaryColor: e.target.value })}
                className="w-16 h-16 rounded-lg border-2 border-gray-300 cursor-pointer"
              />
              <input
                type="text"
                value={config.primaryColor}
                onChange={(e) => updateConfig({ primaryColor: e.target.value })}
                className="flex-1 px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-primary-500 focus:outline-none transition-colors font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              {locale === 'ar' ? 'اللون الثانوي' : 'Secondary Color'}
            </label>
            <div className="flex items-center space-x-3 rtl:space-x-reverse">
              <input
                type="color"
                value={config.secondaryColor}
                onChange={(e) => updateConfig({ secondaryColor: e.target.value })}
                className="w-16 h-16 rounded-lg border-2 border-gray-300 cursor-pointer"
              />
              <input
                type="text"
                value={config.secondaryColor}
                onChange={(e) => updateConfig({ secondaryColor: e.target.value })}
                className="flex-1 px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-primary-500 focus:outline-none transition-colors font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              {locale === 'ar' ? 'اللون المميز' : 'Accent Color'}
            </label>
            <div className="flex items-center space-x-3 rtl:space-x-reverse">
              <input
                type="color"
                value={config.accentColor}
                onChange={(e) => updateConfig({ accentColor: e.target.value })}
                className="w-16 h-16 rounded-lg border-2 border-gray-300 cursor-pointer"
              />
              <input
                type="text"
                value={config.accentColor}
                onChange={(e) => updateConfig({ accentColor: e.target.value })}
                className="flex-1 px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-primary-500 focus:outline-none transition-colors font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              {locale === 'ar' ? 'لون الخلفية' : 'Background Color'}
            </label>
            <div className="flex items-center space-x-3 rtl:space-x-reverse">
              <input
                type="color"
                value={config.backgroundColor}
                onChange={(e) => updateConfig({ backgroundColor: e.target.value })}
                className="w-16 h-16 rounded-lg border-2 border-gray-300 cursor-pointer"
              />
              <input
                type="text"
                value={config.backgroundColor}
                onChange={(e) => updateConfig({ backgroundColor: e.target.value })}
                className="flex-1 px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-primary-500 focus:outline-none transition-colors font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              {locale === 'ar' ? 'لون النص' : 'Text Color'}
            </label>
            <div className="flex items-center space-x-3 rtl:space-x-reverse">
              <input
                type="color"
                value={config.textColor}
                onChange={(e) => updateConfig({ textColor: e.target.value })}
                className="w-16 h-16 rounded-lg border-2 border-gray-300 cursor-pointer"
              />
              <input
                type="text"
                value={config.textColor}
                onChange={(e) => updateConfig({ textColor: e.target.value })}
                className="flex-1 px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-primary-500 focus:outline-none transition-colors font-mono"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Typography */}
      <div>
        <h4 className="text-lg font-bold text-gray-900 mb-4">
          {locale === 'ar' ? 'الطباعة' : 'Typography'}
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              {locale === 'ar' ? 'نوع الخط الأساسي' : 'Primary Font Family'}
            </label>
            <select
              value={config.fontFamily}
              onChange={(e) => updateConfig({ fontFamily: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-primary-500 focus:outline-none transition-colors"
            >
              <option value="Inter, system-ui, sans-serif">Inter</option>
              <option value="Roboto, system-ui, sans-serif">Roboto</option>
              <option value="Open Sans, system-ui, sans-serif">Open Sans</option>
              <option value="Lato, system-ui, sans-serif">Lato</option>
              <option value="Montserrat, system-ui, sans-serif">Montserrat</option>
              <option value="Poppins, system-ui, sans-serif">Poppins</option>
              <option value="system-ui, sans-serif">System Default</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              {locale === 'ar' ? 'نوع خط العناوين' : 'Heading Font Family'}
            </label>
            <select
              value={config.headingFont}
              onChange={(e) => updateConfig({ headingFont: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-primary-500 focus:outline-none transition-colors"
            >
              <option value="Inter, system-ui, sans-serif">Inter</option>
              <option value="Roboto, system-ui, sans-serif">Roboto</option>
              <option value="Playfair Display, serif">Playfair Display</option>
              <option value="Merriweather, serif">Merriweather</option>
              <option value="Montserrat, system-ui, sans-serif">Montserrat</option>
              <option value="Poppins, system-ui, sans-serif">Poppins</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              {locale === 'ar' ? 'حجم الخط الأساسي' : 'Base Font Size'}
            </label>
            <select
              value={config.fontSize.base}
              onChange={(e) =>
                updateConfig({
                  fontSize: { ...config.fontSize, base: e.target.value },
                })
              }
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-primary-500 focus:outline-none transition-colors"
            >
              <option value="14px">14px</option>
              <option value="15px">15px</option>
              <option value="16px">16px</option>
              <option value="17px">17px</option>
              <option value="18px">18px</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              {locale === 'ar' ? 'حجم خط العناوين' : 'Heading Font Size'}
            </label>
            <select
              value={config.fontSize.heading}
              onChange={(e) =>
                updateConfig({
                  fontSize: { ...config.fontSize, heading: e.target.value },
                })
              }
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-primary-500 focus:outline-none transition-colors"
            >
              <option value="28px">28px</option>
              <option value="32px">32px</option>
              <option value="36px">36px</option>
              <option value="40px">40px</option>
              <option value="44px">44px</option>
              <option value="48px">48px</option>
            </select>
          </div>
        </div>
      </div>

      {/* Color Presets */}
      <div className="border-t pt-6">
        <h4 className="text-lg font-bold text-gray-900 mb-4">
          {locale === 'ar' ? 'الإعدادات المسبقة' : 'Color Presets'}
        </h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            {
              name: 'Blue & Green',
              primary: '#2563eb',
              secondary: '#16a34a',
              accent: '#f59e0b',
            },
            {
              name: 'Purple & Pink',
              primary: '#9333ea',
              secondary: '#ec4899',
              accent: '#f59e0b',
            },
            {
              name: 'Red & Orange',
              primary: '#dc2626',
              secondary: '#ea580c',
              accent: '#facc15',
            },
            {
              name: 'Teal & Cyan',
              primary: '#0d9488',
              secondary: '#06b6d4',
              accent: '#8b5cf6',
            },
          ].map((preset, index) => (
            <button
              key={index}
              onClick={() =>
                updateConfig({
                  primaryColor: preset.primary,
                  secondaryColor: preset.secondary,
                  accentColor: preset.accent,
                })
              }
              className="p-4 rounded-lg border-2 border-gray-300 hover:border-primary-500 transition-all"
            >
              <div className="flex space-x-2 mb-2">
                <div
                  className="w-8 h-8 rounded"
                  style={{ backgroundColor: preset.primary }}
                />
                <div
                  className="w-8 h-8 rounded"
                  style={{ backgroundColor: preset.secondary }}
                />
                <div
                  className="w-8 h-8 rounded"
                  style={{ backgroundColor: preset.accent }}
                />
              </div>
              <p className="text-sm font-medium text-gray-700">{preset.name}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

