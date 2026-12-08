import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import ClientProviders from './ClientProviders';
import InlineScript from './components/InlineScript';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
  preload: true,
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
  preload: false,
});

const SITE_URL = 'https://abdulkadir-khan.vercel.app';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Abdul Kadir Khan — Frontend Engineer | React.js | JavaScript | Next.js',
  description:
    'Frontend Engineer with 4+ years of professional React.js and JavaScript experience across fintech and live-streaming platforms, plus independent full-stack SaaS and AI projects with Node.js, Express.js, PostgreSQL, Supabase, and Groq AI.',
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    title: 'Abdul Kadir Khan — Frontend Engineer | React.js | JavaScript | Next.js',
    description:
      'Frontend Engineer with 4+ years of professional React.js and JavaScript experience across fintech and live-streaming platforms, plus independent full-stack SaaS and AI projects with Node.js, Express.js, PostgreSQL, Supabase, and Groq AI.',
    siteName: 'Abdul Kadir Khan Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abdul Kadir Khan — Frontend Engineer | React.js | JavaScript | Next.js',
    description:
      'Frontend Engineer with 4+ years of professional React.js and JavaScript experience across fintech and live-streaming platforms, plus independent full-stack SaaS and AI projects with Node.js, Express.js, PostgreSQL, Supabase, and Groq AI.',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

const themeInitScript = `(function(){try{var t=localStorage.getItem('portfolio-theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='dark';}})();`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        <meta name="theme-color" content="#09090b" />
        <InlineScript html={themeInitScript} />
      </head>
      <body>
        <ClientProviders>
          <main>{children}</main>
        </ClientProviders>
      </body>
    </html>
  );
}
