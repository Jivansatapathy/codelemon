/* Terms of Service Page - standard boilerplate; not a substitute for legal review */
import React from 'react';
import './LegalPage.css';

const Terms = () => {
  return (
    <div className="legal-page">
      <section className="legal-hero">
        <div className="container">
          <h1 className="legal-hero-title">Terms of Service</h1>
          <p className="legal-hero-updated">Last updated: January 2026</p>
        </div>
      </section>

      <section className="legal-body">
        <div className="container">
          <div className="legal-content">
            <p className="legal-intro">
              These Terms of Service ("Terms") govern your access to and use of the Code Lemon
              Technologies website and services. By using our website or engaging our services, you
              agree to these Terms.
            </p>

            <div className="legal-section">
              <h2 className="legal-section-title">1. Acceptance of Terms</h2>
              <p>
                By accessing this website or engaging Code Lemon Technologies for services, you confirm
                that you accept these Terms and agree to comply with them. If you do not agree, please
                do not use our website or services.
              </p>
            </div>

            <div className="legal-section">
              <h2 className="legal-section-title">2. Use of Our Services</h2>
              <p>
                You agree to use our website and services only for lawful purposes and in a way that
                does not infringe the rights of, or restrict or inhibit the use and enjoyment of, this
                site by any third party. Specific project engagements are governed by the terms of the
                applicable signed proposal, statement of work, or agreement between you and Code Lemon
                Technologies.
              </p>
            </div>

            <div className="legal-section">
              <h2 className="legal-section-title">3. Intellectual Property</h2>
              <p>
                Unless otherwise agreed in writing, all content on this website — including text,
                graphics, logos, and code — is the property of Code Lemon Technologies or its licensors
                and is protected by applicable intellectual property laws. Ownership of deliverables
                created under a client engagement is governed by the relevant project agreement.
              </p>
            </div>

            <div className="legal-section">
              <h2 className="legal-section-title">4. Client Responsibilities</h2>
              <p>
                Where we provide development, design, or consulting services, you agree to provide
                timely feedback, necessary access, and accurate information required for us to deliver
                the agreed services effectively.
              </p>
            </div>

            <div className="legal-section">
              <h2 className="legal-section-title">5. Limitation of Liability</h2>
              <p>
                To the fullest extent permitted by law, Code Lemon Technologies shall not be liable for
                any indirect, incidental, special, or consequential damages arising out of or related to
                your use of our website or services, except as otherwise set out in a signed service
                agreement.
              </p>
            </div>

            <div className="legal-section">
              <h2 className="legal-section-title">6. Termination</h2>
              <p>
                We reserve the right to suspend or terminate access to our website for any user who
                violates these Terms. Termination of a specific service engagement is governed by the
                applicable project agreement.
              </p>
            </div>

            <div className="legal-section">
              <h2 className="legal-section-title">7. Governing Law</h2>
              <p>
                These Terms shall be governed by and construed in accordance with applicable local laws,
                without regard to conflict of law principles.
              </p>
            </div>

            <div className="legal-section">
              <h2 className="legal-section-title">8. Changes to These Terms</h2>
              <p>
                We may revise these Terms from time to time. Continued use of our website after changes
                are posted constitutes acceptance of the updated Terms.
              </p>
            </div>

            <div className="legal-section">
              <h2 className="legal-section-title">9. Contact Us</h2>
              <p>
                If you have questions about these Terms, please contact us at{' '}
                <a href="mailto:info@codelemontech.com">info@codelemontech.com</a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Terms;
