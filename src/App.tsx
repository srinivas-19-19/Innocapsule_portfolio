import React, { useState } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import { Navbar } from './components/navigation/Navbar'
import { Hero } from './components/hero/Hero'
import { About } from './components/about/About'
import { Capabilities } from './components/capabilities/Capabilities'
import { FeaturedWork } from './components/projects/FeaturedWork'
import { Leadership } from './components/team/Leadership'
import { InternshipBanner } from './components/internships/InternshipBanner'
import { InternshipPortal } from './components/internships/InternshipPortal'
import { Contact } from './components/contact/Contact'
import { DeveloperShowcase } from './components/developers/DeveloperShowcase'
import { BrandMark } from './components/ui/BrandMark'
import { siteConfig } from './data/site'
import { Mail, ArrowUp, GraduationCap } from 'lucide-react'

type ActiveView = 'home' | 'developers' | 'internships'

const detectInitialView = (): ActiveView => {
  if (typeof window === 'undefined') return 'home'
  const path = window.location.pathname
  const hash = window.location.hash
  const search = window.location.search
  if (path.includes('internships') || hash.includes('internship') || search.includes('view=internships')) {
    return 'internships'
  }
  if (path.includes('developers') || hash.includes('developer') || search.includes('view=developers')) {
    return 'developers'
  }
  return 'home'
}

