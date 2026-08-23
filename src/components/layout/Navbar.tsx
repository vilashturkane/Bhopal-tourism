'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Compass,
  Sparkles,
  Bookmark,
  Menu,
  X,
  Bot,
  User,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useUserState } from '@/context/UserStateContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeToggle } from './ThemeToggle';
import { cn } from '@/lib/utils';

export function Navbar() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const { favorites } = useUserState();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on page navigation
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: t.nav.home, href: '/' },
    { name: t.nav.explore, href: '/explore' },
    { name: t.nav.map, href: '/map' },
    {
      name: t.nav.planner,
      href: '/planner',
      highlight: true,
      icon: <Sparkles size={15} className="text-amber-400 fill-amber-400/20" />,
    },
    {
      name: t.nav.assistant,
      href: '/assistant',
      icon: <Bot size={15} className="text-teal-500" />,
    },
    { name: t.nav.events, href: '/events' },
    { name: t.nav.food, href: '/food' },
    { name: t.nav.safety, href: '/safety' },
  ];

  return (
    <header
      className={cn(
        'sticky top-0 z-50 transition-all duration-300 w-full',
        scrolled
          ? 'bg-white/90 dark:bg-slate-950/90 backdrop-blur-md shadow-sm border-b border-slate-200/80 dark:border-slate-800/80 py-3'
          : 'bg-white/70 dark:bg-slate-950/70 backdrop-blur-sm py-4'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-teal-600 via-teal-500 to-amber-500 flex items-center justify-center text-white shadow-md shadow-teal-500/20 group-hover:scale-105 transition-transform duration-200">
              <Compass size={22} className="animate-spin-slow" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg sm:text-xl tracking-tight bg-gradient-to-r from-teal-700 via-teal-600 to-amber-600 dark:from-teal-400 dark:via-teal-300 dark:to-amber-300 bg-clip-text text-transparent">
                  Bhopal Tourism
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-md bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 hidden sm:inline-block">
                  AI Smart
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium tracking-wide">
                City of Lakes & Heritage
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'px-3 py-2 rounded-xl text-sm font-medium transition-all duration-150 flex items-center gap-1.5',
                    isActive
                      ? 'bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 font-semibold shadow-2xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-300 hover:bg-slate-100/70 dark:hover:bg-slate-800/60',
                    link.highlight &&
                      !isActive &&
                      'text-teal-700 dark:text-teal-300 font-medium bg-teal-50/50 dark:bg-teal-950/30'
                  )}
                >
                  {link.icon}
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Action Group */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <LanguageSwitcher />
            <ThemeToggle />

            {/* Dashboard / Saved Link */}
            <Link
              href="/dashboard"
              className={cn(
                'relative p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/60 transition active:scale-95',
                pathname === '/dashboard' && 'bg-teal-50 text-teal-700 dark:bg-teal-950/80 dark:text-teal-300'
              )}
              aria-label="View Saved Places and Itineraries"
              title="Dashboard"
            >
              <Bookmark size={18} />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-teal-600 text-white rounded-full text-[10px] font-bold flex items-center justify-center shadow-xs">
                  {favorites.length}
                </span>
              )}
            </Link>

            {/* Account / Login Link */}
            <Link
              href="/login"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 transition shadow-xs active:scale-95"
            >
              <User size={15} />
              <span>{t.nav.login}</span>
            </Link>

            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1.5 pb-3 animate-in slide-in-from-top-2 duration-200">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 font-semibold'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  )}
                >
                  {link.icon || <Compass size={18} className="text-slate-400" />}
                  <span>{link.name}</span>
                </Link>
              );
            })}

            <div className="pt-2 mt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between px-2">
              <Link
                href="/login"
                className="w-full text-center py-2.5 rounded-xl text-sm font-semibold bg-teal-600 text-white hover:bg-teal-700 transition shadow-xs"
              >
                {t.nav.login} / {t.nav.signup}
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
