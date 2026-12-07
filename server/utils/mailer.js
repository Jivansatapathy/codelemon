/* Admin notification email shared by the contact and careers forms. Requires: CONTACT_EMAIL plus RESEND_API_KEY or SMTP_* env vars */
const nodemailer = require('nodemailer');

const escapeHtml = (value = '') =>
  String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const parseRecipients = () =>
  (process.env.CONTACT_EMAIL || process.env.SMTP_USER || '')
    .split(',')
    .map((e) => e.trim())
    .filter(Boolean);

const row = (label, value) => `
    <tr>
      <td style="padding:14px 0;border-bottom:1px solid #dfe8e2;width:110px;vertical-align:top;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#5b6f73;">${label}</td>
      <td style="padding:14px 0;border-bottom:1px solid #dfe8e2;vertical-align:top;font-size:15px;color:#132c39;">${value}</td>
    </tr>`;

const button = (href, label, background, color) =>
  `<a href="${href}" style="display:inline-block;background:${background};color:${color};text-decoration:none;font-weight:600;font-size:14px;padding:13px 22px;border-radius:999px;margin:0 10px 10px 0;">${label}</a>`;

// Sends the notification. Prefers Resend (HTTPS API - works on hosts that block SMTP,
// such as Railway); falls back to SMTP when RESEND_API_KEY is not set.
// data: { name, email, phone, subject, message }
// options: { subjectLine, heading, action: { url, label }, attachment: { filename, content: Buffer, contentType } }
const sendNotificationEmail = async (data, { subjectLine, heading, action, attachment } = {}) => {
  const recipients = parseRecipients();
  if (recipients.length === 0) return;

  const subject = subjectLine || `New enquiry from ${data.name}: ${data.subject}`;
  const submittedAt = new Date().toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata',
  });
  const html = `<!doctype html>
<html><body style="margin:0;padding:0;background:#f5f5ed;font-family:-apple-system,'Segoe UI',Helvetica,Arial,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f5ed;padding:32px 12px;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#fffefa;border:1px solid #d6e0da;border-radius:16px;overflow:hidden;">
        <tr><td style="background:#132c39;padding:26px 32px;">
          <div style="font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#e7f476;font-weight:600;">Code Lemon Technologies</div>
          <div style="font-size:24px;line-height:1.25;color:#fffefa;font-weight:650;margin-top:8px;">${escapeHtml(heading || 'New contact enquiry')}</div>
        </td></tr>
        <tr><td style="padding:28px 32px 8px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
            ${row('Name', escapeHtml(data.name))}
            ${row('Email', `<a href="mailto:${escapeHtml(data.email)}" style="color:#132c39;">${escapeHtml(data.email)}</a>`)}
            ${row('Phone', `<a href="tel:${escapeHtml(data.phone)}" style="color:#132c39;">${escapeHtml(data.phone)}</a>`)}
            ${row('Subject', escapeHtml(data.subject))}
            ${attachment ? row('Resume', escapeHtml(attachment.filename)) : ''}
          </table>
        </td></tr>
        <tr><td style="padding:8px 32px 8px;">
          <div style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#5b6f73;margin:10px 0 8px;">Message</div>
          <div style="background:#eef3ee;border-radius:12px;padding:18px 20px;font-size:15px;line-height:1.65;color:#132c39;">${escapeHtml(data.message).replace(/\n/g, '<br>')}</div>
        </td></tr>
        <tr><td style="padding:22px 32px 20px;">
          ${action ? button(escapeHtml(action.url), escapeHtml(action.label), '#e7f476', '#132c39') : ''}
          ${button(`mailto:${escapeHtml(data.email)}?subject=${encodeURIComponent('Re: ' + data.subject)}`, `Reply to ${escapeHtml(data.name)}`, '#132c39', '#e7f476')}
        </td></tr>
        <tr><td style="padding:16px 32px;background:#eef3ee;font-size:12px;color:#5b6f73;">Received ${escapeHtml(submittedAt)} (IST) via codelemontech.com</td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;

  if (process.env.RESEND_API_KEY) {
    const attachments = attachment
      ? [{ filename: attachment.filename, content: attachment.content.toString('base64') }]
      : undefined;
    // One request per recipient, so a recipient Resend rejects (e.g. before the sending domain is
    // verified) does not stop the others from receiving the email.
    const results = await Promise.allSettled(
      recipients.map(async (to) => {
        const response = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: process.env.RESEND_FROM || 'Code Lemon Website <onboarding@resend.dev>',
            to: [to],
            reply_to: data.email,
            subject,
            html,
            attachments,
          }),
        });
        if (!response.ok) {
          throw new Error(`${to}: Resend ${response.status}: ${await response.text()}`);
        }
      })
    );
    const failures = results.filter((r) => r.status === 'rejected');
    failures.forEach((f) => console.error('Email to recipient failed:', f.reason.message));
    return;
  }

  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT || 587,
      secure: process.env.SMTP_PORT === '465',
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: recipients,
      replyTo: data.email,
      subject,
      html,
      attachments: attachment ? [attachment] : undefined,
    });
  }
};

module.exports = { sendNotificationEmail };
