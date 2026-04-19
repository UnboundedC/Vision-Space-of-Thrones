export function RocketIllustration({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 200 340" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Dragon Rocket illustration">
      <ellipse cx="100" cy="310" rx="18" ry="30" fill="url(#flame3)" opacity="0.6">
        <animate attributeName="ry" values="30;38;26;34;30" dur="0.6s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.6;0.9;0.5;0.8;0.6" dur="0.6s" repeatCount="indefinite"/>
      </ellipse>
      <ellipse cx="84" cy="302" rx="10" ry="20" fill="url(#flame2)" opacity="0.5">
        <animate attributeName="ry" values="20;26;16;22;20" dur="0.5s" repeatCount="indefinite"/>
      </ellipse>
      <ellipse cx="116" cy="302" rx="10" ry="20" fill="url(#flame2)" opacity="0.5">
        <animate attributeName="ry" values="20;24;18;26;20" dur="0.7s" repeatCount="indefinite"/>
      </ellipse>

      <rect x="80" y="272" width="18" height="22" rx="3" fill="#2a2a50"/>
      <rect x="102" y="272" width="18" height="22" rx="3" fill="#2a2a50"/>
      <rect x="87" y="274" width="12" height="18" rx="2" fill="#1a1a38"/>
      <rect x="109" y="274" width="12" height="18" rx="2" fill="#1a1a38"/>

      <path d="M70 270 L70 140 Q70 80 100 20 Q130 80 130 140 L130 270 Z" fill="url(#bodyGrad)"/>
      <path d="M78 260 L78 145 Q78 90 100 38 Q102 90 102 145 L102 260 Z" fill="url(#bodyHighlight)" opacity="0.25"/>

      <path d="M100 10 Q115 40 120 70 L80 70 Q85 40 100 10 Z" fill="url(#noseGrad)"/>
      <circle cx="100" cy="30" r="5" fill="rgba(255,255,255,0.4)"/>

      <circle cx="100" cy="110" r="14" fill="#0a1628" stroke="#c9a227" strokeWidth="2.5"/>
      <circle cx="100" cy="110" r="9" fill="#0d2040"/>
      <circle cx="96" cy="106" r="3" fill="rgba(255,255,255,0.3)"/>
      <circle cx="100" cy="150" r="9" fill="#0a1628" stroke="#c9a227" strokeWidth="2"/>
      <circle cx="100" cy="150" r="6" fill="#0d2040"/>

      <path d="M70 260 L45 290 L70 280 Z" fill="url(#finGrad)"/>
      <path d="M130 260 L155 290 L130 280 Z" fill="url(#finGrad)"/>

      <rect x="70" y="195" width="60" height="8" fill="url(#stripeGrad)" opacity="0.7"/>
      <rect x="70" y="215" width="60" height="4" fill="#c9a227" opacity="0.5"/>

      <path d="M92 230 L100 225 L108 230 L108 244 Q100 248 92 244 Z" fill="#c9a227" opacity="0.8"/>
      <text x="100" y="241" textAnchor="middle" fontSize="8" fill="#0a0a0a" fontWeight="bold">VST</text>

      <defs>
        <linearGradient id="bodyGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1e1e48"/>
          <stop offset="40%" stopColor="#2e2e6a"/>
          <stop offset="100%" stopColor="#1a1a40"/>
        </linearGradient>
        <linearGradient id="bodyHighlight" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="white" stopOpacity="0"/>
          <stop offset="50%" stopColor="white" stopOpacity="1"/>
          <stop offset="100%" stopColor="white" stopOpacity="0"/>
        </linearGradient>
        <linearGradient id="noseGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#c9a227"/>
          <stop offset="100%" stopColor="#e8c046"/>
        </linearGradient>
        <linearGradient id="finGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c9a227"/>
          <stop offset="100%" stopColor="#7a5c0e"/>
        </linearGradient>
        <linearGradient id="stripeGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="transparent"/>
          <stop offset="20%" stopColor="#c9a227"/>
          <stop offset="80%" stopColor="#c9a227"/>
          <stop offset="100%" stopColor="transparent"/>
        </linearGradient>
        <linearGradient id="flame3" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff7aa"/>
          <stop offset="40%" stopColor="#ff9900"/>
          <stop offset="100%" stopColor="#ff4400" stopOpacity="0"/>
        </linearGradient>
        <linearGradient id="flame2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffcc44"/>
          <stop offset="100%" stopColor="#ff6600" stopOpacity="0"/>
        </linearGradient>
      </defs>
    </svg>
  )
}

