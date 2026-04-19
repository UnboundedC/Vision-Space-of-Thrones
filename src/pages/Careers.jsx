import { useState } from 'react'
import { StarField } from '../components/Illustrations.jsx'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const openings = [
  { id: 1, title: 'Senior Propulsion Engineer', dept: 'Engineering', location: 'Cape Canaveral, FL', type: 'Full-time' },
  { id: 2, title: 'Satellite Systems Architect', dept: 'Engineering', location: "King's Landing", type: 'Full-time' },
  { id: 3, title: 'Mars Mission Planner', dept: 'Operations', location: 'Winterfell Campus', type: 'Full-time' },
  { id: 4, title: 'Software Engineer – Flight Systems', dept: 'Engineering', location: 'Remote', type: 'Full-time' },
  { id: 5, title: 'Communications Manager', dept: 'Marketing', location: "King's Landing", type: 'Full-time' },
  { id: 6, title: 'Aerospace Intern', dept: 'Engineering', location: 'Cape Canaveral, FL', type: 'Internship' },
]

const benefits = [
  { icon: '🚀', title: 'Meaningful Work', desc: "Every role contributes directly to humanity's future among the stars." },
  { icon: '💡', title: 'Innovation Culture', desc: 'We empower every team member to challenge assumptions and build boldly.' },
  { icon: '🌍', title: 'Global Impact', desc: 'Our work touches every corner of the world — and beyond.' },
  { icon: '🎓', title: 'Learning & Growth', desc: 'Continuous development programmes, mentorship, and education subsidies.' },
  { icon: '⚕️', title: 'Comprehensive Benefits', desc: 'Full health, dental, vision, and a generous equity package.' },
  { icon: '🤝', title: 'Inclusive Community', desc: 'A diverse team where every voice is valued and every house is welcome.' },
]

const emptyForm = {
  firstName: '', lastName: '', email: '', phone: '',
  position: '', department: '', coverLetter: '', linkedin: '',
}

