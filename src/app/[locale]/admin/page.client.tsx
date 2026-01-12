'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useConfigStore } from '@/store/configStore';
import { translations } from '@/lib/translations';
import AdminLogin from '@/components/admin/AdminLogin';
import BrandingTab from '@/components/admin/BrandingTab';
import ThemeTab from '@/components/admin/ThemeTab';
import ContentTab from '@/components/admin/ContentTab';
import SettingsTab from '@/components/admin/SettingsTab';
import PreviewTab from '@/components/admin/PreviewTab';

export default function AdminPageClient({ params }: { params: { locale: string } }) {
  const { config, updateConfig, resetConfig } = useConfigStore();
  const t = translations[params.locale as keyof typeof translations];
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isChecking, setIsChecking] = useState(true);
  const [activeTab, setActiveTab] = useState('branding');
  const [showSaveNotification, setShowSaveNotification] = useState(false);

  useEffect(() => {
    // Check if user is authenticated
    if (typeof window !== 'undefined') {
      const authStatus = sessionStorage.getItem('admin-authenticated');
      setIsAuthenticated(authStatus === 'true');
      setIsChecking(false);
    }
  }, []);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('admin-authenticated');
    setIsAuthenticated(false);
  };

  // Show loading state while checking authentication
  if (isChecking) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Show login form if not authenticated
  if (!isAuthenticated) {
    return <AdminLogin locale={params.locale} onSuccess={handleLoginSuccess} />;
  }

  const tabs = [
    { id: 'branding', label: t.branding, icon: '🎨' },
    { id: 'theme', label: t.theme, icon: '🎭' },
    { id: 'content', label: t.content, icon: '📝' },
    { id: 'settings', label: t.settings, icon: '⚙️' },
    { id: 'preview', label: t.preview, icon: '👁️' },
  ];

  const handleSave = () => {
    setShowSaveNotification(true);
    setTimeout(() => setShowSaveNotification(false), 3000);
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all settings to default?')) {
      resetConfig();
      setShowSaveNotification(true);
      setTimeout(() => setShowSaveNotification(false), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-lg p-6 mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {t.adminDashboard}
              </h1>
              <p className="text-gray-600">
                {params.locale === 'ar' 
                  ? 'تحكم في جميع جوانب موقعك من مكان واحد'
                  : 'Control all aspects of your website from one place'}
              </p>
            </div>
            <div className="flex space-x-3 rtl:space-x-reverse mt-4 md:mt-0">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLogout}
                className="px-6 py-3 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors"
              >
                {params.locale === 'ar' ? 'تسجيل الخروج' : 'Logout'}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleReset}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
              >
                {t.reset}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSave}
                className="px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg"
              >
                {t.save}
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="border-b border-gray-200">
            <div className="flex overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 rtl:space-x-reverse px-6 py-4 font-semibold transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'text-primary-600 border-b-2 border-primary-600 bg-primary-50'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  <span className="text-2xl">{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {activeTab === 'branding' && <BrandingTab locale={params.locale} />}
                {activeTab === 'theme' && <ThemeTab locale={params.locale} />}
                {activeTab === 'content' && <ContentTab locale={params.locale} />}
                {activeTab === 'settings' && <SettingsTab locale={params.locale} />}
                {activeTab === 'preview' && <PreviewTab locale={params.locale} />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Save Notification */}
        <AnimatePresence>
          {showSaveNotification && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="fixed bottom-8 right-8 bg-green-500 text-white px-6 py-4 rounded-lg shadow-xl flex items-center space-x-3"
            >
              <span className="text-2xl">✅</span>
              <span className="font-semibold">
                {params.locale === 'ar' ? 'تم الحفظ بنجاح!' : 'Saved successfully!'}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

