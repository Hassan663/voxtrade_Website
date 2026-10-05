import { NextResponse } from 'next/server'
import { sendMail, isValidEmail, escapeHtml } from '@/lib/mailer'

export const runtime = 'nodejs'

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

  const email = typeof body.email === 'string' ? body.email.trim() : ''
  if (!email || !isValidEmail(email)) {
    return NextResponse.json({ ok: false, error: 'Please enter a valid email address.' }, { status: 400 })
  }

  try {
    await sendMail({
      subject: 'New newsletter signup',
      replyTo: email,
      text: `New newsletter signup: ${email}`,
      html: `<p><strong>New newsletter signup:</strong> ${escapeHtml(email)}</p>`,
    })
    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('Newsletter signup email failed:', err)
    return NextResponse.json({ ok: false, error: 'Failed to send' }, { status: 500 })
  }
}
