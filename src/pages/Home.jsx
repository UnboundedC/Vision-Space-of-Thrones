import { Link } from 'react-router-dom'
import { RocketIllustration, StarField, PlanetScene } from '../components/Illustrations.jsx'

function Home() {
  return (
    <div className="page home-page">

      <section className="hero">
        <StarField className="starfield-bg" count={120}/>
        <div className="hero-content">
          <div className="hero-layout">
            <div className="hero-text">
              <p className="hero-eyebrow">Est. 2026</p>
              <h1 className="hero-title">
                Where <span className="gold">Dragons</span><br/>Meet the <span className="gold">Stars</span>
              </h1>
              <p className="hero-subtitle">
                Vision Space of Thrones is pioneering the next frontier of space exploration,
                combining the courage of the Seven Kingdoms with the boundless potential of the cosmos.
              </p>
              <div className="hero-buttons">
                <Link to="/products" className="btn btn-primary">Our Products</Link>
                <Link to="/about" className="btn btn-secondary">Learn More</Link>
              </div>
            </div>
            <div className="hero-art">
              <RocketIllustration className="hero-rocket"/>
              <div className="rocket-glow"/>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">🚀</div>
              <h3>47</h3>
              <p>Successful Launches</p>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🛰️</div>
              <h3>2,400+</h3>
              <p>Satellites in Orbit</p>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🔴</div>
              <h3>12</h3>
              <p>Mars Missions Planned</p>
            </div>
            <div className="stat-card">
              <div className="stat-icon">👨‍🚀</div>
              <h3>10k+</h3>
              <p>Employees Worldwide</p>
            </div>
          </div>
        </div>
      </section>

      <div className="scene-banner">
        <PlanetScene className="scene-svg"/>
        <div className="scene-overlay">
          <p className="scene-quote">"The cosmos is within us — and so is dragon fire."</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Our Products &amp; Services</h2>
          <div className="cards-grid">
            <div className="card">
              <div className="card-art">
                <svg viewBox="0 0 80 80" fill="none">
                  <circle cx="40" cy="40" r="36" fill="rgba(201,162,39,0.08)" stroke="rgba(201,162,39,0.25)" strokeWidth="1.5"/>
                  <path d="M40 16 Q46 26 46 40 L34 40 Q34 26 40 16Z" fill="#c9a227"/>
                  <rect x="34" y="40" width="12" height="14" rx="1" fill="#b08820"/>
                  <path d="M34 44 L28 50 L34 50Z" fill="#c9a227"/>
                  <path d="M46 44 L52 50 L46 50Z" fill="#c9a227"/>
                  <ellipse cx="37" cy="36" rx="3" ry="3" fill="rgba(255,255,255,0.25)"/>
                  <ellipse cx="40" cy="56" rx="5" ry="3" fill="#ff6600" opacity="0.7">
                    <animate attributeName="ry" values="3;5;2;4;3" dur="0.5s" repeatCount="indefinite"/>
                  </ellipse>
                  <ellipse cx="40" cy="60" rx="3" ry="4" fill="#ffaa00" opacity="0.5">
                    <animate attributeName="ry" values="4;6;3;5;4" dur="0.4s" repeatCount="indefinite"/>
                  </ellipse>
                </svg>
              </div>
              <h3>Dragon Rocket</h3>
              <p>The most powerful reusable rocket ever built, carrying both crew and cargo to orbit and beyond.</p>
              <Link to="/products" className="card-link">Learn More →</Link>
            </div>
            <div className="card">
              <div className="card-art">
                <svg viewBox="0 0 80 80" fill="none">
                  <circle cx="40" cy="40" r="36" fill="rgba(74,144,217,0.08)" stroke="rgba(74,144,217,0.25)" strokeWidth="1.5"/>
                  <circle cx="40" cy="40" r="22" fill="none" stroke="rgba(74,144,217,0.35)" strokeWidth="1" strokeDasharray="3 2"/>
                  <rect x="35" y="35" width="10" height="10" rx="1" fill="#4a90d9"/>
                  <rect x="18" y="37" width="14" height="6" rx="1" fill="#2a6aaa"/>
                  <rect x="48" y="37" width="14" height="6" rx="1" fill="#2a6aaa"/>
                  <line x1="32" y1="40" x2="35" y2="40" stroke="#4a90d9" strokeWidth="1"/>
                  <line x1="45" y1="40" x2="48" y2="40" stroke="#4a90d9" strokeWidth="1"/>
                  <circle cx="40" cy="18" r="3.5" fill="#c9a227" opacity="0.9">
                    <animateTransform attributeName="transform" type="rotate" from="0 40 40" to="360 40 40" dur="6s" repeatCount="indefinite"/>
                  </circle>
                </svg>
              </div>
              <h3>Spark Satellite Internet</h3>
              <p>High-speed broadband from our constellation of low Earth orbit satellites.</p>
              <Link to="/products" className="card-link">Learn More →</Link>
            </div>
            <div className="card">
              <div className="card-art">
                <svg viewBox="0 0 80 80" fill="none">
                  <circle cx="40" cy="40" r="36" fill="rgba(200,80,50,0.08)" stroke="rgba(200,80,50,0.25)" strokeWidth="1.5"/>
                  <circle cx="18" cy="40" r="10" fill="#1a5a9a"/>
                  <circle cx="62" cy="40" r="12" fill="#c0582a"/>
                  <path d="M28 40 Q40 20 50 40" stroke="#c9a227" strokeWidth="1.5" strokeDasharray="3 2" fill="none"/>
                  <circle cx="39" cy="23" r="3" fill="#c9a227" opacity="0.9"/>
                </svg>
              </div>
              <h3>Traffic to Mars</h3>
              <p>A comprehensive transportation infrastructure making humanity a multi-planetary species.</p>
              <Link to="/products" className="card-link">Learn More →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <StarField className="starfield-bg" count={60}/>
        <div className="container cta-inner">
          <h2>Ready to Join the Mission?</h2>
          <p>Be part of humanity's greatest adventure. Explore careers at Vision Space of Thrones.</p>
          <div className="cta-buttons">
            <Link to="/careers" className="btn btn-primary">View Careers</Link>
            <Link to="/contact" className="btn btn-secondary">Contact Us</Link>
          </div>
        </div>
      </section>

    </div>
  )
}

export default Home
