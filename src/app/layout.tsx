import type { Metadata } from 'next';
import './globals.css';
import { SiteProvider } from '@/components/site-provider';
import { Navbar, Footer } from '@/components/chrome';
import { SkipLink } from '@/components/skip-link';
import { cookies } from 'next/headers';
export const metadata: Metadata = { title: 'Platinum Academy — Master the Markets', description: 'A thoughtful, structured education in trading, markets and risk. Learn. Analyze. Trade Smarter.', keywords: ['trading education','gold trading','market analysis','Platinum FX'], openGraph: { title: 'Platinum Academy', description: 'Master the markets.', type: 'website' } };
export default async function RootLayout({ children }: Readonly<{children: React.ReactNode}>) { const cookieLang=(await cookies()).get('platinum-language')?.value;const lang=cookieLang==='ar'?'ar':'en'; return <html lang={lang} dir={lang==='ar'?'rtl':'ltr'} suppressHydrationWarning><head><link rel="preconnect" href="https://images.unsplash.com"/></head><body><SiteProvider initialLang={lang}><SkipLink/><Navbar/><main id="main-content" tabIndex={-1}>{children}</main><Footer/></SiteProvider></body></html>; }
