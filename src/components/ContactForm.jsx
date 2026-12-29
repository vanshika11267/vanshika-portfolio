import { useEffect, useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Info,
  Loader2,
  Send,
} from 'lucide-react'
import { profile } from '../data/portfolioData'
import { trackContactFormSubmit } from '../utils/analytics'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const FIELD_LIMITS = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  subject: { min: 3, max: 150 },
  message: { min: 10, max: 2000 },
}

const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() || '',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim() || '',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() || '',
}

const isPlaceholderValue = (value) =>
  !value || /^your_/i.test(value)

const isEmailJSConfigured =
  !isPlaceholderValue(emailjsConfig.serviceId) &&
  !isPlaceholderValue(emailjsConfig.templateId) &&
  !isPlaceholderValue(emailjsConfig.publicKey)

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

const fieldOrder = ['name', 'email', 'subject', 'message']

function validateForm(values) {
  const errors = {}
  const name = values.name.trim()
  const email = values.email.trim()
  const subject = values.subject.trim()
  const message = values.message.trim()

  if (!name) {
    errors.name = 'Please enter your name.'
  } else if (name.length < FIELD_LIMITS.name.min) {
    errors.name = `Name must be at least ${FIELD_LIMITS.name.min} characters.`
  } else if (name.length > FIELD_LIMITS.name.max) {
    errors.name = `Name must be ${FIELD_LIMITS.name.max} characters or fewer.`
  }

  if (!email) {
    errors.email = 'Please enter your email address.'
  } else if (email.length > FIELD_LIMITS.email.max || !EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!subject) {
    errors.subject = 'Please enter a subject.'
  } else if (subject.length < FIELD_LIMITS.subject.min) {
    errors.subject = `Subject must be at least ${FIELD_LIMITS.subject.min} characters.`
  } else if (subject.length > FIELD_LIMITS.subject.max) {
    errors.subject = `Subject must be ${FIELD_LIMITS.subject.max} characters or fewer.`
  }

  if (!message) {
    errors.message = 'Please enter a message.'
  } else if (message.length < FIELD_LIMITS.message.min) {
    errors.message = `Message must be at least ${FIELD_LIMITS.message.min} characters.`
  } else if (message.length > FIELD_LIMITS.message.max) {
    errors.message = `Message must be ${FIELD_LIMITS.message.max} characters or fewer.`
  }

  return errors
}

function getFingerprint(values) {
  return [
    values.name.trim().toLowerCase(),
    values.email.trim().toLowerCase(),
    values.subject.trim(),
    values.message.trim(),
  ].join('||')
}

