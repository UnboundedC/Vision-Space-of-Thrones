import { Link } from 'react-router-dom'
import { StarField } from '../components/Illustrations.jsx'

function NotFound() {
  return (
    <div className="error-page">
      <StarField className="starfield-bg" count={150}/>
      <div className="error-content">
        <svg className="error-art" viewBox="0 0 200 180" fill="none" aria-label="Lost astronaut">
          <ellipse cx="100" cy="120" rx="38" ry="44" fill="#1e1e48" stroke="#3a3a70" strokeWidth="2"/>
          <circle cx="100" cy="72" r="34" fill="#111128" stroke="#c9a227" strokeWidth="2.5"/>
          <ellipse cx="95" cy="65" rx="20" ry="16" fill="rgba(74,144,217,0.12)" stroke="rgba(74,144,217,0.3)" strokeWidth="1"/>
          <text x="100" y="80" textAnchor="middle" fill="rgba(201,162,39,0.7)" fontSize="22" fontWeight="bold">?</text>
          <path d="M62 118 Q42 108 38 130 Q50 135 60 126Z" fill="#1e1e48" stroke="#3a3a70" strokeWidth="1.5"/>
          <path d="M138 118 Q158 108 162 130 Q150 135 140 126Z" fill="#1e1e48" stroke="#3a3a70" strokeWidth="1.5"/>
          <ellipse cx="36" cy="133" rx="10" ry="7" fill="rgba(201,162,39,0.4)" stroke="#c9a227" strokeWidth="1"/>
          <ellipse cx="164" cy="133" rx="10" ry="7" fill="rgba(201,162,39,0.4)" stroke="#c9a227" strokeWidth="1"/>
          <rect x="78" y="160" width="18" height="16" rx="6" fill="#1e1e48" stroke="#3a3a70" strokeWidth="1.5"/>
          <rect x="104" y="160" width="18" height="16" rx="6" fill="#1e1e48" stroke="#3a3a70" strokeWidth="1.5"/>
          <circle cx="100" cy="118" r="9" fill="rgba(201,162,39,0.15)" stroke="#c9a227" strokeWidth="1"/>
          <text x="100" y="122" textAnchor="middle" fill="#c9a227" fontSize="7" fontWeight="bold">VST</text>
          <circle cx="40" cy="55" r="2" fill="#c9a227" opacity="0.6"><animate attributeName="opacity" values="0.6;0.1;0.6" dur="2.1s" repeatCount="indefinite"/></circle>
          <circle cx="162" cy="48" r="1.5" fill="white" opacity="0.5"><animate attributeName="opacity" values="0.5;0.1;0.5" dur="1.7s" repeatCount="indefinite"/></circle>
          <circle cx="168" cy="90" r="2" fill="#4a90d9" opacity="0.5"><animate attributeName="opacity" values="0.5;0.1;0.5" dur="2.5s" repeatCount="indefinite"/></circle>
          <circle cx="30" cy="100" r="1.5" fill="white" opacity="0.4"><animate attributeName="opacity" values="0.4;0.1;0.4" dur="3s" repeatCount="indefinite"/></circle>
        </svg>
        <div className="error-code">404</div>
        <h1>Lost in the Stars</h1>
        <p>
          The page you're looking for has drifted beyond the known galaxy.
          Even our best navigation systems can't locate it.
        </p>
        <blockquote className="error-quote">
          "The night is dark and full of terrors — but this 404 error need not be one of them."
        </blockquote>
        <div className="error-buttons">
          <Link to="/" className="btn btn-primary">Return Home</Link>
          <Link to="/contact" className="btn btn-secondary">Contact Support</Link>
        </div>
      </div>
    </div>
  )
}

export default NotFound