function Careers() {
  const [form, setForm] = useState(emptyForm)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.firstName.trim()) e.firstName = 'First name is required.'
    if (!form.lastName.trim()) e.lastName = 'Last name is required.'
    if (!form.email.trim()) e.email = 'Email is required.'
    else if (!EMAIL_RE.test(form.email)) e.email = 'Please enter a valid email.'
    if (!form.position.trim()) e.position = 'Position is required.'
    if (!form.coverLetter.trim()) e.coverLetter = 'Cover letter is required.'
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

  const applyFor = (job) => {
    setForm((prev) => ({ ...prev, position: job.title, department: job.dept }))
    document.getElementById('apply-form').scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="page">

      <section className="page-hero careers-hero">
        <StarField className="starfield-bg" count={100}/>
        <svg className="hero-bg-art" viewBox="0 0 300 220" fill="none" aria-hidden="true">
          <circle cx="150" cy="90" r="50" fill="rgba(30,30,60,0.6)" stroke="rgba(201,162,39,0.3)" strokeWidth="2"/>
          <ellipse cx="145" cy="82" rx="28" ry="22" fill="rgba(74,144,217,0.15)" stroke="rgba(74,144,217,0.3)" strokeWidth="1"/>
          <circle cx="138" cy="76" r="6" fill="rgba(255,255,255,0.08)"/>
          <path d="M110 135 Q100 160 105 185 L195 185 Q200 160 190 135 Q175 128 150 128 Q125 128 110 135Z" fill="rgba(30,30,60,0.6)" stroke="rgba(201,162,39,0.2)" strokeWidth="1.5"/>
          <circle cx="150" cy="155" r="10" fill="rgba(201,162,39,0.2)" stroke="#c9a227" strokeWidth="1"/>
          <text x="150" y="159" textAnchor="middle" fill="#c9a227" fontSize="8" fontWeight="bold">VST</text>
          <path d="M110 140 Q85 150 80 170 Q90 172 100 162 Q108 155 115 148Z" fill="rgba(30,30,60,0.6)" stroke="rgba(201,162,39,0.2)" strokeWidth="1"/>
          <path d="M190 140 Q215 150 220 170 Q210 172 200 162 Q192 155 185 148Z" fill="rgba(30,30,60,0.6)" stroke="rgba(201,162,39,0.2)" strokeWidth="1"/>
          <ellipse cx="82" cy="174" rx="12" ry="8" fill="rgba(201,162,39,0.3)" stroke="#c9a227" strokeWidth="1"/>
          <ellipse cx="218" cy="174" rx="12" ry="8" fill="rgba(201,162,39,0.3)" stroke="#c9a227" strokeWidth="1"/>
        </svg>
        <div className="container">
          <h1>Careers at Vision Space of Thrones</h1>
          <p>Join the mission to make humanity a multi-planetary species.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Why Join Us?</h2>
          <div className="benefits-grid">
            {benefits.map((b) => (
              <div key={b.title} className="benefit-card">
                <div className="benefit-icon">{b.icon}</div>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <h2 className="section-title">Open Positions</h2>
          <div className="jobs-list">
            {openings.map((job) => (
              <div key={job.id} className="job-card">
                <div className="job-info">
                  <h3>{job.title}</h3>
                  <div className="job-meta">
                    <span className="job-tag">{job.dept}</span>
                    <span className="job-tag">{job.location}</span>
                    <span className={`job-tag ${job.type === 'Internship' ? 'tag-intern' : 'tag-full'}`}>
                      {job.type}
                    </span>
                  </div>
                </div>
                <button className="btn btn-secondary btn-sm" onClick={() => applyFor(job)}>
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="apply-form">
        <div className="container form-container">
          {submitted ? (
            <div className="form-success">
              <div className="success-icon">🚀</div>
              <h3>Application Received!</h3>
              <p>
                Thank you for applying to Vision Space of Thrones. Our talent team will review your
                application and be in touch within 5–7 business days.
              </p>
              <button className="btn btn-primary" onClick={() => { setForm(emptyForm); setSubmitted(false) }}>
                Submit Another Application
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="career-form">
              <h2>Apply Now</h2>
              <p>Fill in the form below and take your first step toward the stars.</p>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="cr-firstName">First Name *</label>
                  <input
                    type="text" id="cr-firstName" name="firstName"
                    value={form.firstName} onChange={handleChange}
                    placeholder="Jon" autoComplete="given-name"
                    className={errors.firstName ? 'input-error' : ''}
                  />
                  {errors.firstName && <span className="error-msg">{errors.firstName}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="cr-lastName">Last Name *</label>
                  <input
                    type="text" id="cr-lastName" name="lastName"
                    value={form.lastName} onChange={handleChange}
                    placeholder="Snow" autoComplete="family-name"
                    className={errors.lastName ? 'input-error' : ''}
                  />
                  {errors.lastName && <span className="error-msg">{errors.lastName}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="cr-email">Email Address *</label>
                  <input
                    type="email" id="cr-email" name="email"
                    value={form.email} onChange={handleChange}
                    placeholder="jon@stark.com" autoComplete="email"
                    className={errors.email ? 'input-error' : ''}
                  />
                  {errors.email && <span className="error-msg">{errors.email}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="cr-phone">Phone Number</label>
                  <input
                    type="tel" id="cr-phone" name="phone"
                    value={form.phone} onChange={handleChange}
                    placeholder="+1 (555) 000-0000" autoComplete="tel"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="cr-position">Position Applying For *</label>
                  <input
                    type="text" id="cr-position" name="position"
                    value={form.position} onChange={handleChange}
                    placeholder="e.g. Senior Propulsion Engineer"
                    className={errors.position ? 'input-error' : ''}
                  />
                  {errors.position && <span className="error-msg">{errors.position}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="cr-department">Department</label>
                  <select id="cr-department" name="department" value={form.department} onChange={handleChange}>
                    <option value="">Select Department</option>
                    <option value="Engineering">Engineering</option>
                    <option value="Operations">Operations</option>
                    <option value="Science">Science &amp; Research</option>
                    <option value="Marketing">Marketing &amp; Comms</option>
                    <option value="Finance">Finance</option>
                    <option value="HR">Human Resources</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="cr-linkedin">LinkedIn Profile URL</label>
                <input
                  type="url" id="cr-linkedin" name="linkedin"
                  value={form.linkedin} onChange={handleChange}
                  placeholder="https://linkedin.com/in/yourprofile"
                />
              </div>

              <div className="form-group">
                <label htmlFor="cr-coverLetter">Cover Letter *</label>
                <textarea
                  id="cr-coverLetter" name="coverLetter"
                  value={form.coverLetter} onChange={handleChange}
                  rows={6}
                  placeholder="Tell us about yourself, your experience, and why you want to join Vision Space of Thrones..."
                  className={errors.coverLetter ? 'input-error' : ''}
                />
                {errors.coverLetter && <span className="error-msg">{errors.coverLetter}</span>}
              </div>

              <button type="submit" className="btn btn-primary btn-full">Submit Application</button>
            </form>
          )}
        </div>
      </section>

    </div>
  )
}

export default Careers
