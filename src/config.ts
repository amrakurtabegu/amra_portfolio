/**
 * Central site configuration. Edit values here (or via .env) — nothing else
 * in the codebase needs to change.
 */
export const SITE = {
  name: 'Amra Kurtabegu',
  email: 'kurtabeguamra@gmail.com',
  github: 'https://github.com/amrakurtabegu',

  /**
   * LinkedIn profile URL. Left empty on purpose until supplied.
   * Set it here, or with VITE_LINKEDIN_URL in .env. While empty, LinkedIn
   * links are hidden in production.
   */
  linkedin: (import.meta.env.VITE_LINKEDIN_URL as string | undefined) ?? '',

  /**
   * CV file served from /public. Drop your PDF there with exactly this name
   * (or change the name here / set VITE_CV_FILENAME).
   */
  cvFile: `/${(import.meta.env.VITE_CV_FILENAME as string | undefined) ?? 'Amra-Kurtabegu-CV.pdf'}`,

  /**
   * Optional form endpoint (e.g. a Formspree URL). Not secret. When empty the
   * contact form opens the visitor's email app instead of pretending to send.
   */
  formEndpoint: (import.meta.env.VITE_FORM_ENDPOINT as string | undefined) ?? '',
} as const

export const NAV = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'research', label: 'Research' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const