export function SatelliteIllustration({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 320 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Spark satellite in orbit">
      <circle cx="50" cy="170" r="55" fill="url(#earthGrad)"/>
      <ellipse cx="44" cy="148" rx="12" ry="8" fill="rgba(34,139,34,0.7)" transform="rotate(-20 44 148)"/>
      <ellipse cx="60" cy="162" rx="18" ry="7" fill="rgba(34,139,34,0.6)" transform="rotate(10 60 162)"/>
      <circle cx="50" cy="170" r="55" fill="none" stroke="rgba(100,180,255,0.4)" strokeWidth="1.5"/>
      <circle cx="50" cy="170" r="60" fill="none" stroke="rgba(100,200,255,0.2)" strokeWidth="4"/>

      <ellipse cx="160" cy="140" rx="150" ry="90" fill="none" stroke="rgba(201,162,39,0.25)" strokeWidth="1.5" strokeDasharray="6 4"/>

      <ellipse cx="210" cy="75" rx="20" ry="20" fill="none" stroke="rgba(201,162,39,0.3)" strokeWidth="1">
        <animate attributeName="rx" values="0;28;0" dur="2s" repeatCount="indefinite"/>
        <animate attributeName="ry" values="0;28;0" dur="2s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="1;0;1" dur="2s" repeatCount="indefinite"/>
      </ellipse>
      <ellipse cx="210" cy="75" rx="14" ry="14" fill="none" stroke="rgba(201,162,39,0.5)" strokeWidth="1">
        <animate attributeName="rx" values="0;20;0" dur="2s" begin="0.4s" repeatCount="indefinite"/>
        <animate attributeName="ry" values="0;20;0" dur="2s" begin="0.4s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="1;0;1" dur="2s" begin="0.4s" repeatCount="indefinite"/>
      </ellipse>

      <rect x="192" y="62" width="36" height="26" rx="4" fill="url(#satBody)"/>
      <rect x="196" y="66" width="28" height="18" rx="2" fill="#0a1628"/>
      <line x1="210" y1="62" x2="210" y2="48" stroke="#c9a227" strokeWidth="2"/>
      <circle cx="210" cy="46" r="4" fill="#c9a227"/>
      <rect x="152" y="68" width="36" height="16" rx="3" fill="url(#solarPanel)"/>
      <rect x="156" y="70" width="28" height="12" fill="url(#solarCells)"/>
      <rect x="232" y="68" width="36" height="16" rx="3" fill="url(#solarPanel)"/>
      <rect x="236" y="70" width="28" height="12" fill="url(#solarCells)"/>
      <rect x="188" y="73" width="4" height="6" fill="#888"/>
      <rect x="228" y="73" width="4" height="6" fill="#888"/>

      <line x1="205" y1="88" x2="90" y2="145" stroke="rgba(201,162,39,0.3)" strokeWidth="1" strokeDasharray="4 3"/>

      <defs>
        <radialGradient id="earthGrad" cx="35%" cy="35%">
          <stop offset="0%" stopColor="#1a6bb5"/>
          <stop offset="60%" stopColor="#0a4a8a"/>
          <stop offset="100%" stopColor="#03244d"/>
        </radialGradient>
        <linearGradient id="satBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3a3a70"/>
          <stop offset="100%" stopColor="#1e1e48"/>
        </linearGradient>
        <linearGradient id="solarPanel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a2a50"/>
          <stop offset="100%" stopColor="#0d1830"/>
        </linearGradient>
        <linearGradient id="solarCells" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1a3a6a"/>
          <stop offset="50%" stopColor="#0d2a50"/>
          <stop offset="100%" stopColor="#1a3a6a"/>
        </linearGradient>
      </defs>
    </svg>
  )
}

