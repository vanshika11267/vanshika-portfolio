import { track } from '@vercel/analytics'

const seenSections = new Set()

function isDoNotTrackEnabled() {
  if (typeof navigator === 'undefined') return false
  const dnt =
    navigator.doNotTrack ||
    window.doNotTrack ||
    navigator.msDoNotTrack
  return dnt === '1' || dnt === 'yes'
}

/**
 * Safely sends a privacy-friendly custom event to Vercel Web Analytics.
 * Never pass personally identifiable information (names, emails, raw messages).
 * Automatically no-ops when Do Not Track is enabled or when blocked/unavailable.
 */
export function trackEvent(eventName, properties = {}) {
  if (typeof window === 'undefined' || isDoNotTrackEnabled()) {
    return
  }

  try {
    track(eventName, properties)
  } catch {
    // Ignore analytics errors (e.g., ad blockers, offline mode, non-Vercel hosts)
  }
}

export function trackSectionView(sectionId) {
  if (!sectionId || seenSections.has(sectionId)) return
  seenSections.add(sectionId)
  trackEvent('section_view', { section: sectionId })
}

export function trackResumeDownload(location) {
  trackEvent('resume_download', { location })
}

export function trackProjectLinkClick(projectTitle, linkType) {
  trackEvent('project_link_click', {
    project: projectTitle,
    linkType,
  })
}

export function trackContactFormSubmit(status) {
  // Intentionally records only outcome status — never name, email, subject, or message
  trackEvent('contact_form_submit', { status })
}

export function trackAssistantOpen() {
  trackEvent('assistant_open')
}

export function trackAssistantMessage(inputType) {
  // Intentionally records only interaction mode ('text' | 'voice' | 'suggestion')
  trackEvent('assistant_message', { inputType })
}

export function trackAssistantVoice(action) {
  trackEvent('assistant_voice', { action })
}

export function trackAssistantReset() {
  trackEvent('assistant_clear_chat')
}
