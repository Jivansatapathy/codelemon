/* Privacy Policy Page - standard boilerplate; not a substitute for legal review */
import React from 'react';
import './LegalPage.css';

const Privacy = () => {
  return (
    <div className="legal-page">
      <section className="legal-hero">
        <div className="container">
          <h1 className="legal-hero-title">Privacy Policy</h1>
          <p className="legal-hero-updated">Last updated: January 2026</p>
        </div>
      </section>

      <section className="legal-body">
        <div className="container">
          <div className="legal-content">
            <p className="legal-intro">
              Code Lemon Technologies ("we," "us," or "our") respects your privacy and is committed to
              protecting the personal information you share with us. This Privacy Policy explains what
              information we collect, how we use it, and the choices you have.
            </p>

            <div className="legal-section">
              <h2 className="legal-section-title">1. Information We Collect</h2>
              <p>We may collect the following types of information when you use our website or engage our services:</p>
              <ul>
                <li>Contact details you provide, such as your name, email address, phone number, and company name</li>
                <li>Project or inquiry details submitted through our contact forms</li>
                <li>Usage data such as pages visited, time spent on our site, and general browser/device information</li>
                <li>Cookies and similar tracking technologies (see Section 3)</li>
              </ul>
            </div>

            <div className="legal-section">
              <h2 className="legal-section-title">2. How We Use Your Information</h2>
              <p>We use the information we collect to:</p>
              <ul>
                <li>Respond to your inquiries and provide the services you request</li>
                <li>Communicate with you about projects, proposals, and updates</li>
                <li>Improve our website, services, and user experience</li>
                <li>Comply with legal obligations and protect against fraudulent or unauthorized activity</li>
              </ul>
            </div>

            <div className="legal-section">
              <h2 className="legal-section-title">3. Cookies</h2>
              <p>
                Our website may use cookies and similar technologies to remember your preferences and
                understand how visitors interact with our site. You can control or disable cookies
                through your browser settings, though some site features may not function properly
                without them.
              </p>
            </div>

            <div className="legal-section">
              <h2 className="legal-section-title">4. Third-Party Services</h2>
              <p>
                We may use trusted third-party services (such as analytics or email delivery providers)
                to help operate our website and communicate with you. These providers only receive the
                information necessary to perform their function and are not permitted to use it for
                other purposes.
              </p>
            </div>

            <div className="legal-section">
              <h2 className="legal-section-title">5. Data Security</h2>
              <p>
                We take reasonable technical and organizational measures to protect your information
                against unauthorized access, loss, or misuse. However, no method of transmission over
                the internet is completely secure, and we cannot guarantee absolute security.
              </p>
            </div>

            <div className="legal-section">
              <h2 className="legal-section-title">6. Your Rights</h2>
              <p>
                Depending on your location, you may have the right to access, correct, or request
                deletion of your personal information. To exercise these rights, please contact us
                using the details below.
              </p>
            </div>

            <div className="legal-section">
              <h2 className="legal-section-title">7. Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. Any changes will be posted on this
                page with an updated "Last updated" date.
              </p>
            </div>

            <div className="legal-section">
              <h2 className="legal-section-title">8. Contact Us</h2>
              <p>
                If you have questions about this Privacy Policy or how we handle your information,
                please contact us at <a href="mailto:info@codelemontech.com">info@codelemontech.com</a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Privacy;