export function MarsIllustration({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 320 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Mars mission trajectory diagram">
      <circle cx="44" cy="110" r="32" fill="url(#earthGrad2)"/>
      <ellipse cx="38" cy="96" rx="8" ry="5" fill="rgba(34,139,34,0.7)" transform="rotate(-20 38 96)"/>
      <circle cx="44" cy="110" r="36" fill="none" stroke="rgba(100,200,255,0.2)" strokeWidth="3"/>
      <text x="44" y="152" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="10">Earth</text>

      <circle cx="272" cy="110" r="28" fill="url(#marsGrad)"/>
      <ellipse cx="264" cy="104" rx="10" ry="6" fill="rgba(180,80,40,0.5)" transform="rotate(-15 264 104)"/>
      <ellipse cx="280" cy="118" rx="14" ry="5" fill="rgba(160,60,30,0.4)" transform="rotate(10 280 118)"/>
      <ellipse cx="272" cy="84" rx="10" ry="4" fill="rgba(255,255,255,0.5)"/>
      <circle cx="272" cy="110" r="30" fill="none" stroke="rgba(200,100,50,0.3)" strokeWidth="3"/>
      <text x="272" y="148" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="10">Mars</text>

      <path d="M 76 110 Q 160 10 240 110" stroke="url(#trajectoryGrad)" strokeWidth="2.5" strokeDasharray="8 4" fill="none"/>

      <g transform="translate(158,44) rotate(20)">
        <rect x="-8" y="-16" width="16" height="28" rx="8" fill="#2e2e6a"/>
        <path d="M0 -20 Q6 -8 6 -4 L-6 -4 Q-6 -8 0 -20Z" fill="#c9a227"/>
        <rect x="-12" y="8" width="6" height="10" rx="2" fill="#1a1a40"/>
        <rect x="6" y="8" width="6" height="10" rx="2" fill="#1a1a40"/>
        <ellipse cx="0" cy="14" rx="5" ry="8" fill="url(#miniFlame)" opacity="0.8">
          <animate attributeName="ry" values="8;11;7;9;8" dur="0.5s" repeatCount="indefinite"/>
        </ellipse>
      </g>

      <text x="160" y="130" textAnchor="middle" fill="rgba(201,162,39,0.7)" fontSize="9">~225 million km</text>
      <text x="160" y="143" textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="8">~7 month transit</text>

      {[0.25, 0.5, 0.75].map((t, i) => {
        const x = 76 + t * (240 - 76)
        const y = 110 - Math.sin(t * Math.PI) * 100
        return <circle key={i} cx={x} cy={y} r="3" fill="#c9a227" opacity="0.6"/>
      })}

      <defs>
        <radialGradient id="earthGrad2" cx="35%" cy="35%">
          <stop offset="0%" stopColor="#1a6bb5"/>
          <stop offset="100%" stopColor="#03244d"/>
        </radialGradient>
        <radialGradient id="marsGrad" cx="35%" cy="35%">
          <stop offset="0%" stopColor="#c0582a"/>
          <stop offset="60%" stopColor="#8a3318"/>
          <stop offset="100%" stopColor="#5a1e08"/>
        </radialGradient>
        <linearGradient id="trajectoryGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#4a90d9"/>
          <stop offset="50%" stopColor="#c9a227"/>
          <stop offset="100%" stopColor="#e05454"/>
        </linearGradient>
        <linearGradient id="miniFlame" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffcc44"/>
          <stop offset="100%" stopColor="#ff4400" stopOpacity="0"/>
        </linearGradient>
      </defs>
    </svg>
  )
}

