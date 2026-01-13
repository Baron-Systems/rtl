import { create } from 'zustand';
import { fetchConfig, exportConfigAsJSON, copyConfigToClipboard } from '@/lib/configApi';

export interface SiteConfig {
  // Branding
  logo: string;
  siteName: string;
  tagline: {
    en: string;
    ar: string;
  };
  
  // Theme Colors
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  textColor: string;
  
  // Typography
  fontFamily: string;
  headingFont: string;
  fontSize: {
    base: string;
    heading: string;
  };
  
  // Contact Info
  email: string;
  phone: string;
  address: {
    en: string;
    ar: string;
  };
  
  // Social Media
  social: {
    facebook?: string;
    twitter?: string;
    linkedin?: string;
    instagram?: string;
  };
  
  // Section Labels/Titles
  sectionLabels: {
    features: {
      title: { en: string; ar: string };
      subtitle: { en: string; ar: string };
    };
    modules: {
      title: { en: string; ar: string };
      subtitle: { en: string; ar: string };
    };
    stats: {
      title: { en: string; ar: string };
    };
    dashboard: {
      title: { en: string; ar: string };
      subtitle: { en: string; ar: string };
    };
    mobileApp: {
      title: { en: string; ar: string };
      subtitle: { en: string; ar: string };
    };
    blog: {
      title: { en: string; ar: string };
      subtitle: { en: string; ar: string };
    };
    cta: {
      title: { en: string; ar: string };
      subtitle: { en: string; ar: string };
    };
    contact: {
      title: { en: string; ar: string };
      subtitle: { en: string; ar: string };
    };
    gallery: {
      title: { en: string; ar: string };
      subtitle: { en: string; ar: string };
    };
  };
  
  // Section Visibility
  sectionVisibility: {
    features: boolean;
    modules: boolean;
    stats: boolean;
    dashboard: boolean;
    mobileApp: boolean;
    blog: boolean;
    gallery: boolean;
    cta: boolean;
    contact: boolean;
  };
  
  // Features
  features: Array<{
    id: string;
    icon: string;
    title: { en: string; ar: string };
    description: { en: string; ar: string };
  }>;
  
  // Modules/Products
  modules: Array<{
    id: string;
    icon: string;
    title: { en: string; ar: string };
    description: { en: string; ar: string };
    features: string[];
  }>;
  
  // Stats
  stats: Array<{
    id: string;
    value: string;
    label: { en: string; ar: string };
    icon: string;
  }>;
  
  // Blog Posts
  blogPosts: Array<{
    id: string;
    title: { en: string; ar: string };
    content: { en: string; ar: string };
    excerpt: { en: string; ar: string };
    author: string;
    date: string;
    image?: string;
    category: { en: string; ar: string };
  }>;
  
  // Gallery Items
  galleryItems: Array<{
    id: string;
    image: string;
    title: { en: string; ar: string };
    description?: { en: string; ar: string };
    category?: { en: string; ar: string };
  }>;
}

interface ConfigState {
  config: SiteConfig;
  updateConfig: (updates: Partial<SiteConfig>) => void;
  resetConfig: () => void;
  loadConfigFromFile?: () => Promise<SiteConfig | null>;
  exportConfig?: () => void;
  copyConfig?: () => Promise<boolean>;
}

