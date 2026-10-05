import nodemailer from 'nodemailer'

type MailInput = {
  subject: string
  text: string
  html?: string
  replyTo?: string
}

// Built on first send so a missing env var fails the request, not the build
const createTransport = () => {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    throw new Error('SMTP is not configured: set SMTP_HOST, SMTP_USER and SMTP_PASS')
  }
  const port = Number(SMTP_PORT) || 465
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  })
}

export const sendMail = async ({ subject, text, html, replyTo }: MailInput) => {
  const transport = createTransport()
  await transport.sendMail({
    from: process.env.SMTP_USER,
    to: process.env.CONTACT_TO || 'brendan@voxtradeapp.com',
    subject,
    text,
    html,
    replyTo,
  })
}

export const isValidEmail = (email: string) =>
  email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

// Visitor input goes into HTML emails, so it must not be able to inject markup
export const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

// Keeps a value safe for single-line use such as a subject header
export const singleLine = (s: string) => s.replace(/[\r\n]+/g, ' ').trim()