export function OrbitDiagram({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Satellite orbit network diagram">
      <circle cx="150" cy="150" r="40" fill="url(#earthGrad3)"/>
      <ellipse cx="142" cy="134" rx="10" ry="7" fill="rgba(34,139,34,0.7)" transform="rotate(-20 142 134)"/>
      <ellipse cx="158" cy="156" rx="14" ry="6" fill="rgba(34,139,34,0.6)" transform="rotate(10 158 156)"/>
      <circle cx="150" cy="150" r="44" fill="none" stroke="rgba(100,200,255,0.3)" strokeWidth="2"/>

      <circle cx="150" cy="150" r="80" fill="none" stroke="rgba(201,162,39,0.2)" strokeWidth="1.5" strokeDasharray="5 3"/>
      <circle cx="150" cy="150" r="110" fill="none" stroke="rgba(100,180,255,0.15)" strokeWidth="1" strokeDasharray="3 5"/>

      {[0, 90, 180, 270].map((deg, i) => {
        const r = 80
        const rad = (deg * Math.PI) / 180
        const x = 150 + r * Math.cos(rad)
        const y = 150 + r * Math.sin(rad)
        return (
          <g key={i} transform={`translate(${x},${y})`}>
            <rect x="-9" y="-5" width="18" height="10" rx="2" fill="#2e2e6a"/>
            <rect x="-14" y="-3" width="10" height="6" rx="1" fill="url(#solarSmall)"/>
            <rect x="4" y="-3" width="10" height="6" rx="1" fill="url(#solarSmall)"/>
            <circle cx="0" cy="0" r="2.5" fill="#c9a227" opacity="0.8">
              <animate attributeName="opacity" values="0.8;0.3;0.8" dur={`${1.5 + i * 0.3}s`} repeatCount="indefinite"/>
            </circle>
          </g>
        )
      })}

      {[45, 135, 225, 315].map((deg, i) => {
        const r = 110
        const rad = (deg * Math.PI) / 180
        const x = 150 + r * Math.cos(rad)
        const y = 150 + r * Math.sin(rad)
        return (
          <g key={i} transform={`translate(${x},${y})`}>
            <rect x="-6" y="-3" width="12" height="7" rx="2" fill="#1e2e50"/>
            <rect x="-10" y="-2" width="7" height="5" rx="1" fill="url(#solarSmall)"/>
            <rect x="3" y="-2" width="7" height="5" rx="1" fill="url(#solarSmall)"/>
          </g>
        )
      })}

      {[0, 90, 180, 270].map((deg, i) => {
        const r = 80
        const rad = (deg * Math.PI) / 180
        return (
          <line key={i}
            x1="150" y1="150"
            x2={150 + r * Math.cos(rad)}
            y2={150 + r * Math.sin(rad)}
            stroke="rgba(201,162,39,0.2)" strokeWidth="1" strokeDasharray="3 3"
          />
        )
      })}

      <text x="150" y="270" textAnchor="middle" fill="rgba(201,162,39,0.6)" fontSize="9">2,400+ satellites in orbit</text>

      <defs>
        <radialGradient id="earthGrad3" cx="35%" cy="35%">
          <stop offset="0%" stopColor="#1a6bb5"/>
          <stop offset="100%" stopColor="#03244d"/>
        </radialGradient>
        <linearGradient id="solarSmall" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1a3a6a"/>
          <stop offset="100%" stopColor="#0d2a50"/>
        </linearGradient>
      </defs>
    </svg>
  )
}

export function StarField({ count = 80, className = '' }) {
  const stars = Array.from({ length: count }, (_, i) => ({
    id: i,
    cx: Math.round(Math.random() * 1000) / 10,
    cy: Math.round(Math.random() * 1000) / 10,
    r: Math.random() < 0.15 ? 1.5 : Math.random() < 0.4 ? 1 : 0.6,
    dur: (1.5 + Math.random() * 3).toFixed(1),
    delay: (Math.random() * 3).toFixed(1),
  }))
  return (
    <svg className={className} viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {stars.map((s) => (
        <circle key={s.id} cx={s.cx} cy={s.cy} r={s.r} fill="white">
          <animate attributeName="opacity" values="0.8;0.2;0.8" dur={`${s.dur}s`} begin={`${s.delay}s`} repeatCount="indefinite"/>
        </circle>
      ))}
    </svg>
  )
}

