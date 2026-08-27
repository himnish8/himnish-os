import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { SystemBar } from '@/components/system/SystemBar';
import { Footer } from '@/components/layout/Footer';
import { CommandPalette } from '@/components/search/CommandPalette';
import { DevOverlay } from '@/components/layout/DevOverlay';
import { ModeProvider } from '@/components/system/ModeProvider';
import { BootSequence } from '@/components/system/BootSequence';
import { TerminalDrawer } from '@/components/terminal/TerminalDrawer';
import { KeyboardShortcutsModal } from '@/components/system/KeyboardShortcutsModal';
import { RecruiterModal } from '@/components/recruiter/RecruiterModal';

const sansFont = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const monoFont = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'https://himnish-os.vercel.app');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Himnish Wali — Software Engineer · Systems Builder',
  description: 'Personal engineering portfolio and workstation for Himnish Wali. Building intelligent systems for difficult real-world problems spanning enterprise platforms, FinTech, AI, and IoT.',
  keywords: [
    'Himnish Wali',
    'Software Engineer',
    'Systems Builder',
    'ProctorSync',
    'WealthWise',
    'Smart IoT Dustbin',
    'TrackMyWallet',
    'Systems Engineering',
    'Enterprise Architecture',
    'RBAC',
    'FinTech',
    'IoT',
    'AI',
    'TypeScript',
    'PostgreSQL'
  ],
  authors: [{ name: 'Himnish Wali' }],
  creator: 'Himnish Wali',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    title: 'Himnish Wali — Software Engineer · Systems Builder',
    description: 'I build systems for difficult real-world problems. Enterprise software, FinTech, AI, and IoT.',
    siteName: 'HIMNISH.OS',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Himnish Wali — Software Engineer · Systems Builder',
    description: 'I build systems for difficult real-world problems. Enterprise software, FinTech, AI, and IoT.',
    creator: '@himnish8',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Himnish Wali',
    jobTitle: 'Software Engineer',
    description: 'Software Engineer and Systems Builder focused on enterprise architecture, FinTech, AI, and IoT.',
    url: 'https://himnishwali.dev',
    sameAs: [
      'https://github.com/himnish8',
      'https://www.linkedin.com/in/himnish-wali-89a4b9235/',
    ],
    alumniOf: {
      '@type': 'EducationalOrganization',
      name: 'Computer Science & Engineering',
    },
    knowsAbout: [
      'Distributed Systems',
      'Operating Systems',
      'Role-Based Access Control (RBAC)',
      'Enterprise Software Architecture',
      'React',
      'TypeScript',
      'PostgreSQL',
      'Drizzle ORM',
      'WebAuthn',
      'Computer Vision (YOLO)',
      'Internet of Things (IoT)',
    ],
  };

  return (
    <html lang="en" className={`${sansFont.variable} ${monoFont.variable} dark`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-background text-foreground font-sans antialiased selection:bg-cyan-500/30 selection:text-cyan-300">
        {/* Skip to Main Content Link for Keyboard Accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-cyan-500 focus:text-slate-950 focus:font-mono focus:font-bold focus:rounded-xl focus:shadow-2xl focus:outline-none"
        >
          Skip to main content
        </a>

        <ModeProvider>
          {/* 1.5s First-visit Boot Sequence */}
          <BootSequence />

          {/* Global System Bar */}
          <SystemBar />

          {/* Main Content Area */}
          <main id="main-content" className="flex-1 min-h-screen">
            {children}
          </main>

          {/* Global Terminal Drawer (Triggered by T, >_ button, or search) */}
          <TerminalDrawer />

          {/* Global Search Command Palette (Cmd+K) */}
          <CommandPalette />

          {/* Global Keyboard Shortcuts Modal (?) */}
          <KeyboardShortcutsModal />

          {/* Engineering Dev Overlay (Alt+D / devmode) */}
          <DevOverlay />

          {/* Global Recruiter 60-Second Overview Modal */}
          <RecruiterModal />

          {/* Global Footer */}
          <Footer />
        </ModeProvider>
      </body>
    </html>
  );
}
