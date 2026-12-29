import { useEffect, useState } from 'react'
import { Analytics } from '@vercel/analytics/react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import {
  AlertCircle,
  ArrowRight,
  Award,
  Calculator,
  Check,
  Code2,
  Copy,
  Database,
  Download,
  ExternalLink,
  FileSearch,
  GraduationCap,
  Layout,
  Mail,
  Server,
  Wrench,
  X,
} from 'lucide-react'
import { Navbar } from './components/Navbar'
import { BackToTop } from './components/BackToTop'
import { ContactForm } from './components/ContactForm'
import { PortfolioAssistant } from './components/PortfolioAssistant'
import { Reveal, SectionHeading } from './components/Reveal'
import { fadeUp, staggerContainer } from './utils/animations'
import {
  trackProjectLinkClick,
  trackResumeDownload,
  trackSectionView,
} from './utils/analytics'
import {
  certifications,
  navLinks,
  profile,
  projects,
  roles,
  skillCategories,
} from './data/portfolioData'

const skillIcons = {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
}

const projectIcons = {
  GraduationCap,
  Calculator,
  FileSearch,
}

function GitHubIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  )
}

function LinkedInIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  )
}

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('theme')
    if (saved === 'dark') return true
    if (saved === 'light') return false
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  } catch {
    return false
  }
}

