import { DragonHead, StarField } from '../components/Illustrations.jsx'

function About() {
  const leadership = [
    {
      name: 'Chandler Logan',
      title: 'Founder & CEO',
      initials: 'CL',
      bio: "Chandler Logan founded Vision Space of Thrones on the belief that humanity's future lies beyond Earth. A self-taught aerospace visionary, Chandler has personally overseen every Dragon Rocket launch, every Spark satellite deployment, and is the driving force behind the Mars colonisation programme.",
    },
  ]

  const values = [
    { icon: '⚔️', title: 'Courage', desc: 'We tackle the hardest problems in space exploration without hesitation.' },
    { icon: '🌟', title: 'Innovation', desc: 'Every mission pushes the boundaries of what technology can achieve.' },
    { icon: '🤝', title: 'Integrity', desc: 'We operate with the honour and transparency of the Stark household.' },
    { icon: '🌍', title: 'Purpose', desc: 'Everything we do serves the long-term survival of the human race.' },
  ]

  return (
    <div className="page">

      <section className="page-hero about-hero">
        <StarField className="starfield-bg" count={80}/>
        <div className="container about-hero-inner">
          <DragonHead className="about-dragon"/>
          <div>
            <h1>About Vision Space of Thrones</h1>
            <p>A company born of courage, forged in fire, and reaching for the stars.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-story">
            <h2>Our Story</h2>
            <p>
              Founded in 2026, Vision Space of Thrones was born from a singular belief: that humanity's
              greatest destiny lies beyond the confines of our world. Drawing inspiration from the
              courage of Westeros's greatest leaders, our founders set out to build a company that
              would make space exploration not just possible — but inevitable.
            </p>
            <p>
              From our first successful Dragon Rocket launch to the deployment of thousands of
              Spark satellites and the ongoing preparation for humanity's first sustained presence
              on Mars, Vision Space of Thrones has consistently pushed the boundaries of what
              is considered possible.
            </p>
            <p>
              Today, with offices in King's Landing, Winterfell, and Cape Canaveral, we are
              a team of over 10,000 engineers, scientists, and visionaries united by a common
              purpose: making humanity a multi-planetary civilisation.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <h2 className="section-title">Our Leadership</h2>
          <div className="leadership-grid">
            {leadership.map((leader) => (
              <div key={leader.name} className="leader-card">
                <div className="leader-avatar">{leader.initials}</div>
                <h3>{leader.name}</h3>
                <p className="leader-title">{leader.title}</p>
                <p className="leader-bio">{leader.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Our Values</h2>
          <div className="values-grid">
            {values.map((v) => (
              <div key={v.title} className="value-card">
                <div className="value-icon">{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <h2 className="section-title">Our Journey</h2>
          <div className="timeline">
            {[
              { year: '2026', title: 'Founded', desc: "Vision Space of Thrones is founded in King's Landing by Chandler Logan." },
              { year: 'Q2 2026', title: 'First Launch', desc: 'Dragon Rocket prototype achieves first successful orbital flight just months after founding.' },
              { year: 'Q3 2026', title: 'Spark Begins', desc: 'First 60 Spark satellites deployed; broadband beta begins across the network.' },
              { year: 'Q4 2026', title: 'Crewed Flight', desc: 'First crewed Dragon mission carries 4 astronauts to the International Space Station.' },
              { year: '2027', title: '1,000 Satellites', desc: 'Spark constellation reaches 1,000 active satellites, serving 500k subscribers.' },
              { year: '2028', title: 'Mars Prototype', desc: 'Prototype Mars transit vehicle completes Earth–Moon loop test mission.' },
              { year: '2029', title: 'Mars Mission', desc: 'First crewed Mars mission departs. Humanity becomes multi-planetary.' },
            ].map((item, i) => (
              <div key={item.year} className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`}>
                <div className="timeline-marker">
                  <span className="timeline-year">{item.year}</span>
                </div>
                <div className="timeline-content">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Organisation Structure</h2>
          <p style={{textAlign:'center', color:'var(--text-muted)', marginBottom:'2rem', fontSize:'0.95rem'}}>
            Vision Space of Thrones works with a network of specialist contractors and subsidiaries to deliver every mission.
          </p>
          <div className="org-chart-wrapper">
            <svg className="org-chart-svg" viewBox="0 0 760 400" fill="none" aria-label="Organisation structure">
              <defs>
                <linearGradient id="boxGold" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#e8c046"/>
                  <stop offset="100%" stopColor="#c9a227"/>
                </linearGradient>
              </defs>

              <rect x="280" y="10" width="200" height="64" rx="8" fill="url(#boxGold)" stroke="#c9a227" strokeWidth="1.5"/>
              <text x="380" y="36" textAnchor="middle" fill="#0a0a0a" fontSize="12" fontWeight="800">Vision Space of Thrones</text>
              <text x="380" y="54" textAnchor="middle" fill="#0a0a0a" fontSize="10">Chandler Logan — Founder &amp; CEO</text>

              <line x1="380" y1="74" x2="380" y2="115" stroke="#c9a227" strokeWidth="1.5" strokeDasharray="4 3"/>
              <line x1="80" y1="115" x2="680" y2="115" stroke="#c9a227" strokeWidth="1.5" strokeDasharray="4 3"/>

              <line x1="80" y1="115" x2="80" y2="148" stroke="#c9a227" strokeWidth="1.5" strokeDasharray="4 3"/>
              <rect x="5" y="148" width="150" height="56" rx="7" fill="#111128" stroke="#c9a227" strokeWidth="1.2"/>
              <text x="80" y="170" textAnchor="middle" fill="#c9a227" fontSize="10" fontWeight="700">Orion Propulsion Labs</text>
              <text x="80" y="185" textAnchor="middle" fill="#9090b0" fontSize="9">Subsidiary</text>
              <text x="80" y="197" textAnchor="middle" fill="#7070a0" fontSize="8.5">Rocket engines &amp; fuel systems</text>

              <line x1="230" y1="115" x2="230" y2="148" stroke="#4a4a70" strokeWidth="1.2" strokeDasharray="4 3"/>
              <rect x="155" y="148" width="150" height="56" rx="7" fill="#0e0e22" stroke="#4a4a70" strokeWidth="1.2"/>
              <text x="230" y="170" textAnchor="middle" fill="#8080c0" fontSize="10" fontWeight="700">AeroForge Inc.</text>
              <text x="230" y="185" textAnchor="middle" fill="#9090b0" fontSize="9">Contractor</text>
              <text x="230" y="197" textAnchor="middle" fill="#7070a0" fontSize="8.5">Airframe &amp; structural components</text>

              <line x1="380" y1="115" x2="380" y2="148" stroke="#c9a227" strokeWidth="1.5" strokeDasharray="4 3"/>
              <rect x="305" y="148" width="150" height="56" rx="7" fill="#111128" stroke="#c9a227" strokeWidth="1.2"/>
              <text x="380" y="170" textAnchor="middle" fill="#c9a227" fontSize="10" fontWeight="700">Nebula Avionics</text>
              <text x="380" y="185" textAnchor="middle" fill="#9090b0" fontSize="9">Subsidiary</text>
              <text x="380" y="197" textAnchor="middle" fill="#7070a0" fontSize="8.5">Flight computers &amp; guidance</text>

              <line x1="530" y1="115" x2="530" y2="148" stroke="#4a4a70" strokeWidth="1.2" strokeDasharray="4 3"/>
              <rect x="455" y="148" width="150" height="56" rx="7" fill="#0e0e22" stroke="#4a4a70" strokeWidth="1.2"/>
              <text x="530" y="170" textAnchor="middle" fill="#8080c0" fontSize="10" fontWeight="700">HorizonNet Systems</text>
              <text x="530" y="185" textAnchor="middle" fill="#9090b0" fontSize="9">Contractor</text>
              <text x="530" y="197" textAnchor="middle" fill="#7070a0" fontSize="8.5">Ground station &amp; comms network</text>

              <line x1="680" y1="115" x2="680" y2="148" stroke="#c9a227" strokeWidth="1.5" strokeDasharray="4 3"/>
              <rect x="605" y="148" width="150" height="56" rx="7" fill="#111128" stroke="#c9a227" strokeWidth="1.2"/>
              <text x="680" y="170" textAnchor="middle" fill="#c9a227" fontSize="10" fontWeight="700">RedDust Colonisation</text>
              <text x="680" y="185" textAnchor="middle" fill="#9090b0" fontSize="9">Subsidiary</text>
              <text x="680" y="197" textAnchor="middle" fill="#7070a0" fontSize="8.5">Mars habitat &amp; life support</text>

              <line x1="80" y1="204" x2="80" y2="270" stroke="#2a2a50" strokeWidth="1"/>
              <line x1="45" y1="270" x2="115" y2="270" stroke="#2a2a50" strokeWidth="1"/>
              <line x1="45" y1="270" x2="45" y2="288" stroke="#2a2a50" strokeWidth="1"/>
              <line x1="115" y1="270" x2="115" y2="288" stroke="#2a2a50" strokeWidth="1"/>
              <rect x="8" y="288" width="74" height="28" rx="5" fill="#0a0a1c" stroke="#222244" strokeWidth="1"/>
              <text x="45" y="306" textAnchor="middle" fill="#606090" fontSize="8.5">Merlin Engines</text>
              <rect x="78" y="288" width="74" height="28" rx="5" fill="#0a0a1c" stroke="#222244" strokeWidth="1"/>
              <text x="115" y="306" textAnchor="middle" fill="#606090" fontSize="8.5">Cryogenics</text>

              <line x1="380" y1="204" x2="380" y2="270" stroke="#2a2a50" strokeWidth="1"/>
              <line x1="340" y1="270" x2="420" y2="270" stroke="#2a2a50" strokeWidth="1"/>
              <line x1="340" y1="270" x2="340" y2="288" stroke="#2a2a50" strokeWidth="1"/>
              <line x1="420" y1="270" x2="420" y2="288" stroke="#2a2a50" strokeWidth="1"/>
              <rect x="303" y="288" width="74" height="28" rx="5" fill="#0a0a1c" stroke="#222244" strokeWidth="1"/>
              <text x="340" y="306" textAnchor="middle" fill="#606090" fontSize="8.5">Autopilot AI</text>
              <rect x="383" y="288" width="74" height="28" rx="5" fill="#0a0a1c" stroke="#222244" strokeWidth="1"/>
              <text x="420" y="306" textAnchor="middle" fill="#606090" fontSize="8.5">Sensor Arrays</text>

              <line x1="680" y1="204" x2="680" y2="270" stroke="#2a2a50" strokeWidth="1"/>
              <line x1="640" y1="270" x2="720" y2="270" stroke="#2a2a50" strokeWidth="1"/>
              <line x1="640" y1="270" x2="640" y2="288" stroke="#2a2a50" strokeWidth="1"/>
              <line x1="720" y1="270" x2="720" y2="288" stroke="#2a2a50" strokeWidth="1"/>
              <rect x="603" y="288" width="74" height="28" rx="5" fill="#0a0a1c" stroke="#222244" strokeWidth="1"/>
              <text x="640" y="306" textAnchor="middle" fill="#606090" fontSize="8.5">Habitat Modules</text>
              <rect x="683" y="288" width="74" height="28" rx="5" fill="#0a0a1c" stroke="#222244" strokeWidth="1"/>
              <text x="720" y="306" textAnchor="middle" fill="#606090" fontSize="8.5">ISRU Mining</text>

              <rect x="20" y="358" width="12" height="12" rx="2" fill="#111128" stroke="#c9a227" strokeWidth="1.2"/>
              <text x="38" y="369" fill="#9090b0" fontSize="9">Subsidiary</text>
              <rect x="110" y="358" width="12" height="12" rx="2" fill="#0e0e22" stroke="#4a4a70" strokeWidth="1.2"/>
              <text x="128" y="369" fill="#9090b0" fontSize="9">Contractor</text>
            </svg>
          </div>
        </div>
      </section>

    </div>
  )
}

export default About
