import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, GraduationCap, ShieldCheck } from 'lucide-react'
import { internshipTracks } from '../../data/internships'

interface InternshipBannerProps {
  onOpenPortal: () => void
}

export const InternshipBanner: React.FC<InternshipBannerProps> = ({ onOpenPortal }) => {
  return (
    <section
      id="internships"
      className="relative py-20 sm:py-24 border-t border-black/[0.06] dark:border-white/[0.06] bg-neutral-100/60 dark:bg-[#06080D] overflow-hidden transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl bg-white dark:bg-[#0B0F17] border border-black/[0.08] dark:border-white/[0.08] p-7 sm:p-10 lg:p-12 shadow-[0_12px_36px_rgba(0,0,0,0.04)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.35)] flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none" />

          <div className="relative z-10 max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF4500]/10 border border-[#FF4500]/25 text-[#FF4500] text-xs font-mono-tech font-semibold uppercase tracking-wider">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>// INNOCAPSULE // INTERNSHIP PORTAL</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
              Student Engineering Internships
            </h2>

            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Structured, mentor-led internships across Full-Stack Web, AI / ML, Flutter Mobile, and UI/UX Engineering—zero student fees, real production deliverables, and verifiable completion certificates aligned with AICTE guidelines.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {internshipTracks.map((track) => (
                <span
                  key={track.id}
                  className="px-2.5 py-1 rounded-md bg-black/[0.03] dark:bg-white/[0.04] border border-black/[0.07] dark:border-white/[0.08] text-[11px] font-mono-tech text-neutral-700 dark:text-neutral-300"
                >
                  {track.title.replace(' Intern', '')}
                </span>
              ))}
            </div>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
            <a
              href="/internships"
              onClick={(e) => {
                e.preventDefault()
                onOpenPortal()
              }}
              className="px-7 py-3.5 rounded-full bg-[#FF4500] hover:bg-[#E03E00] text-white text-xs font-bold shadow-[0_4px_16px_rgba(255,69,0,0.35)] hover:shadow-[0_6px_24px_rgba(255,69,0,0.5)] transition-all flex items-center justify-center gap-2"
            >
              <span>Open Internship Portal</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <div className="inline-flex items-center justify-center gap-1.5 text-[11px] font-mono-tech text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>₹0 Fee • Remote &amp; Hybrid Tracks</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
