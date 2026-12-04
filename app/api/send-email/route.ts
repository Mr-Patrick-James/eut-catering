import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

// ── Email templates ──────────────────────────────────────────

function newReservationAdminEmail(data: {
  clientName: string; clientEmail: string; clientPhone: string
  eventType: string; packageName: string; eventDate: string
  eventTime: string; venueType: string; guestCount: number
  specialRequests?: string; reservationId: string
}) {
  return {
    subject: `🔔 New Reservation — ${data.clientName} · ${data.eventType}`,
    html: `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#F9F9F9;font-family:Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#F9F9F9;padding:40px 20px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">
        <!-- Header -->
        <tr>
          <td style="background:#D32F2F;padding:32px 40px;">
            <table width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td>
                  <span style="font-size:32px;font-weight:900;letter-spacing:-1px;">
                    <span style="color:#FFD54F;">E</span>
                    <span style="color:#fff;margin:0 4px;">U</span>
                    <span style="color:#fff;">T</span>
                  </span>
                  <p style="margin:4px 0 0;color:rgba(255,255,255,0.7);font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;">CaterEase Admin</p>
                </td>
                <td align="right">
                  <span style="background:rgba(0,0,0,0.2);color:#fff;padding:6px 14px;font-size:10px;font-weight:900;letter-spacing:2px;text-transform:uppercase;">NEW RESERVATION</span>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <!-- Yellow accent -->
        <tr><td style="background:#FFD54F;height:4px;"></td></tr>
        <!-- Body -->
        <tr>
          <td style="background:#fff;padding:40px;">
            <p style="margin:0 0 8px;font-size:11px;font-weight:900;letter-spacing:3px;text-transform:uppercase;color:#D32F2F;">Action Required</p>
            <h1 style="margin:0 0 24px;font-size:28px;font-weight:900;color:#000;letter-spacing:-1px;text-transform:uppercase;">New Booking Submitted</h1>
            <p style="margin:0 0 32px;color:#666;font-size:14px;line-height:1.6;">A new catering reservation has been submitted and is awaiting your review.</p>

            <!-- Client Info -->
            <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;border:2px solid #000;">
              <tr><td style="background:#000;padding:12px 16px;"><span style="color:#FFD54F;font-size:10px;font-weight:900;letter-spacing:3px;text-transform:uppercase;">Client Information</span></td></tr>
              <tr><td style="padding:16px;">
                <table width="100%" cellpadding="4" cellspacing="0">
                  <tr><td style="font-size:11px;font-weight:900;color:#999;text-transform:uppercase;letter-spacing:2px;width:40%;">Name</td><td style="font-size:13px;font-weight:700;color:#000;">${data.clientName}</td></tr>
                  <tr><td style="font-size:11px;font-weight:900;color:#999;text-transform:uppercase;letter-spacing:2px;">Email</td><td style="font-size:13px;font-weight:700;color:#000;">${data.clientEmail}</td></tr>
                  <tr><td style="font-size:11px;font-weight:900;color:#999;text-transform:uppercase;letter-spacing:2px;">Phone</td><td style="font-size:13px;font-weight:700;color:#000;">${data.clientPhone}</td></tr>
                </table>
              </td></tr>
            </table>

            <!-- Event Info -->
            <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;border:2px solid #000;">
              <tr><td style="background:#000;padding:12px 16px;"><span style="color:#FFD54F;font-size:10px;font-weight:900;letter-spacing:3px;text-transform:uppercase;">Event Details</span></td></tr>
              <tr><td style="padding:16px;">
                <table width="100%" cellpadding="4" cellspacing="0">
                  <tr><td style="font-size:11px;font-weight:900;color:#999;text-transform:uppercase;letter-spacing:2px;width:40%;">Package</td><td style="font-size:13px;font-weight:700;color:#000;">${data.packageName}</td></tr>
                  <tr><td style="font-size:11px;font-weight:900;color:#999;text-transform:uppercase;letter-spacing:2px;">Event Type</td><td style="font-size:13px;font-weight:700;color:#000;">${data.eventType}</td></tr>
                  <tr><td style="font-size:11px;font-weight:900;color:#999;text-transform:uppercase;letter-spacing:2px;">Date</td><td style="font-size:13px;font-weight:700;color:#000;">${data.eventDate}</td></tr>
                  <tr><td style="font-size:11px;font-weight:900;color:#999;text-transform:uppercase;letter-spacing:2px;">Time</td><td style="font-size:13px;font-weight:700;color:#000;">${data.eventTime}</td></tr>
                  <tr><td style="font-size:11px;font-weight:900;color:#999;text-transform:uppercase;letter-spacing:2px;">Venue</td><td style="font-size:13px;font-weight:700;color:#000;">${data.venueType}</td></tr>
                  <tr><td style="font-size:11px;font-weight:900;color:#999;text-transform:uppercase;letter-spacing:2px;">Guests</td><td style="font-size:13px;font-weight:700;color:#000;">${data.guestCount} pax</td></tr>
                  ${data.specialRequests ? `<tr><td style="font-size:11px;font-weight:900;color:#999;text-transform:uppercase;letter-spacing:2px;">Notes</td><td style="font-size:13px;font-weight:700;color:#000;">${data.specialRequests}</td></tr>` : ''}
                </table>
              </td></tr>
            </table>

            <!-- CTA -->
            <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:16px;">
              <tr>
                <td align="center">
                  <a href="${process.env.NEXT_PUBLIC_SITE_URL}/admin/dashboard" style="display:inline-block;background:#D32F2F;color:#fff;padding:16px 40px;font-size:11px;font-weight:900;letter-spacing:3px;text-transform:uppercase;text-decoration:none;">
                    REVIEW IN ADMIN PANEL →
                  </a>
                </td>
              </tr>
            </table>

            <p style="font-size:11px;color:#999;text-align:center;">Reservation ID: ${data.reservationId}</p>
          </td>
        </tr>
        <!-- Footer -->
        <tr><td style="background:#000;padding:24px 40px;text-align:center;">
          <p style="margin:0;color:rgba(255,255,255,0.4);font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;">EUT CaterEase · Basa St, Naujan, Oriental Mindoro</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`,
  }
}

