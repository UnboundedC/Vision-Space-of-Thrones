import { Link } from 'react-router-dom'
import { StarField } from '../components/Illustrations.jsx'

function ServerError() {
  return (
    <div className="error-page">
      <StarField className="starfield-bg" count={150}/>
      <div className="error-content">
        <svg className="error-art" viewBox="0 0 180 200" fill="none" aria-label="Broken rocket">
          <g transform="translate(90,100) rotate(35)">
            <path d="M0 -80 Q18 -40 18 20 L-18 20 Q-18 -40 0 -80Z" fill="#1e1e48" stroke="#3a3a70" strokeWidth="2"/>
            <path d="M0 -88 Q10 -60 10 -50 L-10 -50 Q-10 -60 0 -88Z" fill="#c9a227"/>
            <circle cx="0" cy="-30" r="12" fill="#0a1628" stroke="#e05454" strokeWidth="2"/>
            <line x1="-4" y1="-38" x2="6" y2="-22" stroke="#e05454" strokeWidth="1.5"/>
            <line x1="6" y1="-38" x2="-2" y2="-26" stroke="#e05454" strokeWidth="1"/>
            <path d="M-18 10 L-30 30 L-18 22Z" fill="#c9a227" opacity="0.7"/>
            <path d="M18 10 L30 30 L18 22Z" fill="#c9a227" opacity="0.7"/>
            <circle cx="0" cy="26" r="14" fill="rgba(255,80,0,0.2)" stroke="rgba(255,100,0,0.6)" strokeWidth="1.5"/>
            <circle cx="0" cy="26" r="8" fill="rgba(255,160,0,0.3)"/>
          </g>
          <text x="35" y="60" fill="#c9a227" fontSize="12" opacity="0.7" transform="rotate(-20 35 60)">⚙</text>
          <text x="140" y="80" fill="#9090b0" fontSize="10" opacity="0.6" transform="rotate(15 140 80)">⚙</text>
          <text x="25" y="130" fill="#e05454" fontSize="8" opacity="0.5" transform="rotate(-10 25 130)">⚠</text>
          <text x="148" y="140" fill="#e05454" fontSize="10" opacity="0.6" transform="rotate(20 148 140)">⚠</text>
          <path d="M100 115 Q115 100 110 85 Q125 75 120 60" stroke="rgba(150,150,150,0.3)" strokeWidth="4" strokeLinecap="round" fill="none"/>
          <path d="M95 120 Q105 105 100 90" stroke="rgba(150,150,150,0.2)" strokeWidth="3" strokeLinecap="round" fill="none"/>
        </svg>
        <div className="error-code">500</div>
        <h1>Houston, We Have a Problem</h1>
        <p>
          Our servers have encountered an unexpected error. Our engineering team has been
          alerted and is working to resolve the issue.
        </p>
        <blockquote className="error-quote">
          "Even the mightiest dragon occasionally needs to land and regroup."
        </blockquote>
        <div className="error-actions">
          <p>You can try:</p>
          <ul>
            <li>Refreshing the page</li>
            <li>Clearing your browser cache</li>
            <li>Coming back in a few minutes</li>
          </ul>
        </div>
        <div className="error-buttons">
          <button className="btn btn-primary" onClick={() => window.location.reload()}>
            Try Again
          </button>
          <Link to="/" className="btn btn-secondary">Return Home</Link>
          <Link to="/contact" className="btn btn-outline">Contact Support</Link>
        </div>
      </div>
    </div>
  )
}

export default ServerError
