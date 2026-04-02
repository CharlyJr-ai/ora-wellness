import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { z } from 'zod'

const schema = z.object({
  name: z.string().min(2),
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  email: z.string().email(),
  phone: z.string().min(6),
  service: z.string().min(1),
  date: z.string().optional(),
  time: z.string().optional(),
  message: z.string().optional(),
  participants: z.number().optional(),
  type: z.string().optional(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const data = schema.parse(body)
    const resend = new Resend(process.env.RESEND_API_KEY)

    const from = process.env.RESEND_FROM_EMAIL ?? 'ORA Wellness <bookings@ora-wellness.cm>'
    const to = process.env.RESEND_TO_EMAIL ?? 'team@ora-wellness.cm'

    const clientHtml = `
      <!DOCTYPE html>
      <html>
      <head><meta charset="utf-8"></head>
      <body style="margin:0;padding:0;background:#0A0A0A;font-family:Georgia,serif;">
        <div style="max-width:560px;margin:0 auto;padding:48px 32px;">
          <div style="border-bottom:1px solid #C4A355;padding-bottom:24px;margin-bottom:32px;">
            <h1 style="color:#C4A355;font-size:28px;font-weight:300;margin:0;letter-spacing:0.1em;">ORA Wellness</h1>
            <p style="color:#8A8A8A;font-size:11px;letter-spacing:0.2em;text-transform:uppercase;margin:6px 0 0;">Bonapriso · Douala · Cameroun</p>
          </div>
          <h2 style="color:#F8F6F2;font-size:22px;font-weight:300;margin:0 0 8px;">Votre demande a bien été reçue</h2>
          <p style="color:#8A8A8A;font-size:13px;margin:0 0 32px;">Merci ${data.firstName ?? data.name}. Notre équipe vous contactera dans les 24 heures.</p>
          <div style="background:#141414;padding:24px;border-left:2px solid #C4A355;margin-bottom:32px;">
            <table style="width:100%;border-collapse:collapse;">
              <tr><td style="color:#8A8A8A;font-size:11px;letter-spacing:0.15em;text-transform:uppercase;padding:6px 0;width:40%;">Service</td><td style="color:#F8F6F2;font-size:13px;padding:6px 0;">${data.service}</td></tr>
              ${data.date ? `<tr><td style="color:#8A8A8A;font-size:11px;letter-spacing:0.15em;text-transform:uppercase;padding:6px 0;">Date</td><td style="color:#F8F6F2;font-size:13px;padding:6px 0;">${data.date}</td></tr>` : ''}
              ${data.time ? `<tr><td style="color:#8A8A8A;font-size:11px;letter-spacing:0.15em;text-transform:uppercase;padding:6px 0;">Heure</td><td style="color:#F8F6F2;font-size:13px;padding:6px 0;">${data.time}</td></tr>` : ''}
            </table>
          </div>
          <p style="color:#8A8A8A;font-size:12px;line-height:1.8;margin:0 0 24px;">En attendant, n'hésitez pas à nous rejoindre sur Instagram <strong style="color:#C4A355;">@ora.cameroon</strong> ou via WhatsApp pour toute urgence.</p>
          <div style="border-top:1px solid #1E1E1E;padding-top:24px;margin-top:24px;">
            <p style="color:#3A3A3A;font-size:11px;margin:0;">© ORA Wellness · Rue Njo-Njo, Bonapriso, Douala, Cameroun</p>
          </div>
        </div>
      </body>
      </html>
    `

    const teamHtml = `
      <!DOCTYPE html>
      <html>
      <head><meta charset="utf-8"></head>
      <body style="margin:0;padding:32px;background:#f5f5f5;font-family:Arial,sans-serif;">
        <div style="max-width:560px;margin:0 auto;background:white;padding:32px;border-top:4px solid #2D5A27;">
          <h2 style="margin:0 0 24px;font-size:18px;">🌿 Nouvelle demande — ORA Wellness</h2>
          <table style="width:100%;border-collapse:collapse;font-size:14px;">
            <tr style="border-bottom:1px solid #eee;"><td style="padding:10px 0;color:#666;width:35%;">Nom</td><td style="padding:10px 0;font-weight:600;">${data.name}</td></tr>
            <tr style="border-bottom:1px solid #eee;"><td style="padding:10px 0;color:#666;">Email</td><td style="padding:10px 0;"><a href="mailto:${data.email}">${data.email}</a></td></tr>
            <tr style="border-bottom:1px solid #eee;"><td style="padding:10px 0;color:#666;">Téléphone</td><td style="padding:10px 0;">${data.phone}</td></tr>
            <tr style="border-bottom:1px solid #eee;"><td style="padding:10px 0;color:#666;">Service</td><td style="padding:10px 0;font-weight:600;color:#2D5A27;">${data.service}</td></tr>
            ${data.date ? `<tr style="border-bottom:1px solid #eee;"><td style="padding:10px 0;color:#666;">Date</td><td style="padding:10px 0;">${data.date}</td></tr>` : ''}
            ${data.time ? `<tr style="border-bottom:1px solid #eee;"><td style="padding:10px 0;color:#666;">Heure</td><td style="padding:10px 0;">${data.time}</td></tr>` : ''}
            ${data.participants ? `<tr style="border-bottom:1px solid #eee;"><td style="padding:10px 0;color:#666;">Participants</td><td style="padding:10px 0;">${data.participants}</td></tr>` : ''}
            ${data.message ? `<tr><td style="padding:10px 0;color:#666;vertical-align:top;">Message</td><td style="padding:10px 0;">${data.message}</td></tr>` : ''}
          </table>
          <div style="margin-top:24px;padding:16px;background:#f0f8f0;border-radius:4px;">
            <a href="https://wa.me/${(process.env.RESEND_TO_EMAIL ?? '').replace(/\D/g, '')}" style="color:#2D5A27;font-weight:600;text-decoration:none;">→ Contacter via WhatsApp</a>
          </div>
        </div>
      </body>
      </html>
    `

    await Promise.all([
      resend.emails.send({
        from,
        to: data.email,
        subject: `Votre demande ORA Wellness — ${data.service}`,
        html: clientHtml,
      }),
      resend.emails.send({
        from,
        to,
        subject: `[ORA] Nouvelle demande — ${data.service} — ${data.name}`,
        html: teamHtml,
      }),
    ])

    return NextResponse.json({ success: true, message: 'Réservation envoyée avec succès' })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: error.errors }, { status: 400 })
    }
    console.error('[API/booking]', error)
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}