export const MainContent: React.FC = () => {
  const [currentView, setCurrentView] = useState<ActiveView>(detectInitialView)

  const [selectedDeveloper, setSelectedDeveloper] = useState<'founder' | 'co-founder'>(() => {
    if (typeof window !== 'undefined') {
      if (window.location.hash.includes('co-founder') || window.location.hash.includes('friend')) {
        return 'co-founder'
      }
    }
    return 'founder'
  })

  // Keep document title, meta description & canonical synchronized for route-level SEO
  React.useEffect(() => {
    const isInternships = currentView === 'internships'
    const isDevelopers = currentView === 'developers'
    const isCoFounder = selectedDeveloper === 'co-founder'

    document.title = isInternships
      ? 'Internship Portal — Engineering & AI Internships | InnoCapsule'
      : isDevelopers
      ? isCoFounder
        ? 'Manikanta Reddy Kuruva — Developer Profile | InnoCapsule'
        : 'Srinivasulu Gorkal — Founder & Developer Profile | InnoCapsule'
      : 'InnoCapsule — AI Systems, Full-Stack Web & Product Studio'

    const descEl = document.querySelector('meta[name="description"]')
    if (descEl) {
      descEl.setAttribute(
        'content',
        isInternships
          ? 'Apply for structured, zero-fee software engineering, full-stack web, Flutter mobile, and AI/ML internships at InnoCapsule aligned with AICTE guidelines.'
          : isDevelopers
          ? isCoFounder
            ? 'Explore Manikanta Reddy Kuruva’s full-stack and AI engineering portfolio, technical skills, projects, and downloadable CV at InnoCapsule.'
            : 'Explore Srinivasulu Gorkal’s engineering portfolio, Flutter, web, and machine learning projects, and downloadable CV at InnoCapsule.'
          : 'InnoCapsule builds scalable full-stack web platforms, AI agents, and custom digital products. Explore MediQuee, Mantralayam Stays, and our engineering team.'
      )
    }

    const canonicalEl = document.querySelector('link[rel="canonical"]')
    if (canonicalEl) {
      if (isInternships) {
        canonicalEl.setAttribute('href', 'https://www.innocapsule.in/internships')
      } else if (isDevelopers && window.location.pathname.includes('developers')) {
        canonicalEl.setAttribute('href', 'https://www.innocapsule.in/developers')
      } else {
        canonicalEl.setAttribute('href', 'https://www.innocapsule.in/')
      }
    }
  }, [currentView, selectedDeveloper])

  React.useEffect(() => {
    const syncRoute = () => {
      const path = window.location.pathname
      const hash = window.location.hash
      if (path.includes('internships') || hash.includes('internship-portal') || hash === '#internships-portal') {
        setCurrentView('internships')
      } else if (path.includes('developers') || hash.includes('developer')) {
        setCurrentView('developers')
        if (hash.includes('co-founder') || hash.includes('friend')) {
          setSelectedDeveloper('co-founder')
        } else {
          setSelectedDeveloper('founder')
        }
      } else if (hash === '#hero' || hash === '' || hash === '#about') {
        setCurrentView('home')
      }
    }
    window.addEventListener('hashchange', syncRoute)
    window.addEventListener('popstate', syncRoute)
    return () => {
      window.removeEventListener('hashchange', syncRoute)
      window.removeEventListener('popstate', syncRoute)
    }
  }, [])

  const updateUrlForView = (view: ActiveView, developer?: 'founder' | 'co-founder') => {
    const base = import.meta.env.BASE_URL || '/'
    const isRootHosted = base === '/'
    if (view === 'internships') {
      if (isRootHosted) {
        window.history.pushState({}, '', '/internships')
      } else {
        window.location.hash = '#internships-portal'
      }
    } else if (view === 'developers') {
      if (isRootHosted) {
        const hash = developer === 'co-founder' ? '#co-founder' : ''
        window.history.pushState({}, '', `/developers${hash}`)
      } else {
        window.location.hash = developer === 'co-founder' ? '#developer-friend' : '#developers'
      }
    } else {
      if (isRootHosted) {
        window.history.pushState({}, '', '/')
      } else {
        window.location.hash = '#hero'
      }
    }
  }

  const handleSelectView = (
    view: ActiveView,
    developer?: 'founder' | 'co-founder'
  ) => {
    setCurrentView(view)
    if (developer) {
      setSelectedDeveloper(developer)
    }
    updateUrlForView(view, developer)
  }

  const handleOpenDeveloper = (id: 'founder' | 'co-founder') => {
    setSelectedDeveloper(id)
    setCurrentView('developers')
    updateUrlForView('developers', id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleOpenInternshipPortal = () => {
    setCurrentView('internships')
    updateUrlForView('internships')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#F8F9FA] dark:bg-[#090B0E] text-[#111827] dark:text-[#F3F4F6] selection:bg-[#FF4500]/20 selection:text-[#FF4500] transition-colors duration-300">
      {/* Floating Pill Navbar with Theme Toggle */}
      <Navbar
        currentView={currentView}
        onSelectView={handleSelectView}
      />

      {/* Main Dynamic View Content */}
      <main>
        {currentView === 'internships' ? (
          <InternshipPortal
            onBackToHome={() => {
              setCurrentView('home')
              updateUrlForView('home')
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          />
        ) : currentView === 'developers' ? (
          <DeveloperShowcase
            initialDeveloper={selectedDeveloper}
            onBackToHome={() => {
              setCurrentView('home')
              updateUrlForView('home')
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          />
        ) : (
          <>
            {/* 1. Hero with 3D Intelligent Core */}
            <Hero />

            {/* 2. Editorial Storytelling: About Innocapsule */}
            <About />

            {/* 3. Interactive Capability System: What We Build */}
            <Capabilities />

            {/* 4. Portfolio Showcase: Selected Work */}
            <FeaturedWork />

            {/* 5. Leadership Core: 3D Interactive ID Cards with direct link to Developer Profiles */}
            <Leadership onOpenDeveloper={handleOpenDeveloper} />

            {/* 6. Student Engineering Internship Portal Strip */}
            <InternshipBanner onOpenPortal={handleOpenInternshipPortal} />

            {/* 7. Contact Transmission Section */}
            <Contact />
          </>
        )}
      </main>

      {/* Redesigned Studio Footer */}
      <footer className="border-t border-black/[0.08] dark:border-white/[0.08] py-12 bg-[#F8F9FA] dark:bg-[#090B0E] text-xs font-mono-tech text-neutral-500 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand & Ticker */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <BrandMark size={24} withText={true} animate={false} />
            <span className="hidden sm:inline text-neutral-300 dark:text-neutral-700">//</span>
            <span className="text-[11px] text-neutral-400 dark:text-neutral-500 tracking-wider">
              {siteConfig.ticker}
            </span>
          </div>

          {/* Direct Email & Internship Portal Links */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <a
              href="/internships"
              onClick={(e) => {
                e.preventDefault()
                handleOpenInternshipPortal()
              }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF4500]/10 border border-[#FF4500]/25 text-[#FF4500] hover:bg-[#FF4500] hover:text-white transition-all text-xs font-mono-tech font-semibold"
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Internship Portal</span>
            </a>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=info@innocapsule.in&su=Innocapsule%20Project%20Inquiry"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/[0.03] dark:bg-white/[0.04] border border-black/[0.06] dark:border-white/[0.08] text-neutral-700 dark:text-neutral-300 hover:text-[#FF4500] hover:border-[#FF4500]/30 transition-all text-xs font-mono-tech"
            >
              <Mail className="w-3.5 h-3.5 text-[#FF4500]" />
              <span>info@innocapsule.in</span>
            </a>
          </div>

          {/* Copyright & Back to Top */}
          <div className="flex items-center gap-5 text-[11px] text-neutral-500">
            <span>&copy; {new Date().getFullYear()} InnoCapsule. All rights reserved.</span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="hover:text-[#FF4500] transition-colors flex items-center gap-1 font-semibold text-neutral-600 dark:text-neutral-400"
              aria-label="Back to top of page"
            >
              <span>TOP</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  )
}

import { ThemeProvider as NextThemesProvider } from 'next-themes'

export const App: React.FC = () => {
  return (
    <NextThemesProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <ThemeProvider>
        <MainContent />
      </ThemeProvider>
    </NextThemesProvider>
  )
}

export default App