export function ContactForm() {
  const [formData, setFormData] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState({ type: 'idle', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [cooldownSeconds, setCooldownSeconds] = useState(0)

  const submittingRef = useRef(false)
  const lastSubmittedRef = useRef('')
  const fieldRefs = useRef({})

  useEffect(() => {
    if (cooldownSeconds <= 0) return undefined
    const timer = setTimeout(() => {
      setCooldownSeconds((seconds) => Math.max(0, seconds - 1))
    }, 1000)
    return () => clearTimeout(timer)
  }, [cooldownSeconds])

  const handleChange = (event) => {
    const { name, value } = event.target
    const updated = { ...formData, [name]: value }
    setFormData(updated)

    if (touched[name]) {
      const nextErrors = validateForm(updated)
      setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }))
    }

    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' })
    }
  }

  const handleBlur = (event) => {
    const { name } = event.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    const fieldErrors = validateForm(formData)
    setErrors((prev) => ({ ...prev, [name]: fieldErrors[name] }))
  }

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      formData.subject.trim() || `Portfolio Contact - ${formData.name.trim()}`
    )
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\nMessage:\n${formData.message.trim()}`
    )
    return `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    // Synchronous lock prevents rapid double-clicks / repeated Enter presses
    if (submittingRef.current || isSubmitting || cooldownSeconds > 0) {
      return
    }

    const validationErrors = validateForm(formData)
    setErrors(validationErrors)
    setTouched({ name: true, email: true, subject: true, message: true })

    if (Object.keys(validationErrors).length > 0) {
      setStatus({
        type: 'error',
        message: 'Please fix the highlighted fields before sending your message.',
      })
      const firstInvalidField = fieldOrder.find((field) => validationErrors[field])
      if (firstInvalidField && fieldRefs.current[firstInvalidField]) {
        fieldRefs.current[firstInvalidField].focus()
      }
      return
    }

    const fingerprint = getFingerprint(formData)
    if (fingerprint && lastSubmittedRef.current === fingerprint) {
      setStatus({
        type: 'error',
        message: 'This exact message was already sent. Edit it before sending again.',
      })
      return
    }

    if (!isEmailJSConfigured) {
      trackContactFormSubmit('unconfigured')
      setStatus({
        type: 'unconfigured',
        message:
          'EmailJS is not configured yet, so this message was not sent. You can send it right now using the button below to open your email app with all fields pre-filled.',
      })
      return
    }

    submittingRef.current = true
    setIsSubmitting(true)
    setStatus({ type: 'idle', message: '' })

    const trimmed = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    }

    try {
      const response = await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        {
          from_name: trimmed.name,
          from_email: trimmed.email,
          reply_to: trimmed.email,
          subject: trimmed.subject,
          message: trimmed.message,
          // Compatibility aliases for EmailJS default Contact Us template
          name: trimmed.name,
          email: trimmed.email,
          title: trimmed.subject,
        },
        {
          publicKey: emailjsConfig.publicKey,
        }
      )

      if (!response || response.status !== 200) {
        throw new Error('Email service did not confirm delivery. Please try again.')
      }

      lastSubmittedRef.current = fingerprint
      setFormData(initialForm)
      setErrors({})
      setTouched({})
      setCooldownSeconds(15)
      trackContactFormSubmit('success')
      setStatus({
        type: 'success',
        message:
          'Message sent successfully! Thank you for reaching out — I will get back to you soon.',
      })
    } catch (error) {
      trackContactFormSubmit('error')
      const detail =
        typeof error?.text === 'string' && error.text.trim()
          ? ` (${error.text.trim()})`
          : ''
      setStatus({
        type: 'error',
        message: `Failed to send your message${detail}. Please try again or email me directly below.`,
      })
    } finally {
      submittingRef.current = false
      setIsSubmitting(false)
    }
  }

  const inputBaseClass = (fieldName) =>
    `w-full rounded-xl border px-4 py-3.5 text-sm outline-none transition disabled:cursor-not-allowed disabled:opacity-65 sm:text-base ${
      errors[fieldName]
        ? 'border-red-400 bg-red-50/40 text-slate-900 focus:border-red-500 focus:ring-2 focus:ring-red-200 dark:border-red-500/70 dark:bg-red-950/20 dark:text-white dark:focus:ring-red-900/40'
        : 'border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:ring-blue-950'
    }`

  const isButtonDisabled = isSubmitting || cooldownSeconds > 0

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={isSubmitting}
      className="rounded-3xl border border-blue-100 bg-white p-7 shadow-xl shadow-blue-100/40 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/60 sm:p-9"
    >
      <div className="mb-7">
        <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Send Me a Message
        </h3>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          All fields are required. I will get back to you as soon as possible.
        </p>
      </div>

      <fieldset disabled={isSubmitting} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300"
            >
              Name <span className="text-primary dark:text-blue-400">*</span>
            </label>
            <input
              ref={(el) => {
                fieldRefs.current.name = el
              }}
              id="contact-name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              maxLength={FIELD_LIMITS.name.max}
              placeholder="Your full name"
              autoComplete="name"
              aria-required="true"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              className={inputBaseClass('name')}
            />
            {errors.name && (
              <p
                id="contact-name-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
              >
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300"
            >
              Email <span className="text-primary dark:text-blue-400">*</span>
            </label>
            <input
              ref={(el) => {
                fieldRefs.current.email = el
              }}
              id="contact-email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              maxLength={FIELD_LIMITS.email.max}
              placeholder="you@example.com"
              autoComplete="email"
              aria-required="true"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              className={inputBaseClass('email')}
            />
            {errors.email && (
              <p
                id="contact-email-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
              >
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300"
          >
            Subject <span className="text-primary dark:text-blue-400">*</span>
          </label>
          <input
            ref={(el) => {
              fieldRefs.current.subject = el
            }}
            id="contact-subject"
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={FIELD_LIMITS.subject.max}
            placeholder="Internship opportunity, collaboration, or project"
            aria-required="true"
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
            className={inputBaseClass('subject')}
          />
          {errors.subject && (
            <p
              id="contact-subject-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
            >
              {errors.subject}
            </p>
          )}
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <label
              htmlFor="contact-message"
              className="block text-sm font-semibold text-slate-700 dark:text-slate-300"
            >
              Message <span className="text-primary dark:text-blue-400">*</span>
            </label>
            <span className="text-xs text-slate-400 dark:text-slate-500">
              {formData.message.length} / {FIELD_LIMITS.message.max}
            </span>
          </div>
          <textarea
            ref={(el) => {
              fieldRefs.current.message = el
            }}
            id="contact-message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={FIELD_LIMITS.message.max}
            placeholder="Write your message here..."
            rows="5"
            aria-required="true"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
            className={`${inputBaseClass('message')} resize-y`}
          />
          {errors.message && (
            <p
              id="contact-message-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
            >
              {errors.message}
            </p>
          )}
        </div>
      </fieldset>

      {/* Status Messages */}
      <AnimatePresence mode="wait">
        {status.type !== 'idle' && (
          <motion.div
            key={status.type}
            role={status.type === 'error' ? 'alert' : 'status'}
            aria-live="polite"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className={`mt-5 rounded-2xl border p-4 text-sm ${
              status.type === 'success'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-300'
                : status.type === 'unconfigured'
                  ? 'border-blue-200 bg-blue-50 text-slate-700 dark:border-blue-800/60 dark:bg-blue-950/40 dark:text-slate-200'
                  : 'border-red-200 bg-red-50 text-red-700 dark:border-red-800/70 dark:bg-red-950/40 dark:text-red-300'
            }`}
          >
            <div className="flex items-start gap-3">
              {status.type === 'success' ? (
                <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
              ) : status.type === 'unconfigured' ? (
                <Info
                  size={18}
                  className="mt-0.5 shrink-0 text-primary dark:text-blue-400"
                />
              ) : (
                <AlertCircle size={18} className="mt-0.5 shrink-0" />
              )}

              <div className="flex-1">
                <p className="leading-relaxed">{status.message}</p>

                {(status.type === 'unconfigured' || status.type === 'error') &&
                  Object.keys(errors).length === 0 && (
                    <a
                      href={buildMailtoHref()}
                      onClick={() => trackContactFormSubmit('mailto_fallback')}
                      className="mt-3 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
                    >
                      Open in Email App
                      <ExternalLink size={13} />
                    </a>
                  )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="submit"
        disabled={isButtonDisabled}
        whileHover={isButtonDisabled ? undefined : { y: -2, scale: 1.01 }}
        whileTap={isButtonDisabled ? undefined : { scale: 0.99 }}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-blue-600 dark:shadow-blue-950/60 dark:hover:bg-blue-500 sm:text-base"
      >
        {isSubmitting ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Sending Message...
          </>
        ) : cooldownSeconds > 0 ? (
          <>Message Sent · Wait {cooldownSeconds}s</>
        ) : (
          <>
            Send Message
            <Send size={17} />
          </>
        )}
      </motion.button>

      <p className="mt-4 text-center text-xs text-slate-500 dark:text-slate-400">
        {isEmailJSConfigured
          ? 'Powered by EmailJS — your message goes directly to my inbox.'
          : 'EmailJS credentials are not configured yet; submitting validates your message and offers a pre-filled email app option.'}
      </p>
    </form>
  )
}
