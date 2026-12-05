/** Decorative form study from the approved Obsidian preview. */
export function ObsidianSculpture() {
  return (
    <svg className="obs-sculpture" viewBox="0 0 640 650" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="obs-ambient">
          <stop stopColor="#6f7bdf" stopOpacity=".19" />
          <stop offset="1" stopColor="#08090d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="obs-plate-top" x1="127" y1="221" x2="530" y2="470" gradientUnits="userSpaceOnUse">
          <stop stopColor="#454c70" /><stop offset=".36" stopColor="#24283d" /><stop offset="1" stopColor="#11141f" />
        </linearGradient>
        <linearGradient id="obs-plate-upper" x1="156" y1="170" x2="491" y2="285" gradientUnits="userSpaceOnUse">
          <stop stopColor="#515b84" /><stop offset=".45" stopColor="#2b3049" /><stop offset="1" stopColor="#171c2d" />
        </linearGradient>
        <linearGradient id="obs-left-face" x1="125" y1="335" x2="330" y2="451" gradientUnits="userSpaceOnUse">
          <stop stopColor="#252b41" /><stop offset="1" stopColor="#131723" />
        </linearGradient>
        <linearGradient id="obs-right-face" x1="330" y1="450" x2="543" y2="346" gradientUnits="userSpaceOnUse">
          <stop stopColor="#292f4a" /><stop offset="1" stopColor="#10141f" />
        </linearGradient>
        <linearGradient id="obs-light-edge" x1="100" y1="140" x2="540" y2="550" gradientUnits="userSpaceOnUse">
          <stop stopColor="#edf0ff" /><stop offset=".45" stopColor="#9eaeff" /><stop offset="1" stopColor="#6576c9" stopOpacity=".15" />
        </linearGradient>
        <linearGradient id="obs-core" x1="285" y1="180" x2="380" y2="505" gradientUnits="userSpaceOnUse">
          <stop stopColor="#111520" /><stop offset=".6" stopColor="#353e62" /><stop offset="1" stopColor="#151925" />
        </linearGradient>
        <filter id="obs-soft-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="28" /></filter>
        <filter id="obs-shadow-blur" x="-30%" y="-100%" width="160%" height="300%"><feGaussianBlur stdDeviation="13" /></filter>
      </defs>
      <ellipse cx="335" cy="308" rx="306" ry="302" fill="url(#obs-ambient)" />
      <ellipse cx="332" cy="587" rx="211" ry="26" fill="#000" opacity=".85" filter="url(#obs-shadow-blur)" />
      <g className="obs-sculpture-layer obs-sculpture-guides">
      <path d="m40 510 290-142 280 137M85 554l245-120 240 117M130 599l200-99 193 96M82 491l246 119 240-118M130 468l198 97 191-95" stroke="#343a52" strokeOpacity=".24" />
      <path d="M330 75v535M65 455l535-261M62 192l538 264" stroke="#6c7597" strokeOpacity=".16" strokeDasharray="3 8" />
      </g>
      <ellipse cx="330" cy="445" rx="157" ry="61" fill="#5b6cc0" opacity=".09" filter="url(#obs-soft-glow)" />
      <g className="obs-sculpture-layer obs-sculpture-base">
      <path d="m95 450 235 115v26L95 476Z" fill="url(#obs-left-face)" />
      <path d="m330 565 235-115v26L330 591Z" fill="url(#obs-right-face)" />
      <path d="m95 450 235-115 235 115-235 115Z" fill="url(#obs-plate-top)" stroke="#626c94" strokeOpacity=".58" />
      <path d="m95 450 235 115 235-115M330 565v26" stroke="url(#obs-light-edge)" strokeOpacity=".68" />
      <path d="m145 450 185-90 185 90-185 90Z" stroke="#7886b6" strokeOpacity=".22" />
      </g>
      <g className="obs-sculpture-layer obs-sculpture-core">
      <path d="m285 250 45 22 45-22v267l-45 23-45-23Z" fill="url(#obs-core)" />
      <path d="M330 272v268m45-290v267" stroke="#8d9fdc" strokeOpacity=".35" />
      </g>
      <g className="obs-sculpture-layer obs-sculpture-middle">
      <path d="m125 335 205 100v24L125 359Z" fill="url(#obs-left-face)" />
      <path d="m330 435 205-100v24L330 459Z" fill="url(#obs-right-face)" />
      <path fillRule="evenodd" d="m125 335 205-100 205 100-205 100Zm142 0 63 31 63-31-63-31Z" fill="url(#obs-plate-top)" stroke="#7280ac" strokeOpacity=".6" />
      <path d="m125 335 205 100 205-100M330 435v24m-63-124 63 31 63-31" stroke="url(#obs-light-edge)" strokeOpacity=".78" />
      <path d="m267 335 63-31 63 31" stroke="#a8b8fa" strokeOpacity=".42" />
      </g>
      <g className="obs-sculpture-layer obs-sculpture-top">
      <path d="m157 202 173 85v25l-173-85Z" fill="url(#obs-left-face)" />
      <path d="m330 287 173-85v25l-173 85Z" fill="url(#obs-right-face)" />
      <path fillRule="evenodd" d="m157 202 173-85 173 85-173 85Zm125 0 48 24 48-24-48-24Z" fill="url(#obs-plate-upper)" stroke="#8d9bc9" strokeOpacity=".75" />
      <path d="m157 202 173 85 173-85M330 287v25m-48-110 48 24 48-24" stroke="url(#obs-light-edge)" strokeWidth="1.2" />
      <path d="m193 202 137-67 137 67M209 227l52-26m138 25 52-25M330 117v35" stroke="#a3b1e3" strokeOpacity=".36" />
      </g>
      <g className="obs-sculpture-layer obs-sculpture-guides">
      <path d="M330 226v78m-143-87v113m286-113v113" stroke="#a4b6ff" strokeOpacity=".35" />
      <path d="m157 202 173 85 173-85" stroke="#afbeff" strokeWidth="3" opacity=".13" filter="url(#obs-shadow-blur)" />
      <circle cx="330" cy="117" r="2.3" fill="#d5ddff" /><circle cx="95" cy="450" r="2" fill="#a5b6ff" /><circle cx="535" cy="335" r="2" fill="#b1c1ff" />
      <path d="M92 112h25m-25 0v25m456 391v25h-25" stroke="#657194" strokeOpacity=".55" />
      </g>
    </svg>
  );
}
