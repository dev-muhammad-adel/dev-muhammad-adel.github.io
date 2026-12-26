/** Illustration for the first screen: a browser, a phone and a Touch Bar strip. */
export function HeroArt() {
  return (
    <svg className="hero-art" viewBox="0 0 560 440" role="img" aria-label="A web app, a mobile app and a Touch Bar interface">
      {/* browser */}
      <g>
        <rect x="20" y="20" width="400" height="270" rx="14" fill="#0a5a4d" stroke="#e6f5c8" strokeOpacity=".35" />
        <rect x="20" y="20" width="400" height="34" rx="14" fill="#08503f" />
        <circle cx="42" cy="37" r="5" fill="#ff6f59" />
        <circle cx="60" cy="37" r="5" fill="#e6f5c8" fillOpacity=".5" />
        <circle cx="78" cy="37" r="5" fill="#e6f5c8" fillOpacity=".5" />
        <rect x="110" y="30" width="200" height="14" rx="7" fill="#e6f5c8" fillOpacity=".15" />
        <rect x="40" y="72" width="90" height="196" rx="8" fill="#e6f5c8" fillOpacity=".08" />
        <rect x="52" y="88" width="62" height="8" rx="4" fill="#d7f36b" />
        <rect x="52" y="108" width="50" height="8" rx="4" fill="#e6f5c8" fillOpacity=".35" />
        <rect x="52" y="128" width="56" height="8" rx="4" fill="#e6f5c8" fillOpacity=".35" />
        <rect x="52" y="148" width="44" height="8" rx="4" fill="#e6f5c8" fillOpacity=".35" />
        <rect x="146" y="72" width="254" height="92" rx="8" fill="#e6f5c8" fillOpacity=".08" />
        <polyline points="160,148 196,128 232,136 268,104 304,112 340,90 386,96" fill="none" stroke="#d7f36b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="146" y="178" width="78" height="90" rx="8" fill="#e6f5c8" fillOpacity=".08" />
        <rect x="234" y="178" width="78" height="90" rx="8" fill="#e6f5c8" fillOpacity=".08" />
        <rect x="322" y="178" width="78" height="90" rx="8" fill="#e6f5c8" fillOpacity=".08" />
        <rect x="158" y="244" width="40" height="10" rx="5" fill="#ff6f59" />
        <rect x="246" y="244" width="40" height="10" rx="5" fill="#d7f36b" />
        <rect x="334" y="244" width="40" height="10" rx="5" fill="#e6f5c8" fillOpacity=".5" />
      </g>
      {/* phone */}
      <g>
        <rect x="380" y="110" width="150" height="290" rx="26" fill="#05362e" stroke="#e6f5c8" strokeOpacity=".45" strokeWidth="2" />
        <rect x="430" y="122" width="50" height="10" rx="5" fill="#e6f5c8" fillOpacity=".25" />
        <rect x="396" y="146" width="118" height="84" rx="12" fill="#d7f36b" />
        <circle cx="455" cy="188" r="18" fill="none" stroke="#05362e" strokeWidth="3" />
        <line x1="396" y1="188" x2="514" y2="188" stroke="#05362e" strokeWidth="3" />
        <rect x="396" y="244" width="118" height="30" rx="8" fill="#e6f5c8" fillOpacity=".12" />
        <rect x="396" y="282" width="118" height="30" rx="8" fill="#e6f5c8" fillOpacity=".12" />
        <rect x="396" y="320" width="80" height="30" rx="8" fill="#e6f5c8" fillOpacity=".12" />
        <rect x="396" y="362" width="118" height="24" rx="12" fill="#ff6f59" />
      </g>
      {/* touch bar */}
      <g>
        <rect x="20" y="330" width="340" height="40" rx="8" fill="#111" stroke="#e6f5c8" strokeOpacity=".35" />
        <rect x="30" y="338" width="34" height="24" rx="5" fill="#2a2a2a" />
        <rect x="70" y="338" width="34" height="24" rx="5" fill="#2a2a2a" />
        <rect x="110" y="338" width="34" height="24" rx="5" fill="#2a2a2a" />
        <rect x="154" y="338" width="96" height="24" rx="5" fill="#2a2a2a" />
        <rect x="162" y="348" width="60" height="4" rx="2" fill="#ff9f1c" />
        <rect x="258" y="338" width="34" height="24" rx="5" fill="#2a2a2a" />
        <rect x="298" y="338" width="52" height="24" rx="5" fill="#ff9f1c" />
        <text x="20" y="396" className="art-label">react-drm on the Touch Bar</text>
      </g>
    </svg>
  );
}
