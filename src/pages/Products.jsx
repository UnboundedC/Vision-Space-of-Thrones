import { RocketIllustration, SatelliteIllustration, MarsIllustration, OrbitDiagram, StarField } from '../components/Illustrations.jsx'

function Products() {
  return (
    <div className="page">

      <section className="page-hero products-hero">
        <StarField className="starfield-bg" count={90}/>
        <div className="container">
          <h1>Products &amp; Services</h1>
          <p>Three platforms. One mission: making humanity a spacefaring civilisation.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">

          <div className="product-block">
            <div className="product-visual">
              <RocketIllustration className="product-svg"/>
            </div>
            <div className="product-details">
              <p className="product-tagline">Flagship Launch Vehicle</p>
              <h2>Dragon Rocket</h2>
              <p className="product-description">
                The Dragon Rocket is Vision Space of Thrones' flagship launch vehicle — the most powerful
                fully reusable rocket ever engineered. Inspired by the fire-breathing dragons of Valyrian
                legend, this behemoth stands 120 metres tall and carries over 150 tonnes to low Earth orbit.
              </p>
              <ul className="product-features">
                <li><span className="check">✓</span> Fully reusable first and second stages</li>
                <li><span className="check">✓</span> 150-tonne payload capacity to LEO</li>
                <li><span className="check">✓</span> Crew-rated for up to 7 astronauts</li>
                <li><span className="check">✓</span> Rapid turnaround: re-launch within 24 hours</li>
                <li><span className="check">✓</span> Zero-emission liquid oxygen &amp; methane propellant</li>
              </ul>
              <div className="product-highlight">From $62M per launch</div>
            </div>
          </div>

          <div className="diagram-block">
            <h3 className="diagram-title">Rocket Architecture</h3>
            <svg className="diagram-svg" viewBox="0 0 640 140" fill="none" aria-label="Dragon Rocket architecture diagram">
              <rect x="20" y="20" width="160" height="100" rx="8" fill="#111128" stroke="#c9a227" strokeWidth="1.5"/>
              <text x="100" y="45" textAnchor="middle" fill="#c9a227" fontSize="11" fontWeight="bold">STAGE 2</text>
              <text x="100" y="62" textAnchor="middle" fill="#9090b0" fontSize="9">Payload Fairing</text>
              <text x="100" y="76" textAnchor="middle" fill="#9090b0" fontSize="9">Crew Capsule</text>
              <text x="100" y="90" textAnchor="middle" fill="#9090b0" fontSize="9">1x Vacuum Engine</text>
              <text x="100" y="104" textAnchor="middle" fill="#9090b0" fontSize="9">Reusable</text>

              <path d="M185 70 L210 70" stroke="#c9a227" strokeWidth="1.5" markerEnd="url(#arr)"/>
              <text x="197" y="65" textAnchor="middle" fill="#7070a0" fontSize="8">sep</text>

              <rect x="215" y="20" width="160" height="100" rx="8" fill="#111128" stroke="#c9a227" strokeWidth="1.5"/>
              <text x="295" y="45" textAnchor="middle" fill="#c9a227" fontSize="11" fontWeight="bold">STAGE 1 (BOOSTER)</text>
              <text x="295" y="62" textAnchor="middle" fill="#9090b0" fontSize="9">9x Raptor Engines</text>
              <text x="295" y="76" textAnchor="middle" fill="#9090b0" fontSize="9">Grid Fins</text>
              <text x="295" y="90" textAnchor="middle" fill="#9090b0" fontSize="9">Landing Legs</text>
              <text x="295" y="104" textAnchor="middle" fill="#9090b0" fontSize="9">Fully Reusable</text>

              <path d="M380 70 L405 70" stroke="#c9a227" strokeWidth="1.5" markerEnd="url(#arr)"/>

              <rect x="410" y="20" width="130" height="100" rx="8" fill="#111128" stroke="#4a90d9" strokeWidth="1.5"/>
              <text x="475" y="45" textAnchor="middle" fill="#4a90d9" fontSize="11" fontWeight="bold">PAYLOAD</text>
              <text x="475" y="62" textAnchor="middle" fill="#9090b0" fontSize="9">Satellites</text>
              <text x="475" y="76" textAnchor="middle" fill="#9090b0" fontSize="9">Crew / Cargo</text>
              <text x="475" y="90" textAnchor="middle" fill="#9090b0" fontSize="9">Up to 150t LEO</text>

              <line x1="555" y1="20" x2="610" y2="20" stroke="#3a3a60" strokeWidth="1"/>
              <line x1="555" y1="120" x2="610" y2="120" stroke="#3a3a60" strokeWidth="1"/>
              <line x1="600" y1="22" x2="600" y2="118" stroke="#c9a227" strokeWidth="1" markerEnd="url(#arrS)" markerStart="url(#arrS)"/>
              <text x="620" y="75" textAnchor="middle" fill="#c9a227" fontSize="9" transform="rotate(90 620 75)">120m</text>

              <defs>
                <marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                  <path d="M0 0 L6 3 L0 6Z" fill="#c9a227"/>
                </marker>
                <marker id="arrS" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
                  <path d="M0 0 L6 3 L0 6Z" fill="#c9a227"/>
                </marker>
              </defs>
            </svg>
          </div>

          <div className="product-divider"/>

          <div className="product-block reverse">
            <div className="product-visual">
              <SatelliteIllustration className="product-svg"/>
            </div>
            <div className="product-details">
              <p className="product-tagline">Global Broadband Network</p>
              <h2>Spark Satellite Internet</h2>
              <p className="product-description">
                Spark is our global broadband service powered by over 2,400 low Earth orbit satellites.
                Wherever you are — from the Eyrie to beyond the Wall — Spark delivers fast, reliable
                internet with latency as low as 20ms.
              </p>
              <ul className="product-features">
                <li><span className="check">✓</span> Speeds up to 500 Mbps download</li>
                <li><span className="check">✓</span> Latency as low as 20ms</li>
                <li><span className="check">✓</span> Available in 60+ countries</li>
                <li><span className="check">✓</span> Self-installing terminal kit</li>
                <li><span className="check">✓</span> Designed for homes, businesses &amp; maritime</li>
              </ul>
              <div className="product-highlight">From $120/month</div>
            </div>
          </div>

          <div className="diagram-block">
            <h3 className="diagram-title">Global Satellite Coverage Network</h3>
            <OrbitDiagram className="diagram-svg diagram-orbit"/>
          </div>

          <div className="product-divider"/>

          <div className="product-block">
            <div className="product-visual">
              <MarsIllustration className="product-svg"/>
            </div>
            <div className="product-details">
              <p className="product-tagline">Interplanetary Transportation</p>
              <h2>Traffic to Mars</h2>
              <p className="product-description">
                Traffic to Mars is our most ambitious undertaking: a complete end-to-end transportation
                system for regular crewed missions to the Red Planet. We are building the infrastructure
                for a self-sustaining city on Mars by 2040.
              </p>
              <ul className="product-features">
                <li><span className="check">✓</span> Carries up to 100 passengers per mission</li>
                <li><span className="check">✓</span> 7-month Earth–Mars transit time</li>
                <li><span className="check">✓</span> Pressurised crew quarters &amp; life support</li>
                <li><span className="check">✓</span> Reusable spacecraft for return journeys</li>
                <li><span className="check">✓</span> Launch windows every 26 months</li>
              </ul>
              <div className="product-highlight">Passenger tickets available 2035</div>
            </div>
          </div>

          <div className="diagram-block">
            <h3 className="diagram-title">Mars Mission Roadmap</h3>
            <svg className="diagram-svg" viewBox="0 0 680 100" fill="none" aria-label="Mars mission roadmap">
              <line x1="40" y1="50" x2="640" y2="50" stroke="#c9a227" strokeWidth="2"/>
              {[
                { x: 40,  label: 'Launch', sub: 'Day 0', color: '#4a90d9' },
                { x: 160, label: 'Trans-Mars', sub: 'Day 30', color: '#c9a227' },
                { x: 280, label: 'Mid-Course', sub: 'Day 105', color: '#c9a227' },
                { x: 400, label: 'Mars Approach', sub: 'Day 180', color: '#e8a027' },
                { x: 520, label: 'Aerobraking', sub: 'Day 205', color: '#e05454' },
                { x: 640, label: 'Landing', sub: 'Day 210', color: '#c0582a' },
              ].map((m) => (
                <g key={m.x}>
                  <circle cx={m.x} cy="50" r="8" fill={m.color} stroke="#05050f" strokeWidth="2"/>
                  <line x1={m.x} y1={42} x2={m.x} y2={18} stroke={m.color} strokeWidth="1" opacity="0.6"/>
                  <text x={m.x} y="15" textAnchor="middle" fill={m.color} fontSize="9" fontWeight="bold">{m.label}</text>
                  <text x={m.x} y="74" textAnchor="middle" fill="#7070a0" fontSize="8">{m.sub}</text>
                </g>
              ))}
            </svg>
          </div>

        </div>
      </section>

    </div>
  )
}

export default Products
