import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ProgressProvider } from '@/context/ProgressContext';
import { ToastProvider } from '@/context/ToastContext';
import ScrollProgress from '@/components/ScrollProgress';
import Header from '@/components/Header';
import CustomCursor from '@/components/effects/CustomCursor';
import CommandPalette from '@/components/effects/CommandPalette';
import EasterEggs from '@/components/effects/EasterEggs';
import MilestoneWatcher from '@/components/effects/MilestoneWatcher';
import TabTitleSwitcher from '@/components/effects/TabTitleSwitcher';
import SmoothScroll from '@/components/effects/SmoothScroll';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  title: 'Cyber Security Roadmap',
  description: '30-week roadmap to learn cyber security, ethical hacking, defense, and land a security job.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="bg-background text-gray-200 font-sans antialiased">
        <ToastProvider>
          <ProgressProvider>
            <SmoothScroll>
              <ScrollProgress />
              <Header />
              <CustomCursor />
              <CommandPalette />
              <EasterEggs />
              <MilestoneWatcher />
              <TabTitleSwitcher />
              {children}
            </SmoothScroll>
          </ProgressProvider>
        </ToastProvider>
      </body>
    </html>
  );
}