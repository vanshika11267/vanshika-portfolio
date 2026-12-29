import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { navLinks, profile } from '../data/portfolioData'

export function Navbar({ isDark, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18)

      const scrollPosition = window.scrollY + 140
      let current = 'home'
      for (const link of navLinks) {
        const element = document.getElementById(link.id)
        if (element && element.offsetTop <= scrollPosition) {
          current = link.id
        }
      }
      setActiveSection(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav
      className={`fixed top-0 z-50 w-full border-b backdrop-blur-xl transition-all duration-300 ${
        scrolled
          ? 'border-blue-100 bg-white/90 shadow-sm dark:border-slate-800/80 dark:bg-slate-950/90 dark:shadow-slate-950/50'
          : 'border-blue-100/70 bg-white/80 dark:border-slate-800/50 dark:bg-slate-950/75'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a
          href="#home"
          onClick={closeMenu}
          className="text-2xl font-extrabold tracking-tight text-primary transition hover:scale-105 dark:text-blue-400"
        >
          {profile.brand}
          <span className="text-slate-800 dark:text-white">.</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-6 font-medium md:flex lg:gap-7">
          {navLinks.map(({ label, href, id }) => {
            const isActive = activeSection === id
            return (
              <a
                key={id}
                href={href}
                className={`relative py-2 text-sm transition-colors duration-200 ${
                  isActive
                    ? 'font-semibold text-primary dark:text-blue-400'
                    : 'text-slate-700 hover:text-primary dark:text-slate-300 dark:hover:text-blue-400'
                }`}
              >
                {label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-primary dark:bg-blue-400"
                  />
                )}
              </a>
            )
          })}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-100 bg-blue-50/70 text-primary transition duration-200 hover:border-blue-200 hover:bg-blue-100 dark:border-slate-700 dark:bg-slate-900 dark:text-blue-400 dark:hover:border-blue-500/50 dark:hover:bg-slate-800"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isDark ? 'sun' : 'moon'}
                initial={{ rotate: -60, opacity: 0, scale: 0.7 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 60, opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.2 }}
                className="flex items-center justify-center"
              >
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
              </motion.span>
            </AnimatePresence>
          </button>

          <a
            href="#contact"
            className="hidden rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-200 transition duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-blue-300 dark:bg-blue-600 dark:shadow-blue-950/60 dark:hover:bg-blue-500 sm:inline-flex"
          >
            Hire Me
          </a>

          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-100 text-primary transition hover:bg-blue-50 dark:border-slate-700 dark:text-blue-400 dark:hover:bg-slate-800 md:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Subtle Scroll Progress Line */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] origin-left bg-gradient-to-r from-primary via-accent to-blue-400"
      />

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-blue-100 bg-white/95 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/95 md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {navLinks.map(({ label, href, id }) => {
                const isActive = activeSection === id
                return (
                  <a
                    key={id}
                    href={href}
                    onClick={closeMenu}
                    className={`rounded-xl px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? 'bg-blue-50 font-semibold text-primary dark:bg-blue-950/60 dark:text-blue-400'
                        : 'text-slate-700 hover:bg-blue-50 hover:text-primary dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-blue-400'
                    }`}
                  >
                    {label}
                  </a>
                )
              })}

              <a
                href="#contact"
                onClick={closeMenu}
                className="mt-3 rounded-full bg-primary px-5 py-3 text-center text-sm font-semibold text-white shadow-md shadow-blue-200 transition hover:bg-blue-700 dark:bg-blue-600 dark:shadow-blue-950/60 dark:hover:bg-blue-500"
              >
                Hire Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
