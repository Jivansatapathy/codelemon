/* Careers page - open positions (from Firestore, falls back to static seed data), benefits, culture, application form */
import React, { useEffect, useState } from 'react';
import DotGrid from '../components/DotGrid';
import { submitContact } from '../utils/api';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { getActiveJobs } from '../firebase/jobsService';
import { uploadResume, createJobApplication } from '../firebase/inquiriesService';
import { sendInquiryNotification } from '../utils/emailNotify';
import { positions as fallbackPositions, benefits, cultureValues } from '../data/jobsData';
import './Careers.css';

const Careers = () => {
  const [positions, setPositions] = useState(null);

  const heroRef = useScrollReveal({ stagger: 0.1 });
  // Cards render only after the async job fetch resolves, so this must re-scan
  // for [data-reveal] targets once `positions` populates - otherwise the cards
  // stay permanently opacity:0 (the scan on mount finds zero targets and bails).
  const positionsRef = useScrollReveal({ stagger: 0.06 }, [positions]);
  const benefitsRef = useScrollReveal({ stagger: 0.06 });
  const cultureRef = useScrollReveal({ stagger: 0.06 });

  useEffect(() => {
    let cancelled = false;

    getActiveJobs()
      .then((jobs) => {
        if (cancelled) return;
        setPositions(jobs.length > 0 ? jobs : fallbackPositions);
      })
      .catch(() => {
        if (!cancelled) setPositions(fallbackPositions);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const [selectedPosition, setSelectedPosition] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    coverLetter: ''
  });
  const [resumeFile, setResumeFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleResumeChange = (e) => {
    const file = e.target.files[0];
    if (file && file.size > 10 * 1024 * 1024) {
      setError('Resume must be smaller than 10MB.');
      e.target.value = '';
      return;
    }
    setError(null);
    setResumeFile(file || null);
  };

  const handleApply = (position) => {
    setSelectedPosition(position);
    setFormData((prev) => ({ ...prev, position: position.title }));
    setTimeout(() => {
      document.getElementById('application-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    let resumeUrl = '';
    if (resumeFile) {
      try {
        resumeUrl = await uploadResume(resumeFile);
      } catch {
        // Cloudinary may not be configured yet - continue without blocking the application
      }
    }

    const applicationMessage = `Position Applied: ${formData.position}\n\nCover Letter:\n${formData.coverLetter}\n\n${resumeUrl ? `Resume: ${resumeUrl}` : 'No resume attached.'}`;

    // Each channel below is independent - one failing must never block the others
    // or stop the user from seeing a successful submission.
    try {
      await createJobApplication({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        position: formData.position,
        coverLetter: formData.coverLetter,
        resumeUrl,
      });
    } catch {
      // Firebase may not be configured yet
    }

    try {
      await sendInquiryNotification({
        formType: 'Job Application',
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: `Job Application: ${formData.position}`,
        message: applicationMessage,
      });
    } catch {
      // EmailJS may not be configured yet
    }

    try {
      await submitContact({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: `Job Application: ${formData.position}`,
        message: applicationMessage,
      });
    } catch {
      // Legacy backend SMTP may not be configured
    }

    setSuccess(true);
    setFormData({ name: '', email: '', phone: '', position: '', coverLetter: '' });
    setResumeFile(null);
    setSelectedPosition(null);
    setLoading(false);
  };

  return (
    <div className="careers-page">
      {/* Hero Section */}
      <section className="careers-hero" ref={heroRef}>
        <DotGrid
          dotSize={4} gap={25} baseColor="#E5E5E5" activeColor="#A0A0A0"
          proximity={120} shockRadius={250} shockStrength={5} resistance={750} returnDuration={1.5}
        />
        <div className="container">
          <div className="careers-hero-content">
            <div className="careers-badge" data-reveal>
              <span className="careers-badge-icon">◆</span>
              <span>Join Our Team</span>
            </div>
            <h1 className="careers-hero-title" data-reveal>
              Build Your Career
              <span className="careers-hero-title-accent"> With Us</span>
            </h1>
            <p className="careers-hero-description" data-reveal>
              Join a team of passionate innovators working on cutting-edge projects. We're looking
              for talented individuals who want to make an impact and grow their careers.
            </p>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="careers-positions" ref={positionsRef}>
        <div className="container">
          <div className="careers-positions-header" data-reveal>
            <div className="careers-positions-badge">
              <span className="careers-positions-badge-icon">◆</span>
              <span>Open Positions</span>
            </div>
            <h2 className="careers-positions-title">Current Job Openings</h2>
            <p className="careers-positions-description">Explore our available positions and find the perfect role for you</p>
          </div>

          {!positions ? (
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <i className="fas fa-spinner fa-spin" style={{ fontSize: '1.5rem', color: 'var(--brand-secondary)' }}></i>
            </div>
          ) : (
          <div className="careers-positions-grid">
            {positions.map((position) => (
              <div key={position.id} className="careers-position-card" data-reveal>
                <div className="careers-position-header">
                  <div className="careers-position-info">
                    <h3 className="careers-position-title">{position.title}</h3>
                    <div className="careers-position-meta">
                      <span className="careers-position-department">
                        <i className="fas fa-building"></i>{position.department}
                      </span>
                      <span className="careers-position-type">
                        <i className="fas fa-briefcase"></i>{position.type}
                      </span>
                      <span className="careers-position-location">
                        <i className="fas fa-map-marker-alt"></i>{position.location}
                      </span>
                    </div>
                  </div>
                  <div className="careers-position-experience">
                    <i className="fas fa-user-graduate"></i>{position.experience}
                  </div>
                </div>
                <p className="careers-position-description">{position.description}</p>
                <div className="careers-position-skills">
                  {position.skills.map((skill, index) => (
                    <span key={index} className="careers-skill-tag">{skill}</span>
                  ))}
                </div>
                <button className="careers-apply-btn" onClick={() => handleApply(position)}>
                  Apply Now <i className="fas fa-arrow-right"></i>
                </button>
              </div>
            ))}
          </div>
          )}
        </div>
      </section>

      {/* Benefits */}
      <section className="careers-benefits" ref={benefitsRef}>
        <div className="container">
          <div className="careers-benefits-header" data-reveal>
            <div className="careers-benefits-badge">
              <span className="careers-benefits-badge-icon">◆</span>
              <span>Why Work With Us</span>
            </div>
            <h2 className="careers-benefits-title">Benefits & Perks</h2>
            <p className="careers-benefits-description">We offer comprehensive benefits to support your professional and personal growth</p>
          </div>
          <div className="careers-benefits-grid">
            {benefits.map((benefit, index) => (
              <div key={index} className="careers-benefit-card" data-reveal>
                <div className="careers-benefit-icon">
                  <i className={benefit.icon}></i>
                </div>
                <h3 className="careers-benefit-title">{benefit.title}</h3>
                <p className="careers-benefit-description">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture */}
      <section className="careers-culture" ref={cultureRef}>
        <div className="container">
          <div className="careers-culture-header" data-reveal>
            <div className="careers-culture-badge">
              <span className="careers-culture-badge-icon">◆</span>
              <span>Our Culture</span>
            </div>
            <h2 className="careers-culture-title">What We Value</h2>
            <p className="careers-culture-description">The principles that guide how we work and grow together</p>
          </div>
          <div className="careers-culture-grid">
            {cultureValues.map((value, index) => (
              <div key={index} className="careers-culture-card" data-reveal>
                <div className="careers-culture-icon">
                  <i className={value.icon}></i>
                </div>
                <h3 className="careers-culture-title">{value.title}</h3>
                <p className="careers-culture-description">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="careers-application" id="application-form">
        <div className="container">
          <div className="careers-application-wrapper">
            <div className="careers-application-badge">
              <span>◆</span>
              <span>Apply Today</span>
            </div>
            <h2 className="careers-application-title">
              {selectedPosition ? `Apply for ${selectedPosition.title}` : 'Submit Your Application'}
            </h2>
            <p className="careers-application-description">
              Fill out the form below and our hiring team will get back to you soon.
            </p>

            {success && (
              <div className="careers-form-message careers-form-message--success">
                <i className="fas fa-check-circle"></i>
                <span>Thank you for applying! We'll review your application and be in touch soon.</span>
              </div>
            )}
            {error && (
              <div className="careers-form-message careers-form-message--error">
                <i className="fas fa-exclamation-circle"></i>
                <span>{error}</span>
              </div>
            )}

            <form className="careers-application-form" onSubmit={handleSubmit}>
              <div className="careers-form-row">
                <div className="careers-form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="Your full name" />
                </div>
                <div className="careers-form-group">
                  <label htmlFor="email">Email *</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required placeholder="you@example.com" />
                </div>
              </div>
              <div className="careers-form-row">
                <div className="careers-form-group">
                  <label htmlFor="phone">Phone *</label>
                  <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} required placeholder="Your phone number" />
                </div>
                <div className="careers-form-group">
                  <label htmlFor="position">Position *</label>
                  <select id="position" name="position" value={formData.position} onChange={handleChange} required>
                    <option value="">Select a position</option>
                    {(positions || []).map((p) => (
                      <option key={p.id} value={p.title}>{p.title}</option>
                    ))}
                    <option value="General Application">General Application</option>
                  </select>
                </div>
              </div>
              <div className="careers-form-group">
                <label htmlFor="coverLetter">Cover Letter</label>
                <textarea
                  id="coverLetter"
                  name="coverLetter"
                  rows="6"
                  value={formData.coverLetter}
                  onChange={handleChange}
                  placeholder="Tell us why you'd be a great fit..."
                />
              </div>
              <div className="careers-form-group">
                <label htmlFor="resume">Resume / CV</label>
                <input
                  type="file"
                  id="resume"
                  name="resume"
                  accept=".pdf,.doc,.docx"
                  onChange={handleResumeChange}
                />
                {resumeFile && <span className="careers-file-name"><i className="fas fa-paperclip"></i> {resumeFile.name}</span>}
              </div>
              <p className="careers-application-tips">
                <i className="fas fa-info-circle"></i>
                PDF or Word document, up to 10MB. You can also skip this and email your resume to <a href="mailto:info@codelemontech.com">info@codelemontech.com</a>.
              </p>
              <button type="submit" className="careers-submit-btn" disabled={loading}>
                {loading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Application</span>
                    <i className="fas fa-arrow-right"></i>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Careers;
