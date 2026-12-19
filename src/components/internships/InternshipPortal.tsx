import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileCheck2,
  GraduationCap,
  Laptop,
  Mail,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react'
import {
  internshipPolicy,
  internshipStages,
  internshipTracks,
  type InternshipTrack,
} from '../../data/internships'

interface InternshipPortalProps {
  onBackToHome?: () => void
}

type DepartmentFilter = 'All' | 'Web & Mobile' | 'AI & Data' | 'UI / UX'

export const InternshipPortal: React.FC<InternshipPortalProps> = ({ onBackToHome }) => {
  const [filter, setFilter] = useState<DepartmentFilter>('All')
  const [selectedTrack, setSelectedTrack] = useState<InternshipTrack | null>(null)
  const [copiedId, setCopiedId] = useState(false)

  // Application form state
  const [studentName, setStudentName] = useState('')
  const [studentEmail, setStudentEmail] = useState('')
  const [studentPhone, setStudentPhone] = useState('')
  const [collegeName, setCollegeName] = useState('')
  const [degreeYear, setDegreeYear] = useState('')
  const [durationPref, setDurationPref] = useState('8 Weeks')
  const [portfolioUrl, setPortfolioUrl] = useState('')
  const [notes, setNotes] = useState('')
  const [submittedReady, setSubmittedReady] = useState(false)
  const [copiedApplication, setCopiedApplication] = useState(false)

  const filteredTracks =
    filter === 'All'
      ? internshipTracks
      : internshipTracks.filter((track) => track.department === filter)

  const openApplicationModal = (track: InternshipTrack) => {
    setSelectedTrack(track)
    setSubmittedReady(false)
    setCopiedApplication(false)
  }

  const closeApplicationModal = () => {
    setSelectedTrack(null)
    setSubmittedReady(false)
  }

  const buildApplicationSummary = () => {
    const trackTitle = selectedTrack ? `${selectedTrack.title} (${selectedTrack.code})` : 'Internship Track'
    return [
      `Internship Application — ${trackTitle}`,
      `----------------------------------------`,
      `Full Name: ${studentName.trim()}`,
      `Email: ${studentEmail.trim()}`,
      `Phone: ${studentPhone.trim()}`,
      `College / Institution: ${collegeName.trim()}`,
      `Course & Year / Semester: ${degreeYear.trim()}`,
      `Preferred Duration: ${durationPref}`,
      `GitHub / Portfolio / LinkedIn: ${portfolioUrl.trim() || 'Not provided'}`,
      `Statement / Relevant Skills: ${notes.trim() || 'Interested in hands-on project mentorship.'}`,
      ``,
      `Submitted via InnoCapsule Internship Portal (https://www.innocapsule.in/internships)`,
    ].join('\n')
  }

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmittedReady(true)
  }

  const handleCopyCoordinatorEmail = () => {
    navigator.clipboard.writeText(internshipPolicy.coordinatorEmail)
    setCopiedId(true)
    setTimeout(() => setCopiedId(false), 2500)
  }

  const handleCopyApplication = () => {
    navigator.clipboard.writeText(buildApplicationSummary())
    setCopiedApplication(true)
    setTimeout(() => setCopiedApplication(false), 2500)
  }

  const emailSubject = encodeURIComponent(
    `[Internship Application] ${selectedTrack?.code ?? 'IC'} ${selectedTrack?.title ?? ''} — ${studentName.trim() || 'Applicant'}`
  )
  const emailBody = encodeURIComponent(buildApplicationSummary())
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${internshipPolicy.coordinatorEmail}&su=${emailSubject}&body=${emailBody}`
  const mailtoUrl = `mailto:${internshipPolicy.coordinatorEmail}?subject=${emailSubject}&body=${emailBody}`

  return (
    <div className="relative w-full min-h-screen pt-24 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Subtle Ambient Background Glow */}
      <div className="absolute top-16 left-1/2 -translate-x-1/2 w-[38rem] h-[22rem] bg-[#FF4500]/[0.05] rounded-full blur-[140px] pointer-events-none" />

      {/* Top Navigation & Portal Status Strip */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        {onBackToHome && (
          <button
            onClick={onBackToHome}
            type="button"
            className="inline-flex items-center gap-2 text-xs font-medium text-neutral-600 hover:text-[#FF4500] dark:text-neutral-300 dark:hover:text-[#FF4500] transition-colors py-1.5 px-3.5 rounded-full bg-black/[0.03] dark:bg-white/[0.05] border border-black/[0.07] dark:border-white/[0.09] w-fit cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to InnoCapsule Home
          </button>
        )}

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-400 text-xs font-mono-tech font-semibold w-fit">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>INTERNSHIP PORTAL OPEN // ZERO-FEE MERIT PROGRAM</span>
        </div>
      </div>

      {/* Hero Banner Card */}
      <section className="relative z-10 rounded-3xl overflow-hidden bg-white dark:bg-[#0C1018] border border-black/[0.08] dark:border-white/[0.08] p-6 sm:p-10 lg:p-12 shadow-[0_12px_40px_rgba(0,0,0,0.04)] dark:shadow-[0_16px_44px_rgba(0,0,0,0.4)] mb-12">
        <div className="absolute inset-0 bg-tech-grid opacity-25 dark:opacity-20 pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF4500]/10 border border-[#FF4500]/25 text-[#FF4500] text-xs font-mono-tech font-semibold uppercase tracking-wider">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>// INNOCAPSULE // INTERNSHIP PORTAL</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-neutral-900 dark:text-white leading-[1.12]">
              Industry Engineering &amp; AI{' '}
              <span className="text-[#FF4500]">Internship Portal</span>
            </h1>

            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-2xl">
              InnoCapsule provides structured, mentor-led engineering internships for college students across Web Platforms, Mobile Apps, AI / Machine Learning, and UI/UX Design—aligned with AICTE National Internship Guidelines.
            </p>

            {/* Primary Portal Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#open-tracks"
                className="px-6 py-3 rounded-full bg-[#FF4500] hover:bg-[#E03E00] text-white text-xs font-bold shadow-[0_4px_16px_rgba(255,69,0,0.35)] transition-all inline-flex items-center gap-2"
              >
                <span>Browse Open Tracks</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => openApplicationModal(internshipTracks[0])}
                className="px-6 py-3 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 hover:bg-neutral-800 dark:hover:bg-neutral-100 text-xs font-bold transition-all inline-flex items-center gap-2 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Apply Now</span>
              </button>
            </div>
          </div>

          {/* Right Summary Compliance Panel */}
          <div className="lg:col-span-4 rounded-2xl bg-neutral-50 dark:bg-[#121722] border border-black/[0.07] dark:border-white/[0.08] p-5 space-y-4">
            <div className="flex items-center gap-2 border-b border-black/[0.06] dark:border-white/[0.07] pb-3">
              <ShieldCheck className="w-4 h-4 text-[#FF4500]" />
              <span className="text-xs font-mono-tech font-bold uppercase tracking-wider text-neutral-900 dark:text-white">
                Program Charter &amp; Compliance
              </span>
            </div>

            <dl className="space-y-3 text-xs">
              <div className="flex items-start justify-between gap-3">
                <dt className="text-neutral-500 dark:text-neutral-400">Student Fee</dt>
                <dd className="font-semibold text-emerald-600 dark:text-emerald-400 text-right">
                  ₹0 (100% Free)
                </dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="text-neutral-500 dark:text-neutral-400">Internship Mode</dt>
                <dd className="font-semibold text-neutral-800 dark:text-neutral-200 text-right">
                  Remote / Hybrid
                </dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="text-neutral-500 dark:text-neutral-400">Duration</dt>
                <dd className="font-semibold text-neutral-800 dark:text-neutral-200 text-right">
                  4 – 16 Weeks
                </dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="text-neutral-500 dark:text-neutral-400">Certification</dt>
                <dd className="font-semibold text-neutral-800 dark:text-neutral-200 text-right">
                  Verified Completion Certificate
                </dd>
              </div>
              <div className="pt-2 border-t border-black/[0.06] dark:border-white/[0.07] flex items-center justify-between gap-2">
                <span className="text-neutral-500 dark:text-neutral-400">Coordinator</span>
                <button
                  type="button"
                  onClick={handleCopyCoordinatorEmail}
                  className="inline-flex items-center gap-1.5 font-mono-tech font-semibold text-[#FF4500] hover:underline cursor-pointer"
                >
                  <span>{internshipPolicy.coordinatorEmail}</span>
                  {copiedId ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                </button>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Open Internship Tracks Section */}
      <section id="open-tracks" className="relative z-10 mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF4500]" />
              <span className="text-xs font-mono-tech text-[#FF4500] uppercase tracking-widest font-semibold">
                // OPEN INTERNSHIP TRACKS
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
              Available Roles &amp; Domains
            </h2>
          </div>

          {/* Domain Filter Tabs */}
          <div className="inline-flex flex-wrap gap-1.5 p-1 rounded-full bg-black/[0.04] dark:bg-white/[0.05] border border-black/[0.07] dark:border-white/[0.08] w-fit">
            {(['All', 'Web & Mobile', 'AI & Data', 'UI / UX'] as DepartmentFilter[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  filter === tab
                    ? 'bg-[#FF4500] text-white shadow-sm'
                    : 'text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Tracks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredTracks.map((track) => (
            <motion.article
              key={track.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4 }}
              className="rounded-2xl bg-white dark:bg-[#0B0F17] border border-black/[0.08] dark:border-white/[0.08] hover:border-[#FF4500]/50 p-6 sm:p-7 flex flex-col justify-between shadow-sm hover:shadow-[0_12px_36px_rgba(255,69,0,0.1)] transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-black/[0.06] dark:border-white/[0.06] text-xs font-mono-tech">
                  <span className="text-[#FF4500] font-bold">
                    {track.code} // {track.department}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 text-[11px] font-semibold">
                    {track.openings}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold text-neutral-900 dark:text-white tracking-tight mb-2">
                  {track.title}
                </h3>

                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed mb-4">
                  {track.summary}
                </p>

                {/* Metadata Grid */}
                <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-neutral-50 dark:bg-white/[0.03] border border-black/[0.05] dark:border-white/[0.06] text-xs mb-4">
                  <div className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
                    <Clock className="w-3.5 h-3.5 text-[#FF4500] shrink-0" />
                    <span>{track.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
                    <Laptop className="w-3.5 h-3.5 text-[#FF4500] shrink-0" />
                    <span>{track.mode}</span>
                  </div>
                  <div className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
                    <Award className="w-3.5 h-3.5 text-[#FF4500] shrink-0" />
                    <span>{track.stipend}</span>
                  </div>
                  <div className="col-span-2 flex items-start gap-2 text-neutral-700 dark:text-neutral-300">
                    <BookOpen className="w-3.5 h-3.5 text-[#FF4500] shrink-0 mt-0.5" />
                    <span>{track.eligibility}</span>
                  </div>
                </div>

                {/* Deliverables */}
                <div className="space-y-1.5 mb-5">
                  <div className="text-[11px] font-mono-tech uppercase tracking-wider text-neutral-500 dark:text-neutral-400 font-semibold">
                    Key Deliverables
                  </div>
                  {track.deliverables.map((item) => (
                    <div key={item} className="flex items-start gap-2 text-xs text-neutral-600 dark:text-neutral-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#FF4500] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-black/[0.06] dark:border-white/[0.06] flex flex-col gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {track.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded-md bg-black/[0.03] dark:bg-white/[0.05] border border-black/[0.06] dark:border-white/[0.08] text-[11px] font-mono-tech text-neutral-700 dark:text-neutral-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => openApplicationModal(track)}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#FF4500] hover:bg-[#E03E00] text-white text-xs font-bold shadow-[0_3px_12px_rgba(255,69,0,0.28)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Apply for {track.code}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Structured 4-Stage Internship Lifecycle */}
      <section className="relative z-10 mb-16">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF4500]" />
            <span className="text-xs font-mono-tech text-[#FF4500] uppercase tracking-widest font-semibold">
              // INTERNSHIP WORKFLOW &amp; EVALUATION
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
            How the Program Works
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {internshipStages.map((stage) => (
            <div
              key={stage.step}
              className="rounded-2xl bg-white dark:bg-[#0B0F17] border border-black/[0.08] dark:border-white/[0.08] p-6 flex flex-col gap-3"
            >
              <span className="text-xs font-mono-tech font-bold text-[#FF4500]">
                STEP {stage.step}
              </span>
              <h3 className="text-base font-bold text-neutral-900 dark:text-white">
                {stage.title}
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {stage.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Academic Credit, AICTE Compliance & Verification Desk */}
      <section className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#0B0F17] border border-black/[0.08] dark:border-white/[0.08] p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono-tech font-bold text-[#FF4500] uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Zero-Fee Policy &amp; Academic Guidelines</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white">
            Student Protection &amp; University Support
          </h2>
          <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-600 dark:text-neutral-300">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#FF4500] shrink-0 mt-0.5" />
              <span>
                <strong>Zero Fee Policy:</strong> InnoCapsule does not charge students any registration fee, security deposit, training charge, or certificate issuance fee.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#FF4500] shrink-0 mt-0.5" />
              <span>
                <strong>Academic Credit &amp; NOC Support:</strong> We provide internship offer letters, weekly attendance/progress logs, and evaluation reports required by colleges and universities.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#FF4500] shrink-0 mt-0.5" />
              <span>
                <strong>Completion Criteria:</strong> Completion certificates are issued strictly upon completing assigned project milestones and passing the final mentor review.
              </span>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-neutral-50 dark:bg-[#0E131E] border border-black/[0.08] dark:border-white/[0.08] p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono-tech font-bold text-[#FF4500] uppercase tracking-wider">
              <FileCheck2 className="w-4 h-4" />
              <span>Certificate &amp; Placement Desk</span>
            </div>
            <h2 className="text-xl font-bold text-neutral-900 dark:text-white">
              Verify an Internship Certificate
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Universities, T&amp;P cells, and recruiters can verify any InnoCapsule Offer Letter or Internship Completion Certificate ID directly through our official coordinator desk.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${internshipPolicy.coordinatorEmail}&su=${encodeURIComponent(
                'Internship Certificate / Academic Verification Request'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2.5 px-4 rounded-xl bg-[#FF4500] hover:bg-[#E03E00] text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Verify via Email</span>
            </a>

            <button
              type="button"
              onClick={handleCopyCoordinatorEmail}
              className="py-2.5 px-4 rounded-xl bg-white dark:bg-white/[0.06] border border-black/[0.08] dark:border-white/[0.1] text-neutral-800 dark:text-neutral-200 text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
            >
              {copiedId ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedId ? 'Copied' : 'Copy Email'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Application Modal */}
      <AnimatePresence>
        {selectedTrack && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeApplicationModal}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#0E131F] border border-black/[0.1] dark:border-white/[0.12] rounded-3xl p-6 sm:p-8 shadow-2xl z-10"
            >
              <button
                type="button"
                onClick={closeApplicationModal}
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-neutral-100 dark:bg-white/[0.08] hover:bg-neutral-200 dark:hover:bg-white/[0.15] text-neutral-600 dark:text-neutral-300 flex items-center justify-center cursor-pointer"
                aria-label="Close application modal"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="mb-5 pr-8">
                <span className="text-[11px] font-mono-tech font-bold text-[#FF4500] uppercase tracking-wider">
                  {selectedTrack.code} // APPLICATION FORM
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white mt-1">
                  Apply: {selectedTrack.title}
                </h2>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                  Zero fee required. Fill in your academic &amp; portfolio details to submit directly to {internshipPolicy.coordinatorEmail}.
                </p>
              </div>

              {!submittedReady ? (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[11px] font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                        placeholder="e.g. Ananya Sharma"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-white/[0.04] border border-black/[0.1] dark:border-white/[0.12] text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-[#FF4500]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={studentEmail}
                        onChange={(e) => setStudentEmail(e.target.value)}
                        placeholder="you@college.edu"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-white/[0.04] border border-black/[0.1] dark:border-white/[0.12] text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-[#FF4500]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[11px] font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={studentPhone}
                        onChange={(e) => setStudentPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-white/[0.04] border border-black/[0.1] dark:border-white/[0.12] text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-[#FF4500]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                        Preferred Duration *
                      </label>
                      <select
                        value={durationPref}
                        onChange={(e) => setDurationPref(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#131926] border border-black/[0.1] dark:border-white/[0.12] text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-[#FF4500]"
                      >
                        <option value="4 Weeks">4 Weeks</option>
                        <option value="6 Weeks">6 Weeks</option>
                        <option value="8 Weeks">8 Weeks</option>
                        <option value="12 Weeks">12 Weeks</option>
                        <option value="16 Weeks">16 Weeks</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[11px] font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                        College / University Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={collegeName}
                        onChange={(e) => setCollegeName(e.target.value)}
                        placeholder="e.g. MITS / SVCE / Polytechnic"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-white/[0.04] border border-black/[0.1] dark:border-white/[0.12] text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-[#FF4500]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                        Degree, Branch &amp; Semester *
                      </label>
                      <input
                        type="text"
                        required
                        value={degreeYear}
                        onChange={(e) => setDegreeYear(e.target.value)}
                        placeholder="e.g. B.Tech CSE, 6th Sem"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-white/[0.04] border border-black/[0.1] dark:border-white/[0.12] text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-[#FF4500]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      GitHub / Portfolio / LinkedIn URL
                    </label>
                    <input
                      type="url"
                      value={portfolioUrl}
                      onChange={(e) => setPortfolioUrl(e.target.value)}
                      placeholder="https://github.com/username"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-white/[0.04] border border-black/[0.1] dark:border-white/[0.12] text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-[#FF4500]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      Skills / Brief Statement
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Mention projects you've built or technologies you know..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-white/[0.04] border border-black/[0.1] dark:border-white/[0.12] text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-[#FF4500]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-[#FF4500] hover:bg-[#E03E00] text-white text-xs font-bold shadow-[0_4px_16px_rgba(255,69,0,0.35)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Prepare &amp; Submit Application</span>
                  </button>
                </form>
              ) : (
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 text-xs text-emerald-800 dark:text-emerald-300">
                    Your application packet is formatted and ready to send to{' '}
                    <strong>{internshipPolicy.coordinatorEmail}</strong>. Click below to send it via your email client.
                  </div>

                  <pre className="p-3.5 rounded-xl bg-neutral-100 dark:bg-black/40 border border-black/[0.06] dark:border-white/[0.08] text-[11px] font-mono-tech text-neutral-700 dark:text-neutral-300 whitespace-pre-wrap overflow-x-auto max-h-48">
                    {buildApplicationSummary()}
                  </pre>

                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <a
                      href={gmailUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2.5 px-4 rounded-xl bg-[#FF4500] hover:bg-[#E03E00] text-white text-xs font-bold flex items-center justify-center gap-2"
                    >
                      <span>Send via Gmail</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <a
                      href={mailtoUrl}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-bold flex items-center justify-center gap-2"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Default Mail App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyApplication}
                      className="py-2.5 px-4 rounded-xl bg-neutral-100 dark:bg-white/[0.08] text-neutral-800 dark:text-neutral-200 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      {copiedApplication ? (
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>{copiedApplication ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmittedReady(false)}
                    className="w-full py-2 text-xs text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200 cursor-pointer"
                  >
                    ← Edit Application Details
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
