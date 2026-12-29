import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Bot,
  ExternalLink,
  RotateCcw,
  Send,
  Sparkles,
  User,
  X,
} from 'lucide-react'
import {
  certifications,
  profile,
  projects,
  roles,
  skillCategories,
} from '../data/portfolioData'

const QUICK_SUGGESTIONS = [
  'Tell me about Vanshika',
  'What are her technical skills?',
  'Show her projects',
  'Tell me about her education',
  'Show her certifications',
  'How can I contact her?',
]

const INITIAL_MESSAGE = {
  id: 'welcome',
  sender: 'assistant',
  text: `Hi! I'm Vanshika AI, a local portfolio assistant powered by ${profile.name}'s portfolio data. Ask me anything about her skills, projects, education, certifications, or how to get in touch!`,
  bullets: [],
  links: [],
}

function findProject(keyword) {
  return projects.find((p) => p.title.toLowerCase().includes(keyword))
}

function getAllSkillsFlat() {
  return skillCategories.flatMap((cat) =>
    cat.items.map((item) => ({ name: item, category: cat.title }))
  )
}

function createAssistantReply(rawInput) {
  const input = rawInput.trim().toLowerCase()
  const normalized = input.replace(/[^\w\s.+/-]/g, ' ').replace(/\s+/g, ' ').trim()

  const hasAny = (terms) => terms.some((term) => normalized.includes(term))

  // Check if query asks specifically about an unknown/unlisted detail
  if (
    hasAny([
      'phone',
      'mobile number',
      'whatsapp',
      'address',
      'home address',
      'salary',
      'expected ctc',
      'age',
      'birthday',
      'dob',
      'father',
      'mother',
      'marriage',
      'previous job',
      'work experience',
      'years of experience',
      'past company',
      'internship experience',
    ])
  ) {
    return {
      text: `I don't have that information in ${profile.name}'s portfolio, and I don't invent personal or experience details. You can reach out to her directly via email or LinkedIn if you'd like to ask!`,
      bullets: [
        `Email: ${profile.email}`,
        'Section: Contact form available on this page',
      ],
      links: [
        { label: 'Go to Contact Section', href: '#contact' },
        { label: 'LinkedIn', href: profile.linkedin, external: true },
      ],
    }
  }

  // Greetings
  if (
    /^(hi|hello|hey|hii+|yo|greetings|namaste|good morning|good afternoon|good evening)\b/.test(
      normalized
    ) &&
    normalized.split(' ').length <= 4
  ) {
    return {
      text: `Hello! I'm Vanshika AI. I can help you explore ${profile.name}'s background, technical skills, projects, education, Oracle certifications, and contact options. Choose a quick topic below or type your question!`,
      bullets: [],
      links: [],
    }
  }

  // Thanks / Bye
  if (hasAny(['thank you', 'thanks', 'thx', 'appreciate'])) {
    return {
      text: `You're welcome! Let me know if you'd like to explore any other part of ${profile.name}'s portfolio.`,
      bullets: [],
      links: [{ label: 'Explore Projects', href: '#projects' }],
    }
  }

  if (/^(bye|goodbye|see you|exit|close)\b/.test(normalized)) {
    return {
      text: `Thanks for visiting ${profile.name}'s portfolio! Feel free to reopen this chat anytime or use the Contact section to connect.`,
      bullets: [],
      links: [{ label: 'Contact Section', href: '#contact' }],
    }
  }

  // Specific Project: StudentHub
  if (
    hasAny([
      'studenthub',
      'student hub',
      'student management',
      'attendance',
      'timetable',
    ])
  ) {
    const project = findProject('studenthub')
    return {
      text: `${project.title} (${project.subtitle}): ${project.description}`,
      bullets: [
        `Tech stack: ${project.technologies.join(', ')}`,
        `GitHub link: ${project.github} (links to Vanshika's GitHub profile)`,
        'Live demo: Not listed on the portfolio',
      ],
      links: [
        { label: 'GitHub', href: project.github, external: true },
        { label: 'View Projects Section', href: '#projects' },
      ],
    }
  }

  // Specific Project: Calculator
  if (hasAny(['calculator', 'math.js', 'mathjs'])) {
    const project = findProject('calculator')
    return {
      text: `${project.title} (${project.subtitle}): ${project.description}`,
      bullets: [
        `Tech stack: ${project.technologies.join(', ')}`,
        `GitHub repository: ${project.github}`,
        'Live demo: Not listed on the portfolio',
      ],
      links: [
        { label: 'Calculator Repo', href: project.github, external: true },
        { label: 'View Projects Section', href: '#projects' },
      ],
    }
  }

  // Specific Project: AI-Powered Document Intelligence & Research Assistant
  if (
    hasAny([
      'document intelligence',
      'research assistant',
      'ai project',
      'document assistant',
      'in progress',
      'doc intelligence',
      'summarize document',
    ])
  ) {
    const project = findProject('document intelligence')
    return {
      text: `${project.title} (${project.status}): ${project.description}`,
      bullets: [
        `Status: ${project.status}`,
        `Planned / listed stack: ${project.technologies.join(', ')}`,
        'GitHub repository: Coming soon (not published yet)',
        'Live demo: Not available yet',
      ],
      links: [{ label: 'View Projects Section', href: '#projects' }],
    }
  }

  // All Projects
  if (
    hasAny([
      'project',
      'projects',
      'what has she built',
      'built',
      'apps',
      'applications',
      'show her work',
      'her work',
      'portfolio work',
    ])
  ) {
    return {
      text: `${profile.name} highlights ${projects.length} projects in her portfolio:`,
      bullets: projects.map((p) => {
        const statusTag = p.status ? ` [${p.status}]` : ''
        return `${p.title}${statusTag} — ${p.subtitle} (${p.technologies.join(', ')})`
      }),
      links: [
        { label: 'Jump to Projects', href: '#projects' },
        { label: 'Calculator Repo', href: projects[1].github, external: true },
        { label: 'GitHub Profile', href: profile.github, external: true },
      ],
    }
  }

  // Certifications
  if (
    hasAny([
      'certif',
      'oracle',
      'credential',
      'badge',
      'achievement',
      'ai foundation',
      'data science professional',
      'generative ai professional',
    ])
  ) {
    return {
      text: `${profile.name} holds ${certifications.length} professional certifications from Oracle:`,
      bullets: certifications.map((c) => `${c.provider} — ${c.title}`),
      links: [{ label: 'View Certifications', href: '#certifications' }],
    }
  }

  // Education / College / CGPA
  if (
    hasAny([
      'education',
      'college',
      'university',
      'institute',
      'technocrats',
      'degree',
      'b.tech',
      'btech',
      'cse',
      'computer science',
      'bhopal',
      'cgpa',
      'gpa',
      'grade',
      'marks',
      'year',
      'study',
      'studying',
      'student',
    ])
  ) {
    return {
      text: `${profile.name} is currently pursuing her undergraduate degree in Computer Science Engineering.`,
      bullets: [
        `Degree: ${profile.degree}`,
        `College: ${profile.college}`,
        `Current Year: ${profile.year}`,
        `CGPA: ${profile.cgpa}`,
      ],
      links: [{ label: 'View About Section', href: '#about' }],
    }
  }

  // Resume / CV
  if (hasAny(['resume', 'cv', 'download'])) {
    return {
      text: `You can download ${profile.name}'s resume using the "Download Resume" button in the Hero or About section (file path: ${profile.resumePath}). Note: if the PDF has not been uploaded yet, the site will show a helpful notice instead of downloading a broken file.`,
      bullets: [],
      links: [
        { label: 'Go to Hero Section', href: '#home' },
        { label: 'Go to About Section', href: '#about' },
      ],
    }
  }

  // Contact / Email / Socials / Hiring
  if (
    hasAny([
      'contact',
      'email',
      'mail',
      'reach',
      'hire',
      'connect',
      'message',
      'linkedin',
      'github',
      'social',
      'internship',
      'opportunity',
      'collaborat',
    ])
  ) {
    return {
      text: `You can reach ${profile.name} directly through the contact form on this page or any of her profiles below. She is open to software development internships, collaborations, and technical projects.`,
      bullets: [
        `Email: ${profile.email}`,
        'GitHub: github.com/vanshika11267',
        'LinkedIn: Available via the link below',
      ],
      links: [
        { label: 'Open Contact Form', href: '#contact' },
        { label: 'Send Email', href: `mailto:${profile.email}` },
        { label: 'GitHub', href: profile.github, external: true },
        { label: 'LinkedIn', href: profile.linkedin, external: true },
      ],
    }
  }

  // Specific skill lookup (only confirm listed skills!)
  const matchedSkillCategory = skillCategories.find((cat) =>
    normalized.includes(cat.title.toLowerCase()) ||
    (cat.title === 'Programming Languages' && hasAny(['language', 'languages', 'coding']))
  )
  const matchedSpecificSkills = getAllSkillsFlat().filter((skill) => {
    const token = skill.name.toLowerCase().replace('.js', '')
    return normalized.includes(skill.name.toLowerCase()) || (token.length > 2 && normalized.includes(token))
  })

  if (
    hasAny([
      'skill',
      'skills',
      'technical',
      'tech stack',
      'stack',
      'technologies',
      'tools',
      'framework',
      'know ',
    ]) ||
    matchedSkillCategory ||
    matchedSpecificSkills.length > 0
  ) {
    if (matchedSpecificSkills.length > 0 && !hasAny(['all skills', 'technical skills', 'skill', 'stack'])) {
      const unique = matchedSpecificSkills.filter(
        (s, idx, arr) => arr.findIndex((item) => item.name === s.name) === idx
      )
      return {
        text: `Yes — based on the portfolio, ${unique.map((s) => s.name).join(', ')} ${unique.length === 1 ? 'is' : 'are'} listed under ${profile.name}'s technical skills. Here is her full toolkit by category:`,
        bullets: skillCategories.map(
          (cat) => `${cat.title}: ${cat.items.join(', ')}`
        ),
        links: [{ label: 'View Skills Section', href: '#skills' }],
      }
    }

    if (matchedSkillCategory && !hasAny(['all skills', 'technical skills'])) {
      return {
        text: `Under ${matchedSkillCategory.title}, ${profile.name} lists:`,
        bullets: matchedSkillCategory.items.map((item) => item),
        links: [{ label: 'View Skills Section', href: '#skills' }],
      }
    }

    return {
      text: `Here are the technical skills listed in ${profile.name}'s portfolio (no invented proficiency percentages):`,
      bullets: skillCategories.map(
        (cat) => `${cat.title}: ${cat.items.join(', ')}`
      ),
      links: [{ label: 'View Skills Section', href: '#skills' }],
    }
  }

  // About Vanshika
  if (
    hasAny([
      'about',
      'who is',
      'who are you',
      'tell me about',
      'vanshika',
      'introduce',
      'bio',
      'summary',
      'profile',
      'background',
      'role',
      'roles',
    ])
  ) {
    return {
      text: `${profile.name} is a ${profile.year.toLowerCase()} B.Tech Computer Science Engineering student at ${profile.college} (CGPA: ${profile.cgpa}). She is passionate about web development, programming, and building meaningful digital experiences.`,
      bullets: [
        `Roles: ${roles.join(' · ')}`,
        `Certifications: ${certifications.length} Oracle certifications`,
        `Goal: Grow as a software developer and build useful, impactful technology`,
      ],
      links: [
        { label: 'About Section', href: '#about' },
        { label: 'Show Projects', href: '#projects' },
      ],
    }
  }

  // Graceful fallback for unknown questions
  return {
    text: `I'm not sure how to answer that because I only know details published in ${profile.name}'s portfolio. Try asking about her background, skills, StudentHub, Calculator, AI Document Intelligence project, education, Oracle certifications, or contact details.`,
    bullets: [],
    links: [
      { label: 'Contact Section', href: '#contact' },
      { label: 'GitHub', href: profile.github, external: true },
    ],
  }
}