function App() {
  const [isDark, setIsDark] = useState(getInitialTheme)
  const [activeRole, setActiveRole] = useState(0)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [resumeNotice, setResumeNotice] = useState('')
  const [assistantOpen, setAssistantOpen] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    if (isDark) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light')
    } catch {
      // Ignore storage errors (e.g., restricted browsing mode)
    }
  }, [isDark])

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveRole((current) => (current + 1) % roles.length)
    }, 2600)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (!resumeNotice) return undefined
    const timer = setTimeout(() => setResumeNotice(''), 6000)
    return () => clearTimeout(timer)
  }, [resumeNotice])

  // Track popular portfolio sections once per visit (privacy-friendly, no PII)
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id) {
            trackSectionView(entry.target.id)
          }
        })
      },
      { threshold: 0.35 }
    )

    navLinks.forEach(({ id }) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  const handleToggleTheme = () => setIsDark((dark) => !dark)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      setCopiedEmail(false)
    }
  }

  const handleResumeDownload = async (event, location = 'unknown') => {
    event.preventDefault()
    setResumeNotice('')

    try {
      const response = await fetch(profile.resumePath, { method: 'HEAD' })
      const contentType = response.headers.get('content-type') || ''

      if (!response.ok || !contentType.toLowerCase().includes('application/pdf')) {
        setResumeNotice(
          'Resume PDF is not uploaded yet. Please place your PDF file at public/resume.pdf to enable download.'
        )
        return
      }

      const link = document.createElement('a')
      link.href = profile.resumePath
      link.download = profile.resumeFileName
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      trackResumeDownload(location)
    } catch {
      setResumeNotice(
        'Could not access /resume.pdf right now. Please ensure the file exists at public/resume.pdf.'
      )
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-light text-dark transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
        {/* NAVBAR */}
        <Navbar isDark={isDark} onToggleTheme={handleToggleTheme} />

        {/* RESUME NOTICE TOAST */}
        <AnimatePresence>
          {resumeNotice && (
            <motion.div
              role="alert"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              className="fixed bottom-6 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-start gap-3 rounded-2xl border border-amber-200 bg-white p-4 text-sm text-slate-800 shadow-2xl shadow-slate-900/15 dark:border-amber-700/60 dark:bg-slate-900 dark:text-slate-100 dark:shadow-slate-950/70"
            >
              <AlertCircle
                size={18}
                className="mt-0.5 shrink-0 text-amber-500"
              />
              <p className="flex-1 leading-relaxed">{resumeNotice}</p>
              <button
                type="button"
                aria-label="Dismiss notification"
                onClick={() => setResumeNotice('')}
                className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              >
                <X size={16} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <main>
          {/* HERO */}
          <section
            id="home"
            className="hero-grid relative flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-28"
          >
            {/* Floating ambient blobs */}
            <motion.div
              animate={{ y: [0, -25, 0], x: [0, 12, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -right-28 top-20 h-80 w-80 rounded-full bg-blue-200/45 blur-3xl dark:bg-blue-600/20"
            />
            <motion.div
              animate={{ y: [0, 25, 0], x: [0, -15, 0] }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -bottom-20 left-0 h-72 w-72 rounded-full bg-sky-200/45 blur-3xl dark:bg-sky-500/15"
            />

            <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 md:grid-cols-2 md:gap-16">
              <motion.div
                initial={{ opacity: 0, y: 38 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/90 px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary shadow-sm dark:border-blue-500/30 dark:bg-blue-950/60 dark:text-blue-400">
                  <span className="h-2 w-2 rounded-full bg-primary dark:bg-blue-400" />
                  Welcome to my portfolio
                </p>

                <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 dark:text-white sm:text-5xl md:text-6xl lg:text-7xl">
                  Hi, I&apos;m
                  <span className="block bg-gradient-to-r from-primary via-blue-500 to-accent bg-clip-text text-transparent dark:from-blue-400 dark:via-sky-400 dark:to-cyan-300">
                    {profile.name}
                  </span>
                </h1>

                <div className="mt-6 flex min-h-9 items-center text-xl font-bold text-slate-700 dark:text-slate-300 sm:text-2xl">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={activeRole}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.28 }}
                      className="inline-block"
                    >
                      {roles[activeRole]}
                    </motion.span>
                  </AnimatePresence>
                  <span className="ml-1 animate-pulse text-primary dark:text-blue-400">
                    |
                  </span>
                </div>

                <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 dark:text-slate-400 sm:text-lg">
                  I&apos;m a third-year Computer Science Engineering student
                  passionate about web development, programming, and building
                  meaningful digital experiences.
                </p>

                <div className="mt-9 flex flex-wrap gap-3.5">
                  <motion.a
                    href="#projects"
                    whileHover={{ y: -3, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700 dark:bg-blue-600 dark:shadow-blue-950/70 dark:hover:bg-blue-500 sm:text-base"
                  >
                    Explore My Work
                    <ArrowRight size={17} />
                  </motion.a>

                  <motion.a
                    href={profile.resumePath}
                    download={profile.resumeFileName}
                    onClick={(event) => handleResumeDownload(event, 'hero')}
                    whileHover={{ y: -3, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center gap-2 rounded-full border-2 border-primary bg-white px-7 py-3.5 text-sm font-semibold text-primary shadow-sm transition hover:bg-primary hover:text-white dark:border-blue-500 dark:bg-slate-900/70 dark:text-blue-400 dark:hover:bg-blue-600 dark:hover:text-white sm:text-base"
                  >
                    <Download size={17} />
                    Download Resume
                  </motion.a>

                  <motion.a
                    href="#contact"
                    whileHover={{ y: -3, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:border-blue-500 dark:hover:text-blue-400 sm:text-base"
                  >
                    Contact Me
                  </motion.a>
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-6 text-sm font-semibold text-slate-600 dark:text-slate-400">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 transition duration-200 hover:-translate-y-0.5 hover:text-primary dark:hover:text-blue-400"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    GitHub
                    <ExternalLink size={13} className="opacity-70" />
                  </a>

                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 transition duration-200 hover:-translate-y-0.5 hover:text-primary dark:hover:text-blue-400"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    LinkedIn
                    <ExternalLink size={13} className="opacity-70" />
                  </a>

                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 transition duration-200 hover:-translate-y-0.5 hover:text-primary dark:hover:text-blue-400"
                  >
                    <Mail size={16} />
                    Email
                  </a>
                </div>
              </motion.div>

              {/* Animated hero monogram emblem */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, delay: 0.15 }}
                className="flex justify-center"
              >
                <motion.div
                  animate={{ y: [0, -12, 0] }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="relative flex h-72 w-72 items-center justify-center rounded-full bg-gradient-to-br from-blue-100 via-blue-200 to-blue-400 shadow-2xl shadow-blue-200/80 dark:from-blue-950 dark:via-blue-900 dark:to-sky-700 dark:shadow-blue-950/80 sm:h-80 sm:w-80 md:h-96 md:w-96"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 38,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                    className="absolute inset-4 rounded-full border-2 border-dashed border-primary/40 dark:border-blue-300/30"
                  />

                  <div className="flex h-[74%] w-[74%] flex-col items-center justify-center rounded-full bg-white/85 shadow-inner backdrop-blur-sm dark:bg-slate-950/75">
                    <span className="text-7xl font-black tracking-tighter text-primary dark:text-blue-400 sm:text-8xl">
                      {profile.initials}
                    </span>
                    <p className="mt-2 text-xs font-bold tracking-[0.32em] text-slate-600 dark:text-slate-300">
                      DEVELOPER
                    </p>
                  </div>

                  <motion.div
                    animate={{ y: [0, -9, 0] }}
                    transition={{ duration: 3.2, repeat: Infinity }}
                    className="absolute -right-2 top-10 rounded-2xl border border-blue-100 bg-white px-4 py-2.5 shadow-xl shadow-blue-100/80 dark:border-slate-700 dark:bg-slate-900 dark:shadow-slate-950/70 sm:-right-4 sm:px-5 sm:py-3"
                  >
                    <p className="text-sm font-bold text-primary dark:text-blue-400">
                      React.js
                    </p>
                  </motion.div>

                  <motion.div
                    animate={{ y: [0, 9, 0] }}
                    transition={{ duration: 3.6, repeat: Infinity }}
                    className="absolute -bottom-2 -left-3 rounded-2xl border border-blue-100 bg-white px-4 py-2.5 shadow-xl shadow-blue-100/80 dark:border-slate-700 dark:bg-slate-900 dark:shadow-slate-950/70 sm:-left-5 sm:px-5 sm:py-3"
                  >
                    <p className="text-sm font-bold text-primary dark:text-blue-400">
                      Java
                    </p>
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>
          </section>

          {/* ABOUT */}
          <section
            id="about"
            className="bg-white px-6 py-24 transition-colors duration-300 dark:bg-slate-900/50"
          >
            <div className="mx-auto max-w-7xl">
              <SectionHeading
                eyebrow="Get to know me"
                title="About"
                highlight="Me"
              />

              <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
                <Reveal>
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 to-sky-50/60 p-8 transition-shadow duration-300 hover:shadow-xl hover:shadow-blue-100/80 dark:border-slate-800 dark:from-slate-900 dark:to-blue-950/40 dark:hover:shadow-blue-950/50 sm:p-10"
                  >
                    <h3 className="mb-6 text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
                      I&apos;m a{' '}
                      <span className="text-primary dark:text-blue-400">
                        Developer
                      </span>
                    </h3>

                    <p className="mb-5 leading-8 text-slate-600 dark:text-slate-300">
                      I am {profile.name}, a third-year B.Tech Computer Science
                      Engineering student at {profile.college}.
                    </p>

                    <p className="mb-5 leading-8 text-slate-600 dark:text-slate-300">
                      I enjoy learning new technologies, developing web
                      applications, and solving programming problems. I am
                      continuously improving my technical skills through
                      practical projects and learning.
                    </p>

                    <p className="leading-8 text-slate-600 dark:text-slate-300">
                      My goal is to grow as a software developer and contribute
                      to building useful and impactful technology.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <motion.a
                        href={profile.resumePath}
                        download={profile.resumeFileName}
                        onClick={(event) => handleResumeDownload(event, 'about')}
                        whileHover={{ y: -2, scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-200 transition hover:bg-blue-700 dark:bg-blue-600 dark:shadow-blue-950/60 dark:hover:bg-blue-500"
                      >
                        <Download size={16} />
                        Download Resume
                      </motion.a>

                      <a
                        href="#contact"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition hover:underline dark:text-blue-400"
                      >
                        Let&apos;s connect
                        <ArrowRight size={15} />
                      </a>
                    </div>
                  </motion.div>
                </Reveal>

                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  className="grid grid-cols-2 gap-5"
                >
                  <motion.div
                    variants={fadeUp}
                    whileHover={{ y: -6, scale: 1.02 }}
                    className="rounded-2xl border border-blue-100 bg-white p-7 shadow-lg shadow-blue-100/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/60"
                  >
                    <h3 className="text-4xl font-extrabold text-primary dark:text-blue-400">
                      {profile.cgpa}
                    </h3>
                    <p className="mt-3 text-sm font-semibold text-slate-600 dark:text-slate-300">
                      CGPA
                    </p>
                  </motion.div>

                  <motion.div
                    variants={fadeUp}
                    whileHover={{ y: -6, scale: 1.02 }}
                    className="rounded-2xl border border-blue-100 bg-white p-7 shadow-lg shadow-blue-100/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/60"
                  >
                    <h3 className="text-4xl font-extrabold text-primary dark:text-blue-400">
                      {profile.certificationCount}
                    </h3>
                    <p className="mt-3 text-sm font-semibold text-slate-600 dark:text-slate-300">
                      Oracle Certifications
                    </p>
                  </motion.div>

                  <motion.div
                    variants={fadeUp}
                    whileHover={{ y: -4 }}
                    className="col-span-2 rounded-2xl border border-blue-100 bg-white p-7 shadow-lg shadow-blue-100/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/60"
                  >
                    <div className="mb-3 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-primary dark:bg-blue-950/70 dark:text-blue-400">
                        <GraduationCap size={20} />
                      </div>
                      <h3 className="text-lg font-bold text-primary dark:text-blue-400">
                        Education
                      </h3>
                    </div>
                    <p className="font-semibold text-slate-800 dark:text-slate-100">
                      {profile.degree}
                    </p>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                      {profile.college}
                    </p>
                    <span className="mt-3 inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-primary dark:bg-blue-950/70 dark:text-blue-400">
                      {profile.year}
                    </span>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* SKILLS */}
          <section
            id="skills"
            className="bg-slate-50 px-6 py-24 transition-colors duration-300 dark:bg-slate-950"
          >
            <div className="mx-auto max-w-7xl">
              <SectionHeading
                eyebrow="My technical toolkit"
                title="My"
                highlight="Skills"
                description="Core languages, frameworks, databases, and tools I work with and continue strengthening through hands-on projects."
              />

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                {skillCategories.map((category) => {
                  const Icon = skillIcons[category.icon] || Code2
                  return (
                    <motion.div
                      key={category.title}
                      variants={fadeUp}
                      whileHover={{ y: -7 }}
                      transition={{
                        type: 'spring',
                        stiffness: 260,
                        damping: 20,
                      }}
                      className="group flex flex-col rounded-3xl border border-blue-100 bg-white p-7 shadow-lg shadow-blue-100/40 transition-shadow duration-300 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-200/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/60 dark:hover:border-blue-500/40"
                    >
                      <div className="mb-5 flex items-center gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-primary transition duration-300 group-hover:bg-primary group-hover:text-white dark:bg-blue-950/70 dark:text-blue-400 dark:group-hover:bg-blue-600 dark:group-hover:text-white">
                          <Icon size={22} />
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                          {category.title}
                        </h3>
                      </div>

                      <p className="mb-6 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                        {category.description}
                      </p>

                      <div className="mt-auto flex flex-wrap gap-2.5">
                        {category.items.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-xl border border-blue-100 bg-blue-50/70 px-3.5 py-2 text-sm font-semibold text-primary transition duration-200 hover:border-primary hover:bg-primary hover:text-white dark:border-blue-900/60 dark:bg-blue-950/50 dark:text-blue-300 dark:hover:border-blue-500 dark:hover:bg-blue-600 dark:hover:text-white"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )
                })}
              </motion.div>
            </div>
          </section>

          {/* PROJECTS */}
          <section
            id="projects"
            className="bg-white px-6 py-24 transition-colors duration-300 dark:bg-slate-900/50"
          >
            <div className="mx-auto max-w-7xl">
              <SectionHeading
                eyebrow="What I have built"
                title="My"
                highlight="Projects"
                description="A selection of academic and personal projects where I apply my technical knowledge to build practical applications."
              />

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.12 }}
                className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
              >
                {projects.map((project) => {
                  const Icon = projectIcons[project.icon] || Code2
                  return (
                    <motion.article
                      key={project.title}
                      variants={fadeUp}
                      whileHover={{ y: -8 }}
                      transition={{
                        type: 'spring',
                        stiffness: 230,
                        damping: 20,
                      }}
                      className="group flex flex-col overflow-hidden rounded-3xl border border-blue-100 bg-slate-50 shadow-lg shadow-blue-100/40 transition-shadow duration-300 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-200/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/60 dark:hover:border-blue-500/40"
                    >
                      <div
                        className={`relative flex h-44 items-center justify-between overflow-hidden bg-gradient-to-br px-7 ${project.gradient}`}
                      >
                        <div className="relative z-10 flex flex-col gap-3">
                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/85 text-primary shadow-sm backdrop-blur-sm transition duration-300 group-hover:scale-110 group-hover:rotate-3 dark:bg-slate-950/80 dark:text-blue-400">
                            <Icon size={24} />
                          </div>
                          {project.status && (
                            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-amber-300/80 bg-amber-50/95 px-3 py-1 text-xs font-bold text-amber-700 shadow-sm dark:border-amber-500/40 dark:bg-amber-950/80 dark:text-amber-300">
                              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500" />
                              {project.status}
                            </span>
                          )}
                        </div>

                        <span className="relative z-10 select-none text-6xl font-black text-primary/35 transition duration-300 group-hover:scale-110 group-hover:text-primary/55 dark:text-blue-300/25 dark:group-hover:text-blue-300/45">
                          {project.number}
                        </span>

                        <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full border-2 border-white/50 dark:border-blue-400/15" />
                        <div className="pointer-events-none absolute -bottom-16 -left-10 h-40 w-40 rounded-full border-2 border-white/40 dark:border-blue-400/10" />
                      </div>

                      <div className="flex flex-1 flex-col p-7">
                        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-primary dark:text-blue-400">
                          {project.subtitle}
                        </p>

                        <h3 className="text-xl font-extrabold leading-snug text-slate-900 transition-colors group-hover:text-primary dark:text-white dark:group-hover:text-blue-400">
                          {project.title}
                        </h3>

                        <p className="mt-3.5 text-sm leading-7 text-slate-600 dark:text-slate-400">
                          {project.description}
                        </p>

                        <div className="mt-6 flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full bg-blue-100/90 px-3 py-1 text-xs font-semibold text-primary transition duration-200 hover:bg-primary hover:text-white dark:bg-blue-950/70 dark:text-blue-300 dark:hover:bg-blue-600 dark:hover:text-white"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
                          {project.github ? (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noreferrer"
                              onClick={() =>
                                trackProjectLinkClick(project.title, 'github')
                              }
                              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
                            >
                              <GitHubIcon className="h-4 w-4" />
                              GitHub
                              <ExternalLink size={13} />
                            </a>
                          ) : (
                            <span
                              title="Repository link will be added once published"
                              className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-slate-200 bg-slate-100 px-5 py-2.5 text-sm font-semibold text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400"
                            >
                              <GitHubIcon className="h-4 w-4 opacity-70" />
                              Repo Coming Soon
                            </span>
                          )}

                          {project.liveDemo && (
                            <a
                              href={project.liveDemo}
                              target="_blank"
                              rel="noreferrer"
                              onClick={() =>
                                trackProjectLinkClick(project.title, 'live_demo')
                              }
                              className="inline-flex items-center gap-2 rounded-full border border-primary px-5 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white dark:border-blue-500 dark:text-blue-400 dark:hover:bg-blue-600 dark:hover:text-white"
                            >
                              Live Demo
                              <ExternalLink size={13} />
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.article>
                  )
                })}
              </motion.div>
            </div>
          </section>

          {/* CERTIFICATIONS */}
          <section
            id="certifications"
            className="bg-slate-50 px-6 py-24 transition-colors duration-300 dark:bg-slate-950"
          >
            <div className="mx-auto max-w-7xl">
              <SectionHeading
                eyebrow="My achievements"
                title="My"
                highlight="Certifications"
                description="Professional certifications that reflect my continuous learning and interest in emerging technologies."
              />

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="grid gap-8 md:grid-cols-3"
              >
                {certifications.map((certificate) => (
                  <motion.div
                    key={certificate.number}
                    variants={fadeUp}
                    whileHover={{ y: -8, scale: 1.015 }}
                    className="group rounded-3xl border border-blue-100 bg-white p-8 shadow-lg shadow-blue-100/40 transition-shadow duration-300 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-200/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/60 dark:hover:border-blue-500/40"
                  >
                    <div className="mb-7 flex items-center justify-between">
                      <motion.div
                        whileHover={{ rotate: 8, scale: 1.08 }}
                        className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-xl font-extrabold text-primary transition-colors group-hover:bg-primary group-hover:text-white dark:bg-blue-950/70 dark:text-blue-400 dark:group-hover:bg-blue-600 dark:group-hover:text-white"
                      >
                        {certificate.number}
                      </motion.div>
                      <Award
                        size={26}
                        className="text-blue-200 transition-colors group-hover:text-primary dark:text-slate-700 dark:group-hover:text-blue-400"
                      />
                    </div>

                    <p className="mb-2.5 text-xs font-bold uppercase tracking-[0.2em] text-primary dark:text-blue-400">
                      {certificate.provider}
                    </p>

                    <h3 className="text-2xl font-extrabold leading-snug text-slate-900 dark:text-white">
                      {certificate.title}
                    </h3>

                    <div className="mt-7 h-1 w-16 rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-500 group-hover:w-28" />

                    <p className="mt-5 text-sm font-medium text-slate-500 dark:text-slate-400">
                      Professional Certification
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>

          {/* CONTACT */}
          <section
            id="contact"
            className="bg-white px-6 py-24 transition-colors duration-300 dark:bg-slate-900/50"
          >
            <div className="mx-auto max-w-7xl">
              <SectionHeading
                eyebrow="Let's connect"
                title="Get In"
                highlight="Touch"
                description="Have an internship opportunity or want to discuss a project? I'd love to hear from you."
              />

              <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
                {/* Contact Details */}
                <Reveal>
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="flex h-full flex-col justify-between rounded-3xl border border-blue-100 bg-slate-50 p-8 transition-shadow duration-300 hover:shadow-xl hover:shadow-blue-100/70 dark:border-slate-800 dark:bg-slate-900 dark:hover:shadow-slate-950/60 sm:p-10"
                  >
                    <div>
                      <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white">
                        Let&apos;s talk!
                      </h3>

                      <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">
                        I am open to discussing software development
                        internships, entry-level opportunities, collaborations,
                        and exciting technical projects.
                      </p>

                      <div className="mt-10 space-y-6">
                        <div className="flex items-center gap-4">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-primary dark:bg-blue-950/70 dark:text-blue-400">
                            <Mail size={20} />
                          </div>

                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                              Email Me
                            </p>
                            <div className="mt-0.5 flex items-center gap-2">
                              <a
                                href={`mailto:${profile.email}`}
                                className="truncate font-bold text-primary hover:underline dark:text-blue-400"
                              >
                                {profile.email}
                              </a>
                              <button
                                type="button"
                                onClick={handleCopyEmail}
                                aria-label="Copy email address"
                                title={
                                  copiedEmail ? 'Copied!' : 'Copy email address'
                                }
                                className="shrink-0 rounded-lg p-1.5 text-slate-400 transition hover:bg-blue-100 hover:text-primary dark:hover:bg-slate-800 dark:hover:text-blue-400"
                              >
                                {copiedEmail ? (
                                  <Check
                                    size={15}
                                    className="text-emerald-500"
                                  />
                                ) : (
                                  <Copy size={15} />
                                )}
                              </button>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-4">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-primary dark:bg-blue-950/70 dark:text-blue-400">
                            <GitHubIcon className="h-5 w-5" />
                          </div>

                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                              GitHub
                            </p>
                            <a
                              href={profile.github}
                              target="_blank"
                              rel="noreferrer"
                              className="mt-0.5 inline-flex items-center gap-1.5 font-bold text-primary hover:underline dark:text-blue-400"
                            >
                              github.com/vanshika11267
                              <ExternalLink size={13} />
                            </a>
                          </div>
                        </div>

                        <div className="flex items-center gap-4">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-primary dark:bg-blue-950/70 dark:text-blue-400">
                            <LinkedInIcon className="h-5 w-5" />
                          </div>

                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                              LinkedIn
                            </p>
                            <a
                              href={profile.linkedin}
                              target="_blank"
                              rel="noreferrer"
                              className="mt-0.5 inline-flex items-center gap-1.5 font-bold text-primary hover:underline dark:text-blue-400"
                            >
                              Connect on LinkedIn
                              <ExternalLink size={13} />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-10 rounded-2xl border border-blue-100 bg-white/80 p-5 dark:border-slate-800 dark:bg-slate-950/50">
                      <p className="text-xs font-bold uppercase tracking-wider text-primary dark:text-blue-400">
                        Currently Studying
                      </p>
                      <p className="mt-1.5 text-sm font-semibold text-slate-800 dark:text-slate-200">
                        {profile.degree}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {profile.college} · {profile.year}
                      </p>
                    </div>
                  </motion.div>
                </Reveal>

                {/* Contact Form */}
                <Reveal delay={0.08}>
                  <ContactForm />
                </Reveal>
              </div>
            </div>
          </section>
        </main>

        {/* FOOTER */}
        <footer className="border-t border-slate-800 bg-slate-950 px-6 py-12 text-white">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col items-center justify-between gap-6 border-b border-slate-800 pb-8 md:flex-row">
              <a
                href="#home"
                className="text-3xl font-extrabold tracking-tight text-blue-400 transition hover:scale-105"
              >
                {profile.brand}
                <span className="text-white">.</span>
              </a>

              <div className="flex flex-wrap justify-center gap-6 text-sm font-medium text-slate-300">
                {navLinks.map(({ label, href, id }) => (
                  <a
                    key={id}
                    href={href}
                    className="transition duration-200 hover:-translate-y-0.5 hover:text-blue-400"
                  >
                    {label}
                  </a>
                ))}
              </div>

              <div className="flex items-center gap-5 text-sm font-semibold text-slate-300">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:text-blue-400"
                >
                  <GitHubIcon className="h-4 w-4" />
                  GitHub
                </a>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:text-blue-400"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  LinkedIn
                </a>
              </div>
            </div>

            <div className="pt-8 text-center text-sm text-slate-400">
              <p>
                © {new Date().getFullYear()} {profile.name}. All rights
                reserved.
              </p>
              <p className="mt-2 text-xs text-slate-500">
                Designed &amp; Built with React, Tailwind CSS, and Framer
                Motion.
              </p>
            </div>
          </div>
        </footer>

        {/* FLOATING BACK TO TOP */}
        <BackToTop hidden={assistantOpen} />

        {/* FLOATING AI PORTFOLIO ASSISTANT */}
        <PortfolioAssistant onOpenChange={setAssistantOpen} />

        {/* VERCEL WEB ANALYTICS (privacy-friendly, respects Do Not Track) */}
        <Analytics
          beforeSend={(event) => {
            const dnt =
              navigator.doNotTrack ||
              window.doNotTrack ||
              navigator.msDoNotTrack
            return dnt === '1' || dnt === 'yes' ? null : event
          }}
        />
      </div>
    </MotionConfig>
  )
}

export default App
