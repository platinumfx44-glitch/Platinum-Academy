export const videoCategories = [
  { slug: 'general', en: 'General trading education', ar: 'تعليم تداول عام' },
  { slug: 'fundamentals', en: 'Trading fundamentals', ar: 'أساسيات التداول' },
  { slug: 'forex', en: 'Forex trading', ar: 'تداول الفوركس' },
  { slug: 'gold', en: 'Gold trading · XAU/USD', ar: 'تداول الذهب · XAU/USD' },
  { slug: 'crypto', en: 'Cryptocurrency', ar: 'العملات الرقمية' },
  { slug: 'stocks', en: 'Stocks', ar: 'الأسهم' },
  { slug: 'indices', en: 'Indices', ar: 'المؤشرات' },
  { slug: 'technical-analysis', en: 'Technical analysis', ar: 'التحليل الفني' },
  { slug: 'fundamental-analysis', en: 'Fundamental analysis', ar: 'التحليل الأساسي' },
  { slug: 'candlesticks', en: 'Candlestick patterns', ar: 'أنماط الشموع' },
  { slug: 'support-resistance', en: 'Support & resistance', ar: 'الدعم والمقاومة' },
  { slug: 'market-structure', en: 'Market structure', ar: 'بنية السوق' },
  { slug: 'price-action', en: 'Price action', ar: 'حركة السعر' },
  { slug: 'smc', en: 'Smart Money Concepts', ar: 'مفاهيم الأموال الذكية' },
  { slug: 'risk', en: 'Risk management', ar: 'إدارة المخاطر' },
  { slug: 'psychology', en: 'Trading psychology', ar: 'علم نفس التداول' },
  { slug: 'indicators', en: 'Trading indicators', ar: 'مؤشرات التداول' },
  { slug: 'strategies', en: 'Strategies & backtesting', ar: 'الاستراتيجيات والاختبار التاريخي' },
  { slug: 'robots', en: 'Automated trading & robots', ar: 'التداول الآلي والروبوتات' },
] as const;

const legacyCategoryMap: Record<string, string> = {
  'market foundations': 'fundamentals',
  'risk management': 'risk',
  'gold trading': 'gold',
  'trading process': 'fundamentals',
};
export function normalizeVideoCategory(value: string): string {
  const normalized = value.trim().toLowerCase().replace(/\s+/g, '-');
  if (videoCategories.some((item) => item.slug === normalized)) return normalized;
  return legacyCategoryMap[value.trim().toLowerCase()] || normalized;
}
export function videoCategoryLabel(value: string, language: 'en' | 'ar'): string {
  const slug = normalizeVideoCategory(value);
  const category = videoCategories.find((item) => item.slug === slug);
  return category ? category[language] : value;
}