export function DragonHead({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 200 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Dragon emblem">
      <path d="M100 160 Q60 140 50 100 Q40 60 70 40 Q85 30 100 32 Q115 30 130 40 Q160 60 150 100 Q140 140 100 160Z" fill="url(#dragonBody)"/>
      <path d="M70 70 Q30 50 20 20 Q35 45 55 55 Q40 35 45 15 Q58 42 65 60Z" fill="url(#wingL)" opacity="0.9"/>
      <path d="M130 70 Q170 50 180 20 Q165 45 145 55 Q160 35 155 15 Q142 42 135 60Z" fill="url(#wingR)" opacity="0.9"/>
      <path d="M88 38 L84 20 L94 36Z" fill="#c9a227"/>
      <path d="M100 32 L100 14 L106 31Z" fill="#c9a227"/>
      <path d="M112 38 L116 20 L106 36Z" fill="#c9a227"/>
      <ellipse cx="82" cy="72" rx="10" ry="8" fill="#1a1a10"/>
      <ellipse cx="118" cy="72" rx="10" ry="8" fill="#1a1a10"/>
      <ellipse cx="82" cy="72" rx="6" ry="7" fill="#c9a227"/>
      <ellipse cx="118" cy="72" rx="6" ry="7" fill="#c9a227"/>
      <ellipse cx="82" cy="72" rx="3" ry="6" fill="#0a0a0a"/>
      <ellipse cx="118" cy="72" rx="3" ry="6" fill="#0a0a0a"/>
      <circle cx="84" cy="70" r="1.5" fill="white" opacity="0.6"/>
      <circle cx="120" cy="70" r="1.5" fill="white" opacity="0.6"/>
      <ellipse cx="94" cy="105" rx="5" ry="3" fill="rgba(0,0,0,0.4)" transform="rotate(-15 94 105)"/>
      <ellipse cx="106" cy="105" rx="5" ry="3" fill="rgba(0,0,0,0.4)" transform="rotate(15 106 105)"/>
      <path d="M80 125 Q70 140 55 150 Q75 135 80 140 Q70 155 60 165 Q82 148 85 145 Q78 160 80 170" stroke="url(#fireGrad)" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.8"/>
      <path d="M120 125 Q130 140 145 150 Q125 135 120 140 Q130 155 140 165 Q118 148 115 145 Q122 160 120 170" stroke="url(#fireGrad)" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.8"/>
      <path d="M90 90 Q100 85 110 90 Q100 82 90 90Z" fill="rgba(255,200,50,0.2)"/>
      <path d="M85 105 Q100 98 115 105 Q100 96 85 105Z" fill="rgba(255,200,50,0.2)"/>
      <path d="M78 50 Q65 30 70 18 Q76 32 80 48Z" fill="url(#hornGrad)"/>
      <path d="M122 50 Q135 30 130 18 Q124 32 120 48Z" fill="url(#hornGrad)"/>
      <defs>
        <linearGradient id="dragonBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4a2800"/>
          <stop offset="50%" stopColor="#7a3c00"/>
          <stop offset="100%" stopColor="#3a1800"/>
        </linearGradient>
        <linearGradient id="wingL" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6a3400"/>
          <stop offset="100%" stopColor="#3a1800"/>
        </linearGradient>
        <linearGradient id="wingR" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6a3400"/>
          <stop offset="100%" stopColor="#3a1800"/>
        </linearGradient>
        <linearGradient id="hornGrad" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#c9a227"/>
          <stop offset="100%" stopColor="#7a6010"/>
        </linearGradient>
        <linearGradient id="fireGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff9900"/>
          <stop offset="100%" stopColor="#ff4400" stopOpacity="0"/>
        </linearGradient>
      </defs>
    </svg>
  )
}

export function PlanetScene({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 400 260" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Space scene with planets">
      {[
        [30,20],[80,50],[120,15],[200,35],[280,20],[340,55],[380,30],
        [50,80],[160,75],[250,60],[310,90],[60,130],[150,120],[370,110],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={Math.random() < 0.3 ? 1.5 : 0.8} fill="white" opacity={0.4 + Math.random() * 0.4}>
          <animate attributeName="opacity" values="0.7;0.2;0.7" dur={`${2 + i * 0.4}s`} repeatCount="indefinite"/>
        </circle>
      ))}

      <circle cx="310" cy="130" r="70" fill="url(#bigPlanet)"/>
      <ellipse cx="310" cy="110" rx="36" ry="14" fill="rgba(180,130,60,0.4)" transform="rotate(-8 310 110)"/>
      <ellipse cx="310" cy="130" rx="36" ry="14" fill="rgba(160,100,40,0.3)" transform="rotate(5 310 130)"/>
      <ellipse cx="310" cy="130" rx="105" ry="22" fill="none" stroke="rgba(201,162,39,0.35)" strokeWidth="8"/>
      <ellipse cx="310" cy="130" rx="105" ry="22" fill="none" stroke="rgba(201,162,39,0.15)" strokeWidth="14"/>

      <circle cx="210" cy="72" r="16" fill="url(#moonGrad)"/>
      <circle cx="206" cy="67" r="4" fill="rgba(0,0,0,0.2)"/>
      <circle cx="216" cy="77" r="3" fill="rgba(0,0,0,0.15)"/>

      <ellipse cx="80" cy="55" rx="6" ry="3" fill="white" opacity="0.9" transform="rotate(-30 80 55)"/>
      <path d="M76 58 Q50 75 20 85" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.3"/>
      <path d="M77 57 Q55 70 30 78" stroke="white" strokeWidth="1" strokeLinecap="round" opacity="0.2"/>

      <defs>
        <radialGradient id="bigPlanet" cx="35%" cy="30%">
          <stop offset="0%" stopColor="#c9823a"/>
          <stop offset="40%" stopColor="#8a4a18"/>
          <stop offset="100%" stopColor="#4a2008"/>
        </radialGradient>
        <radialGradient id="moonGrad" cx="35%" cy="35%">
          <stop offset="0%" stopColor="#b0a090"/>
          <stop offset="100%" stopColor="#5a5040"/>
        </radialGradient>
      </defs>
    </svg>
  )
}
