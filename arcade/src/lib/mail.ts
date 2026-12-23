import type { Platform } from '../platform/types.ts'

/** Sends mail through Resend.com when a key is set. Returns false when mail is not configured or fails. */
export async function sendMail(p: Platform, to: string, subject: string, text: string): Promise<boolean> {
  if (!p.config.resendKey || !p.config.mailFrom) return false
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${p.config.resendKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: p.config.mailFrom, to, subject, text }),
    })
    if (!res.ok) console.error('Mail failed:', res.status, await res.text())
    return res.ok
  } catch (e) {
    console.error('Mail failed:', e)
    return false
  }
}