export const defaultConfig: SiteConfig = {
  logo: '/logo.svg',
  siteName: 'BARON ERP',
  tagline: {
    en: 'Integrated Business Management System',
    ar: 'نظام متكامل لإدارة الأعمال',
  },
  primaryColor: '#2563eb',
  secondaryColor: '#16a34a',
  accentColor: '#f59e0b',
  backgroundColor: '#ffffff',
  textColor: '#1f2937',
  fontFamily: 'Inter, system-ui, sans-serif',
  headingFont: 'Inter, system-ui, sans-serif',
  fontSize: {
    base: '16px',
    heading: '36px',
  },
  email: '[email protected]',
  phone: '+20 123 456 7890',
  address: {
    en: 'Cairo, Egypt',
    ar: 'القاهرة، مصر',
  },
  social: {
    facebook: 'https://facebook.com',
    twitter: 'https://twitter.com',
    linkedin: 'https://linkedin.com',
    instagram: 'https://instagram.com',
  },
  features: [
    {
      id: '1',
      icon: '🚀',
      title: {
        en: 'Easy to Use',
        ar: 'سهولة الاستخدام',
      },
      description: {
        en: 'Simple and intuitive interface in Arabic or English',
        ar: 'واجهة مستخدم بسيطة وسهلة الاستخدام باللغة العربية أو الإنجليزية',
      },
    },
    {
      id: '2',
      icon: '📱',
      title: {
        en: 'Web & Mobile',
        ar: 'يعمل على الويب والجوال',
      },
      description: {
        en: 'Access your accounts anytime, anywhere via mobile, tablet, or computer',
        ar: 'إمكانية متابعة حساباتك في أي وقت وأي مكان عبر الجوال أو التابلت أو الكمبيوتر',
      },
    },
    {
      id: '3',
      icon: '🔄',
      title: {
        en: 'Automatic Updates',
        ar: 'تحديث تلقائي',
      },
      description: {
        en: 'Advanced automatic update mechanism for all our clients',
        ar: 'آلية التحديث التلقائي المتطورة التي تتيح لكافة عملائنا استقبال التحديث بسهولة',
      },
    },
    {
      id: '4',
      icon: '🔗',
      title: {
        en: 'Branch Linking',
        ar: 'ربط الفروع',
      },
      description: {
        en: 'Connect devices running the program in the same place or different branches',
        ar: 'يوفر إمكانية ربط الأجهزة التي تعمل على البرنامج سواء داخل نفس المكان أو في فروع مختلفة',
      },
    },
    {
      id: '5',
      icon: '📊',
      title: {
        en: 'Diverse Reports',
        ar: 'تقارير متنوعة',
      },
      description: {
        en: 'Wide range of reports and statistics to help make the right decisions',
        ar: 'مجموعة كبيرة من التقارير والإحصائيات لمساعدتك في اتخاذ القرارات المناسبة لعملك',
      },
    },
    {
      id: '6',
      icon: '🔒',
      title: {
        en: 'Security & Privacy',
        ar: 'أمان وخصوصية',
      },
      description: {
        en: 'Complete permissions system and data protection with secure backups',
        ar: 'نظام متكامل للصلاحيات وحماية البيانات مع نسخ احتياطي آمن للحفاظ على بياناتك',
      },
    },
  ],
  modules: [
    {
      id: '1',
      icon: '💰',
      title: {
        en: 'Sales Management',
        ar: 'إدارة المبيعات',
      },
      description: {
        en: 'Complete sales cycle management from quotations to invoices',
        ar: 'إدارة كاملة لدورة المبيعات من عروض الأسعار إلى الفواتير ومتابعة العملاء',
      },
      features: ['Sales Invoices', 'Quotations', 'Returns Management', 'POS', 'Discounts'],
    },
    {
      id: '2',
      icon: '🛒',
      title: {
        en: 'Procurement',
        ar: 'إدارة المشتريات',
      },
      description: {
        en: 'Manage purchase orders, suppliers, invoices and payments',
        ar: 'إدارة طلبات الشراء والموردين وفواتير الشراء',
      },
      features: ['Purchase Orders', 'Supplier Invoices', 'Returns', 'Supplier Evaluation', 'Tracking'],
    },
    {
      id: '3',
      icon: '📦',
      title: {
        en: 'Inventory',
        ar: 'إدارة المخزون',
      },
      description: {
        en: 'Manage products, warehouses and inventory movement',
        ar: 'إدارة المنتجات والمخازن وحركة المخزون',
      },
      features: ['Product Management', 'Stock Transfers', 'Inventory Count', 'Alerts', 'Barcode'],
    },
    {
      id: '4',
      icon: '🏭',
      title: {
        en: 'Manufacturing',
        ar: 'الإنتاج والتصنيع',
      },
      description: {
        en: 'Manage production orders and manufacturing costs',
        ar: 'إدارة أوامر الإنتاج وتكاليف التصنيع',
      },
      features: ['Production Orders', 'BOMs', 'Work Centers', 'Costing', 'Quality Control'],
    },
    {
      id: '5',
      icon: '💼',
      title: {
        en: 'Financial Management',
        ar: 'الإدارة المالية',
      },
      description: {
        en: 'General ledger, accounting entries and financial reports',
        ar: 'دفتر الأستاذ العام والقيود المحاسبية والتقارير',
      },
      features: ['General Ledger', 'Receipts & Payments', 'Financial Reports', 'Tax Management', 'Budgeting'],
    },
    {
      id: '6',
      icon: '👥',
      title: {
        en: 'Human Resources',
        ar: 'الموارد البشرية',
      },
      description: {
        en: 'Manage employees, salaries, leaves and evaluations',
        ar: 'إدارة الموظفين والرواتب والإجازات والتقييم',
      },
      features: ['Employee Affairs', 'Payroll', 'Performance', 'Attendance', 'Recruitment'],
    },
  ],
  stats: [
    {
      id: '1',
      value: '852',
      label: { en: 'Sales', ar: 'المبيعات' },
      icon: '📈',
    },
    {
      id: '2',
      value: '120K',
      label: { en: 'Revenue', ar: 'الإيرادات' },
      icon: '💵',
    },
    {
      id: '3',
      value: '45',
      label: { en: 'New Customers', ar: 'العملاء الجدد' },
      icon: '👤',
    },
    {
      id: '4',
      value: '278',
      label: { en: 'Products', ar: 'المنتجات' },
      icon: '📦',
    },
  ],
  blogPosts: [],
  galleryItems: [],
  sectionLabels: {
    features: {
      title: { en: 'Why Choose Us?', ar: 'لماذا نحن؟' },
      subtitle: { en: 'Integrated system that runs on Windows, web and mobile applications, designed to meet the needs of companies and institutions of all sizes', ar: 'نظام متكامل يعمل على أنظمة تشغيل ويندوز وعلى الويب وتطبيقات الجوال، مصمم لتلبية احتياجات الشركات والمؤسسات بكافة أحجامها' },
    },
    modules: {
      title: { en: 'System Modules', ar: 'وحدات النظام' },
      subtitle: { en: 'The system consists of integrated modules covering all organizational needs', ar: 'يتكون النظام من وحدات متكاملة تغطي جميع احتياجات المؤسسة' },
    },
    stats: {
      title: { en: 'Our Numbers Speak', ar: 'أرقامنا تتحدث' },
    },
    dashboard: {
      title: { en: 'Specialized Dashboards', ar: 'لوحات تحكم متخصصة' },
      subtitle: { en: 'BARON ERP provides dedicated and integrated dashboards for each system module', ar: 'يوفر نظام BARON ERP لوحات تحكم مخصصة ومتكاملة لكل وحدة من وحدات النظام' },
    },
    mobileApp: {
      title: { en: 'Manage Your Business Anywhere', ar: 'أدر أعمالك من أي مكان' },
      subtitle: { en: 'With BARON ERP mobile app, access your business data, monitor performance and complete important operations wherever you are', ar: 'مع تطبيق BARON ERP للهواتف الذكية، يمكنك الوصول إلى بيانات عملك ومتابعة الأداء وإتمام العمليات الهامة أينما كنت' },
    },
    blog: {
      title: { en: 'Latest News & Updates', ar: 'آخر الأخبار والتحديثات' },
      subtitle: { en: 'Stay updated with our latest news, tips, and insights', ar: 'ابق على اطلاع بآخر الأخبار والنصائح والرؤى' },
    },
    cta: {
      title: { en: 'Start Your Journey with BARON ERP Today', ar: 'ابدأ رحلتك مع BARON ERP اليوم' },
      subtitle: { en: 'Join thousands of companies using BARON ERP to improve business efficiency and increase productivity. Get a 30-day free trial with no obligations.', ar: 'انضم إلى آلاف الشركات التي تستخدم نظام BARON ERP لتحسين كفاءة أعمالها وزيادة الإنتاجية. احصل على تجربة مجانية لمدة 30 يوماً بدون أي التزامات.' },
    },
    contact: {
      title: { en: 'We Are Here to Help You', ar: 'نحن هنا لمساعدتك' },
      subtitle: { en: 'We are happy to have you join the BARON family.. Contact us now.. and ask about the latest available offers', ar: 'نسعد بانضمامك لعائلة BARON.. اتصل بنا الآن.. واسأل عن أحدث العروض المتاحة' },
    },
    gallery: {
      title: { en: 'Our Gallery', ar: 'معرض الصور' },
      subtitle: { en: 'Explore our work, projects, and achievements', ar: 'استكشف أعمالنا ومشاريعنا وإنجازاتنا' },
    },
  },
  sectionVisibility: {
    features: true,
    modules: true,
    stats: true,
    dashboard: true,
    mobileApp: true,
    blog: true,
    gallery: true,
    cta: true,
    contact: true,
  },
};