export function PortfolioAssistant({ onOpenChange }) {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([INITIAL_MESSAGE])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)
  const launcherRef = useRef(null)
  const replyTimerRef = useRef(null)
  const messageCounterRef = useRef(1)

  const updateOpen = useCallback(
    (next) => {
      setIsOpen(next)
      if (typeof onOpenChange === 'function') {
        onOpenChange(next)
      }
    },
    [onOpenChange]
  )

  useEffect(() => {
    return () => {
      if (replyTimerRef.current) {
        clearTimeout(replyTimerRef.current)
      }
    }
  }, [])

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, isTyping, isOpen])

  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        updateOpen(false)
        launcherRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, updateOpen])

  useEffect(() => {
    if (!isOpen) return undefined
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches
    if (isCoarsePointer) return undefined

    const focusTimer = setTimeout(() => {
      inputRef.current?.focus()
    }, 180)
    return () => clearTimeout(focusTimer)
  }, [isOpen])

  const sendMessage = useCallback(
    (text) => {
      const cleaned = text.trim()
      if (!cleaned) return

      if (replyTimerRef.current) {
        clearTimeout(replyTimerRef.current)
      }

      const userMsgId = `user-${messageCounterRef.current++}`
      const userMessage = {
        id: userMsgId,
        sender: 'user',
        text: cleaned,
        bullets: [],
        links: [],
      }

      setMessages((prev) => [...prev, userMessage])
      setInputValue('')
      setIsTyping(true)

      const delay = Math.min(720, 420 + Math.min(cleaned.length, 40) * 6)
      replyTimerRef.current = setTimeout(() => {
        const reply = createAssistantReply(cleaned)
        const assistantMsgId = `assistant-${messageCounterRef.current++}`
        setMessages((prev) => [
          ...prev,
          {
            id: assistantMsgId,
            sender: 'assistant',
            ...reply,
          },
        ])
        setIsTyping(false)
      }, delay)
    },
    []
  )

  const handleSubmit = (event) => {
    event.preventDefault()
    sendMessage(inputValue)
  }

  const handleClearChat = () => {
    if (replyTimerRef.current) {
      clearTimeout(replyTimerRef.current)
    }
    setIsTyping(false)
    setInputValue('')
    setMessages([INITIAL_MESSAGE])
    inputRef.current?.focus()
  }

  const handleLinkClick = (link) => {
    if (!link.external && link.href.startsWith('#')) {
      const target = document.getElementById(link.href.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        if (window.innerWidth < 640) {
          updateOpen(false)
        }
      }
    }
  }

  return (
    <>
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            id="vanshika-ai-dialog"
            role="dialog"
            aria-modal="false"
            aria-label="Vanshika AI Portfolio Assistant"
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-3 bottom-24 z-50 flex h-[min(560px,calc(100dvh-7.5rem))] flex-col overflow-hidden rounded-3xl border border-blue-200/80 bg-white/95 shadow-2xl shadow-blue-900/20 backdrop-blur-xl dark:border-slate-700/80 dark:bg-slate-900/95 dark:shadow-slate-950/80 sm:inset-x-auto sm:right-6 sm:w-[395px]"
          >
            {/* Header */}
            <header className="relative flex items-center justify-between bg-gradient-to-r from-primary via-blue-600 to-accent px-5 py-4 text-white">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/20 ring-1 ring-white/30 backdrop-blur-sm">
                  <Sparkles size={19} />
                </div>
                <div>
                  <h2 className="text-base font-extrabold leading-tight tracking-tight">
                    Vanshika AI
                  </h2>
                  <p className="mt-0.5 flex items-center gap-1.5 text-[11px] font-medium text-blue-100">
                    <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_8px_rgba(110,231,183,0.85)]" />
                    Portfolio Assistant · Offline Mode
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleClearChat}
                  aria-label="Clear chat conversation"
                  title="Clear chat"
                  className="flex h-9 w-9 items-center justify-center rounded-xl text-white/90 transition hover:bg-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                >
                  <RotateCcw size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateOpen(false)
                    launcherRef.current?.focus()
                  }}
                  aria-label="Close Vanshika AI chat"
                  title="Close chat"
                  className="flex h-9 w-9 items-center justify-center rounded-xl text-white/90 transition hover:bg-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                >
                  <X size={18} />
                </button>
              </div>
            </header>

            {/* Messages */}
            <div
              role="log"
              aria-live="polite"
              aria-relevant="additions"
              className="flex-1 space-y-4 overflow-y-auto px-4 py-4"
            >
              {messages.map((message) => {
                const isUser = message.sender === 'user'
                return (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className={`flex items-end gap-2.5 ${
                      isUser ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    {!isUser && (
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-primary dark:bg-blue-950 dark:text-blue-400">
                        <Bot size={15} />
                      </div>
                    )}

                    <div
                      className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                        isUser
                          ? 'rounded-br-md bg-gradient-to-br from-primary to-blue-600 text-white shadow-md shadow-blue-200 dark:shadow-blue-950/60'
                          : 'rounded-bl-md border border-blue-100 bg-slate-50 text-slate-700 dark:border-slate-700/70 dark:bg-slate-800/80 dark:text-slate-200'
                      }`}
                    >
                      <p>{message.text}</p>

                      {message.bullets?.length > 0 && (
                        <ul className="mt-2.5 space-y-1.5 border-t border-blue-100 pt-2.5 text-xs leading-relaxed text-slate-600 dark:border-slate-700 dark:text-slate-300">
                          {message.bullets.map((bullet) => (
                            <li key={bullet} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary dark:bg-blue-400" />
                              <span className="break-words">{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {message.links?.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {message.links.map((link) => (
                            <a
                              key={link.label}
                              href={link.href}
                              target={link.external ? '_blank' : undefined}
                              rel={link.external ? 'noreferrer' : undefined}
                              onClick={(event) => {
                                if (!link.external && link.href.startsWith('#')) {
                                  event.preventDefault()
                                  handleLinkClick(link)
                                }
                              }}
                              className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-primary transition hover:border-primary hover:bg-primary hover:text-white dark:border-blue-800/80 dark:bg-slate-900 dark:text-blue-300 dark:hover:border-blue-500 dark:hover:bg-blue-600 dark:hover:text-white"
                            >
                              {link.label}
                              {link.external && <ExternalLink size={10} />}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>

                    {isUser && (
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary dark:bg-blue-900/50 dark:text-blue-300">
                        <User size={14} />
                      </div>
                    )}
                  </motion.div>
                )
              })}

              {/* Typing Indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-end gap-2.5"
                  aria-label="Vanshika AI is typing"
                >
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-primary dark:bg-blue-950 dark:text-blue-400">
                    <Bot size={15} />
                  </div>
                  <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-blue-100 bg-slate-50 px-4 py-3.5 dark:border-slate-700/70 dark:bg-slate-800/80">
                    {[0, 1, 2].map((dot) => (
                      <motion.span
                        key={dot}
                        animate={{ y: [0, -5, 0], opacity: [0.45, 1, 0.45] }}
                        transition={{
                          duration: 0.75,
                          repeat: Infinity,
                          delay: dot * 0.16,
                          ease: 'easeInOut',
                        }}
                        className="h-2 w-2 rounded-full bg-primary dark:bg-blue-400"
                      />
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Quick Suggestions Grid on Fresh Conversation */}
              {messages.length === 1 && !isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12, duration: 0.25 }}
                  className="pt-1"
                >
                  <p className="mb-2 px-1 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    Quick questions
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_SUGGESTIONS.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => sendMessage(suggestion)}
                        className="rounded-full border border-blue-200/90 bg-blue-50/70 px-3 py-1.5 text-left text-xs font-semibold text-primary transition hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 dark:border-blue-900/70 dark:bg-blue-950/50 dark:text-blue-300 dark:hover:border-blue-500 dark:hover:bg-blue-600 dark:hover:text-white"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Compact Suggestion Strip After Conversation Starts */}
            {messages.length > 1 && (
              <div className="flex gap-1.5 overflow-x-auto border-t border-blue-100/80 bg-slate-50/70 px-3 py-2 dark:border-slate-800 dark:bg-slate-900/70">
                {QUICK_SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => sendMessage(suggestion)}
                    className="shrink-0 rounded-full border border-blue-200/80 bg-white px-2.5 py-1 text-[11px] font-semibold text-primary transition hover:border-primary hover:bg-primary hover:text-white dark:border-slate-700 dark:bg-slate-800 dark:text-blue-300 dark:hover:border-blue-500 dark:hover:bg-blue-600 dark:hover:text-white"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-blue-100 bg-white p-3 dark:border-slate-800 dark:bg-slate-900"
            >
              <label htmlFor="vanshika-ai-input" className="sr-only">
                Ask Vanshika AI a question
              </label>
              <input
                ref={inputRef}
                id="vanshika-ai-input"
                type="text"
                value={inputValue}
                onChange={(event) => setInputValue(event.target.value)}
                placeholder="Ask about skills, projects, education..."
                maxLength={300}
                autoComplete="off"
                className="flex-1 rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:ring-blue-950"
              />
              <motion.button
                type="submit"
                disabled={!inputValue.trim()}
                aria-label="Send message"
                whileHover={inputValue.trim() ? { scale: 1.05 } : undefined}
                whileTap={inputValue.trim() ? { scale: 0.94 } : undefined}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-white shadow-md shadow-blue-200 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-45 dark:bg-blue-600 dark:shadow-blue-950/60 dark:hover:bg-blue-500"
              >
                <Send size={16} />
              </motion.button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Launcher Button */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5">
        <AnimatePresence>
          {!isOpen && (
            <motion.button
              type="button"
              onClick={() => updateOpen(true)}
              initial={{ opacity: 0, x: 10, scale: 0.92 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 10, scale: 0.92 }}
              transition={{ duration: 0.2 }}
              className="hidden rounded-full border border-blue-200/90 bg-white/95 px-3.5 py-2 text-xs font-bold text-primary shadow-lg shadow-blue-100/70 backdrop-blur-md transition hover:border-primary hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-900/95 dark:text-blue-400 dark:shadow-slate-950/70 dark:hover:border-blue-500 sm:inline-flex"
            >
              Ask Vanshika AI
            </motion.button>
          )}
        </AnimatePresence>

        <motion.button
          ref={launcherRef}
          type="button"
          onClick={() => updateOpen(!isOpen)}
          aria-label={isOpen ? 'Close Vanshika AI assistant' : 'Open Vanshika AI assistant'}
          aria-expanded={isOpen}
          aria-controls="vanshika-ai-dialog"
          title={isOpen ? 'Close Vanshika AI' : 'Open Vanshika AI'}
          whileHover={{ y: -3, scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary via-blue-600 to-accent text-white shadow-xl shadow-blue-400/50 ring-2 ring-white/90 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-400/70 dark:shadow-blue-950/80 dark:ring-slate-900"
        >
          {!isOpen && (
            <motion.span
              aria-hidden="true"
              animate={{ scale: [1, 1.35, 1], opacity: [0.45, 0, 0.45] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-0 rounded-full border-2 border-blue-400/70 dark:border-blue-400/50"
            />
          )}

          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={isOpen ? 'close' : 'open'}
              initial={{ rotate: -60, opacity: 0, scale: 0.7 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: 60, opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.18 }}
              className="flex items-center justify-center"
            >
              {isOpen ? <X size={22} /> : <Sparkles size={22} />}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </div>
    </>
  )
}
