/* Sends an admin email notification via EmailJS whenever a Contact, Investor,
   or Careers form is submitted - entirely client-side, no backend or Firebase
   Cloud Function required (Cloud Functions need the paid Blaze plan; this
   doesn't need any Firebase billing at all).

   Requires a free EmailJS account (emailjs.com):
     1. Add an Email Service (e.g. connect Gmail) -> gives a Service ID
     2. Create an Email Template with these variables in the template body:
          {{subject}} {{name}} {{email}} {{phone}} {{form_type}} {{message}}
        -> gives a Template ID
     3. Account -> General -> copy the Public Key
   Set these in client/.env:
     VITE_EMAILJS_SERVICE_ID=...
     VITE_EMAILJS_TEMPLATE_ID=...
     VITE_EMAILJS_PUBLIC_KEY=... */

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export const isEmailNotifyConfigured = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

if (!isEmailNotifyConfigured && import.meta.env.DEV) {
  console.warn('[EmailJS] Not configured - set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY in client/.env.');
}

/* formType: 'Contact Form' | 'Investor Inquiry' | 'Job Application' */
export const sendInquiryNotification = async ({ formType, name, email, phone = '', subject = '', message = '' }) => {
  if (!isEmailNotifyConfigured) {
    throw new Error('EmailJS is not configured.');
  }

  const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      service_id: SERVICE_ID,
      template_id: TEMPLATE_ID,
      user_id: PUBLIC_KEY,
      template_params: {
        form_type: formType,
        name,
        email,
        phone,
        subject: subject || formType,
        message,
        time: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
      },
    }),
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => '');
    throw new Error(errorText || 'Failed to send email notification.');
  }
};