// Helper to ensure config has all required properties (for backward compatibility)
const ensureConfigComplete = (config: Partial<SiteConfig>): SiteConfig => {
  // Deep merge to ensure nested objects like sectionLabels are properly merged
  const merged = { ...defaultConfig, ...config };
  if (!merged.sectionLabels) {
    merged.sectionLabels = defaultConfig.sectionLabels;
  } else {
    merged.sectionLabels = { ...defaultConfig.sectionLabels, ...merged.sectionLabels };
  }
  // Ensure galleryItems exists
  if (!merged.galleryItems) {
    merged.galleryItems = [];
  }
  // Ensure sectionVisibility exists
  if (!merged.sectionVisibility) {
    merged.sectionVisibility = defaultConfig.sectionVisibility;
  }
  return merged;
};

export const useConfigStore = create<ConfigState>()((set, get) => ({
  config: defaultConfig,
  updateConfig: async (updates) => {
    set((state) => {
      const newConfig = ensureConfigComplete({ ...state.config, ...updates });
      // Config is only stored in memory - use exportConfig() to download JSON
      return { config: newConfig };
    });
  },
  resetConfig: async () => {
    set({ config: defaultConfig });
  },
  // Load config from static JSON file only
  loadConfigFromFile: async () => {
    if (typeof window === 'undefined') return null;
    
    try {
      const fileConfig = await fetchConfig();
      if (fileConfig) {
        const mergedConfig = ensureConfigComplete(fileConfig);
        set({ config: mergedConfig });
        return mergedConfig;
      }
    } catch (error) {
      console.warn('Failed to load config from file:', error);
    }
    
    return null;
  },
  // Export current config as JSON file for download
  exportConfig: () => {
    if (typeof window === 'undefined') return;
    const currentConfig = get().config;
    exportConfigAsJSON(currentConfig);
  },
  // Copy config JSON to clipboard
  copyConfig: async () => {
    if (typeof window === 'undefined') return false;
    const currentConfig = get().config;
    return await copyConfigToClipboard(currentConfig);
  },
}));

