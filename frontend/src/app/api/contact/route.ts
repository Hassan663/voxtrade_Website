import { NextResponse } from 'next/server'
import { sendMail, isValidEmail, escapeHtml, singleLine } from '@/lib/mailer'

export const runtime = 'nodejs'

const MAX_LENGTH = { name: 200, email: 254, subject: 300, message: 10000 }

export async function POST(req: Request) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request' }, { status: 400 })
  }

  // Honeypot: real visitors never see this field, so pretend success and send nothing
  if (typeof body._gotcha === 'string' && body._gotcha.trim()) {
    console.warn('Honeypot triggered, submission dropped')
    return NextResponse.json({ ok: true })
  }

  const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')
  const name = str(body.name)
  const email = str(body.email)
  const subject = str(body.subject)
  const message = str(body.message)

  if (!name || !email || !subject || !message) {
    return NextResponse.json({ ok: false, error: 'Please fill in all fields.' }, { status: 400 })
  }
  if (!isValidEmail(email)) {
    return NextResponse.json({ ok: false, error: 'Please enter a valid email address.' }, { status: 400 })
  }
  if (
    name.length > MAX_LENGTH.name ||
    subject.length > MAX_LENGTH.subject ||
    message.length > MAX_LENGTH.message
  ) {
    return NextResponse.json({ ok: false, error: 'Your message is too long.' }, { status: 400 })
  }

  try {
    await sendMail({
      subject: `New contact form message from ${singleLine(name)}`,
      replyTo: email,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
      html: `
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <p><strong>Message:</strong></p>
        <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
      `,
    })
    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('Contact form email failed:', err)
    return NextResponse.json({ ok: false, error: 'Failed to send' }, { status: 500 })
  }
}