function reservationStatusEmail(data: {
  clientName: string; status: 'Confirmed' | 'Cancelled'
  packageName: string; eventType: string; eventDate: string
  eventTime: string; venueType: string; guestCount: number
  reservationId: string
}) {
  const isConfirmed = data.status === 'Confirmed'
  const accentColor = isConfirmed ? '#22c55e' : '#D32F2F'
  const statusLabel = isConfirmed ? 'CONFIRMED ✓' : 'CANCELLED'
  const headline    = isConfirmed ? 'Your Reservation is Confirmed!' : 'Reservation Cancelled'
  const message     = isConfirmed
    ? 'Great news! Your catering reservation has been confirmed by our team. Please visit EUT Catering at Basa St, Naujan, Oriental Mindoro to pay the down payment and secure your slot.'
    : 'We\'re sorry to inform you that your catering reservation has been cancelled. Please contact us directly for more information or to rebook.'

  return {
    subject: `${isConfirmed ? '✅' : '❌'} Reservation ${statusLabel} — ${data.packageName}`,
    html: `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#F9F9F9;font-family:Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#F9F9F9;padding:40px 20px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">
        <!-- Header -->
        <tr>
          <td style="background:#000;padding:32px 40px;">
            <span style="font-size:32px;font-weight:900;letter-spacing:-1px;">
              <span style="color:#FFD54F;">E</span>
              <span style="color:#fff;margin:0 4px;">U</span>
              <span style="color:#D32F2F;">T</span>
            </span>
            <p style="margin:4px 0 0;color:rgba(255,255,255,0.5);font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;">CaterEase</p>
          </td>
        </tr>
        <!-- Status bar -->
        <tr><td style="background:${accentColor};padding:16px 40px;">
          <span style="color:#fff;font-size:12px;font-weight:900;letter-spacing:3px;text-transform:uppercase;">${statusLabel}</span>
        </td></tr>
        <!-- Body -->
        <tr>
          <td style="background:#fff;padding:40px;">
            <h1 style="margin:0 0 16px;font-size:26px;font-weight:900;color:#000;letter-spacing:-1px;text-transform:uppercase;">${headline}</h1>
            <p style="margin:0 0 8px;font-size:14px;color:#555;">Hi <strong>${data.clientName}</strong>,</p>
            <p style="margin:0 0 32px;color:#666;font-size:14px;line-height:1.6;">${message}</p>

            <!-- Booking Details -->
            <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:32px;border:2px solid #000;">
              <tr><td style="background:#000;padding:12px 16px;"><span style="color:#FFD54F;font-size:10px;font-weight:900;letter-spacing:3px;text-transform:uppercase;">Booking Summary</span></td></tr>
              <tr><td style="padding:16px;">
                <table width="100%" cellpadding="4" cellspacing="0">
                  <tr><td style="font-size:11px;font-weight:900;color:#999;text-transform:uppercase;letter-spacing:2px;width:40%;">Package</td><td style="font-size:13px;font-weight:700;color:#000;">${data.packageName}</td></tr>
                  <tr><td style="font-size:11px;font-weight:900;color:#999;text-transform:uppercase;letter-spacing:2px;">Event</td><td style="font-size:13px;font-weight:700;color:#000;">${data.eventType}</td></tr>
                  <tr><td style="font-size:11px;font-weight:900;color:#999;text-transform:uppercase;letter-spacing:2px;">Date</td><td style="font-size:13px;font-weight:700;color:#000;">${data.eventDate}</td></tr>
                  <tr><td style="font-size:11px;font-weight:900;color:#999;text-transform:uppercase;letter-spacing:2px;">Time</td><td style="font-size:13px;font-weight:700;color:#000;">${data.eventTime}</td></tr>
                  <tr><td style="font-size:11px;font-weight:900;color:#999;text-transform:uppercase;letter-spacing:2px;">Venue</td><td style="font-size:13px;font-weight:700;color:#000;">${data.venueType}</td></tr>
                  <tr><td style="font-size:11px;font-weight:900;color:#999;text-transform:uppercase;letter-spacing:2px;">Guests</td><td style="font-size:13px;font-weight:700;color:#000;">${data.guestCount} pax</td></tr>
                </table>
              </td></tr>
            </table>

            ${isConfirmed ? `
            <!-- Down payment reminder -->
            <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:32px;border:2px solid #FFD54F;background:#FFFDE7;">
              <tr><td style="padding:16px;">
                <p style="margin:0 0 8px;font-size:11px;font-weight:900;letter-spacing:2px;text-transform:uppercase;color:#000;">📍 Next Step: Pay Your Down Payment</p>
                <p style="margin:0;font-size:13px;color:#555;line-height:1.5;">Visit us at <strong>EUT Snack House, Basa St, Naujan, 5204 Oriental Mindoro</strong> to pay the down payment and officially secure your booking.</p>
              </td></tr>
            </table>
            ` : `
            <!-- Contact info -->
            <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:32px;border:2px solid #000;background:#F9F9F9;">
              <tr><td style="padding:16px;">
                <p style="margin:0 0 8px;font-size:11px;font-weight:900;letter-spacing:2px;text-transform:uppercase;color:#000;">📞 Need Help?</p>
                <p style="margin:0;font-size:13px;color:#555;">Call us: <strong>+63 960 606 7079</strong><br>Email: <strong>eutsnackhouse@gmail.com</strong></p>
              </td></tr>
            </table>
            `}

            <p style="font-size:11px;color:#999;text-align:center;">Reservation ID: ${data.reservationId}</p>
          </td>
        </tr>
        <!-- Footer -->
        <tr><td style="background:#000;padding:24px 40px;text-align:center;">
          <p style="margin:0 0 4px;color:rgba(255,255,255,0.4);font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;">EUT CaterEase · Basa St, Naujan, Oriental Mindoro</p>
          <p style="margin:0;color:rgba(255,255,255,0.3);font-size:10px;">+63 960 606 7079 · eutsnackhouse@gmail.com</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`,
  }
}

