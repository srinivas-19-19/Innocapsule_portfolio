import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Menu,
  Home,
  Info,
  Sparkles,
  FolderGit2,
  Users,
  Code2,
  GraduationCap,
  Mail,
} from 'lucide-react'
import { BrandMark } from '../ui/BrandMark'
import { ThemeToggle } from '../ui/ThemeToggle'
import { MobileMenu } from './MobileMenu'

interface NavbarProps {
  currentView?: 'home' | 'developers' | 'internships'
  onSelectView?: (
    view: 'home' | 'developers' | 'internships',
    developer?: 'founder' | 'co-founder'
  ) => void
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView = 'home',
  onSelectView,
}) => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { label: 'Home', href: '#hero', icon: Home, view: 'home' as const },
    { label: 'About', href: '#about', icon: Info, view: 'home' as const },
    { label: 'Services', href: '#capabilities', icon: Sparkles, view: 'home' as const },
    { label: 'Projects', href: '#work', icon: FolderGit2, view: 'home' as const },
    { label: 'Team', href: '#team', icon: Users, view: 'home' as const },
    { label: 'Developers', href: '/developers', icon: Code2, view: 'developers' as const },
    { label: 'Contact', href: '#contact', icon: Mail, view: 'home' as const },
  ]

  const handleOpenInternships = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    if (onSelectView) {
      onSelectView('internships')
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleNavClick = (
    e: React.MouseEvent,
    item: { label: string; href: string; view: 'home' | 'developers' | 'internships' }
  ) => {
    if (item.view === 'developers' || item.view === 'internships') {
      e.preventDefault()
      if (onSelectView) {
        onSelectView(item.view)
      }
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      if (currentView !== 'home') {
        e.preventDefault()
        if (onSelectView) {
          onSelectView('home')
        }
        setTimeout(() => {
          const el = document.querySelector(item.href)
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' })
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }
        }, 100)
      }
    }
  }

  return (
    <>
      <motion.header
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 w-full z-40 transition-all duration-300 ${
          scrolled
            ? 'py-3 glass-nav shadow-[0_4px_24px_rgba(0,0,0,0.06)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.4)]'
            : 'py-4 sm:py-5 bg-transparent'
        }`}
      >
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4">
          {/* Brand Logo (Left) */}
          <div className="flex items-center justify-start shrink-0">
            <a
              href="#hero"
              onClick={(e) => {
                if (currentView !== 'home' && onSelectView) {
                  e.preventDefault()
                  onSelectView('home')
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }
              }}
              className="flex items-center group focus:outline-none rounded-lg py-1 select-none"
              aria-label="Innocapsule Home"
            >
              <BrandMark size={24} withText={true} />
            </a>
          </div>

          {/* Center Floating Pill Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 px-2 xl:px-3 py-1.5 rounded-full bg-white/85 dark:bg-[#121620]/80 border border-black/[0.08] dark:border-white/[0.1] shadow-sm backdrop-blur-md">
            {navItems.map((item) => {
              const Icon = item.icon
              const isDedicatedActive =
                item.view === 'developers' && currentView === 'developers'
              const isHomeActive = item.label === 'Home' && currentView === 'home' && !scrolled

              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item)}
                  className={`relative px-2.5 xl:px-3 py-1.5 text-xs font-semibold tracking-wide transition-all duration-200 rounded-full flex items-center gap-1.5 whitespace-nowrap focus:outline-none ${
                    isDedicatedActive
                      ? 'bg-[#FF4500] text-white shadow-[0_2px_12px_rgba(255,69,0,0.4)]'
                      : isHomeActive
                      ? 'text-[#FF4500] dark:text-[#FF6B35]'
                      : 'text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-black/[0.03] dark:hover:bg-white/[0.05]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 hidden xl:block ${isDedicatedActive ? 'text-white' : ''}`} />
                  <span>{item.label}</span>
                </a>
              )
            })}
          </nav>

          {/* Right Actions: Prominent Internships CTA + Theme Toggle (Desktop) */}
          <div className="hidden lg:flex items-center justify-end gap-2.5 shrink-0">
            <a
              href="/internships"
              onClick={handleOpenInternships}
              className={`px-4 py-2 rounded-full bg-[#FF4500] hover:bg-[#E03E00] text-white text-xs font-bold tracking-wide shadow-[0_2px_14px_rgba(255,69,0,0.38)] hover:shadow-[0_4px_20px_rgba(255,69,0,0.5)] transition-all duration-200 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                currentView === 'internships' ? 'ring-2 ring-[#FF4500]/40 ring-offset-2 ring-offset-[#F8F9FA] dark:ring-offset-[#090B0E]' : ''
              }`}
            >
              <GraduationCap className="w-4 h-4 shrink-0" />
              <span>Internships</span>
            </a>
            <ThemeToggle size="md" />
          </div>

          {/* Mobile & Tablet Right Controls: Internships Button + Theme Toggle + Hamburger */}
          <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden shrink-0">
            <a
              href="/internships"
              onClick={handleOpenInternships}
              className={`px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-full bg-[#FF4500] hover:bg-[#E03E00] text-white text-[11px] sm:text-xs font-bold shadow-[0_2px_12px_rgba(255,69,0,0.35)] transition-all inline-flex items-center gap-1 whitespace-nowrap shrink-0 ${
                currentView === 'internships' ? 'ring-2 ring-[#FF4500]/40' : ''
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5 shrink-0" />
              <span>Internships</span>
            </a>
            <ThemeToggle size="sm" />
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-1.5 sm:p-2 rounded-lg text-neutral-700 dark:text-neutral-300 hover:text-black dark:hover:text-white bg-black/[0.04] dark:bg-white/[0.06] border border-black/[0.08] dark:border-white/[0.1] transition-colors shrink-0"
              aria-label="Open navigation menu"
            >
              <Menu className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        currentView={currentView}
        onSelectView={onSelectView}
      />
    </>
  )
}
