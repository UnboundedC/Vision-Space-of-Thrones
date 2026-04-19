import { useState } from 'react'
import { StarField } from '../components/Illustrations.jsx'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required.'
    if (!form.email.trim()) e.email = 'Email is required.'
    else if (!EMAIL_RE.test(form.email)) e.email = 'Please enter a valid email address.'
    if (!form.subject.trim()) e.subject = 'Subject is required.'
    if (!form.message.trim()) e.message = 'Message is required.'
    return e
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setSubmitted(true)
  }

  const reset = () => {
    setForm({ name: '', email: '', subject: '', message: '' })
    setSubmitted(false)
  }

  return (
    <div className="page">

      <section className="page-hero contact-hero">
        <StarField className="starfield-bg" count={70}/>
        <svg className="hero-bg-art" viewBox="0 0 400 200" fill="none" aria-hidden="true">
          <circle cx="200" cy="200" r="60" fill="none" stroke="rgba(201,162,39,0.15)" strokeWidth="1"/>
          <circle cx="200" cy="200" r="100" fill="none" stroke="rgba(201,162,39,0.1)" strokeWidth="1"/>
          <circle cx="200" cy="200" r="150" fill="none" stroke="rgba(201,162,39,0.07)" strokeWidth="1">
            <animate attributeName="r" values="150;170;150" dur="3s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.07;0.02;0.07" dur="3s" repeatCount="indefinite"/>
          </circle>
          <line x1="200" y1="140" x2="200" y2="60" stroke="rgba(201,162,39,0.3)" strokeWidth="1.5" strokeDasharray="4 2"/>
          <polygon points="200,50 194,66 206,66" fill="#c9a227" opacity="0.5"/>
          <text x="200" y="30" textAnchor="middle" fill="rgba(201,162,39,0.5)" fontSize="18">📡</text>
        </svg>
        <div className="container">
          <h1>Contact Us</h1>
          <p>Have a question or query? We'd love to hear from you.</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-container">

          <div className="contact-info">
            <h2>Get in Touch</h2>
            <p>
              Whether you're a potential partner, investor, or aspiring astronaut, reach out to us.
              Our team will respond within 2 business days.
            </p>
            <div className="contact-details">
              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <div>
                  <strong>Headquarters</strong>
                  <p>1 Dragon Tower, King's Landing, Westeros 00001</p>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📧</span>
                <div>
                  <strong>Email</strong>
                  <p>hello@visionspaceofthrones.com</p>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📞</span>
                <div>
                  <strong>Phone</strong>
                  <p>+1 (800) DRAGON-1</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-wrapper">
            {submitted ? (
              <div className="form-success">
                <div className="success-icon">✅</div>
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. A member of our team will be in touch shortly.</p>
                <button className="btn btn-primary" onClick={reset}>Send Another Message</button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <h2>Send Us a Message</h2>

                <div className="form-group">
                  <label htmlFor="ct-name">Full Name *</label>
                  <input
                    type="text"
                    id="ct-name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g. Arya Stark"
                    className={errors.name ? 'input-error' : ''}
                    autoComplete="name"
                  />
                  {errors.name && <span className="error-msg">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="ct-email">Email Address *</label>
                  <input
                    type="email"
                    id="ct-email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="e.g. arya@stark.com"
                    className={errors.email ? 'input-error' : ''}
                    autoComplete="email"
                  />
                  {errors.email && <span className="error-msg">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="ct-subject">Subject *</label>
                  <input
                    type="text"
                    id="ct-subject"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="e.g. Partnership Inquiry"
                    className={errors.subject ? 'input-error' : ''}
                  />
                  {errors.subject && <span className="error-msg">{errors.subject}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="ct-message">Message *</label>
                  <textarea
                    id="ct-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Tell us how we can help..."
                    className={errors.message ? 'input-error' : ''}
                  />
                  {errors.message && <span className="error-msg">{errors.message}</span>}
                </div>

                <button type="submit" className="btn btn-primary btn-full">Send Message</button>
              </form>
            )}
          </div>

        </div>
      </section>

    </div>
  )
}

export default Contact