// ── API Handler ──────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    // Debug: log env vars (remove after testing)
    console.log('SMTP Config:', {
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      user: process.env.SMTP_USER,
      passSet: !!process.env.SMTP_PASS,
    })

    const body = await req.json()
    const { type, ...data } = body

    if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.error('SMTP env vars missing')
      return NextResponse.json({ error: 'SMTP not configured' }, { status: 500 })
    }

    // Create transporter per-request to avoid cold-start issues
    const transporter = nodemailer.createTransport({
      host:   process.env.SMTP_HOST,
      port:   Number(process.env.SMTP_PORT ?? 465),
      secure: Number(process.env.SMTP_PORT ?? 465) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    let mailOptions: { subject: string; html: string }
    let to: string

    if (type === 'new_reservation') {
      mailOptions = newReservationAdminEmail(data)
      to = process.env.SMTP_USER!
    } else if (type === 'reservation_confirmed' || type === 'reservation_cancelled') {
      mailOptions = reservationStatusEmail({
        ...data,
        status: type === 'reservation_confirmed' ? 'Confirmed' : 'Cancelled',
      })
      to = data.clientEmail
    } else {
      return NextResponse.json({ error: 'Unknown email type' }, { status: 400 })
    }

    console.log('Sending email to:', to, 'subject:', mailOptions.subject)

    const info = await transporter.sendMail({
      from: process.env.SMTP_FROM ?? `EUT CaterEase <${process.env.SMTP_USER}>`,
      to,
      subject: mailOptions.subject,
      html: mailOptions.html,
    })

    console.log('Email sent:', info.messageId)
    return NextResponse.json({ success: true, messageId: info.messageId })

  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err)
    console.error('Email send error:', message)
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
