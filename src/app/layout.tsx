import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/context/ThemeContext';
import { LanguageProvider } from '@/context/LanguageContext';
import { UserStateProvider } from '@/context/UserStateContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Bhopal Tourism — AI Smart Travel Companion | City of Lakes & Heritage',
  description:
    'Discover Bhopal, Madhya Pradesh: Explore Asia’s largest Upper Lake, UNESCO World Heritage Sanchi Stupa & Bhimbetka Rock Art, Taj-ul-Masajid, royal cuisine, and AI trip planning.',
  keywords: [
    'Bhopal Tourism',
    'City of Lakes',
    'Upper Lake Bhojtal',
    'Sanchi Stupa UNESCO',
    'Bhimbetka Caves',
    'Van Vihar National Park',
    'Taj-ul-Masajid',
    'Bhopal AI Trip Planner',
    'Madhya Pradesh Tourism',
    'Bhopal Street Food',
    'Poha Jalebi',
  ],
  authors: [{ name: 'Bhopal Smart Tourism Platform' }],
  openGraph: {
    title: 'Bhopal Tourism — Discover the City of Lakes & UNESCO Heritage',
    description:
      'Official smart tourism guide for Bhopal with AI multi-day itinerary generation, interactive maps, verified safety contacts, and authentic Nawabi food trail.',
    type: 'website',
    locale: 'en_IN',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen flex flex-col antialiased selection:bg-teal-500 selection:text-white`}
      >
        <ThemeProvider>
          <LanguageProvider>
            <UserStateProvider>
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </UserStateProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
