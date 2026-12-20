// A simple vector illustration for the landing page hero (box marked FOUND, bear, camera, umbrella, pin).
// It is a stand-in for the artwork in the Figma file. To use the exported Figma artwork instead,
// put the image in src/assets/images/ and replace this component with an <img>.
export default function HeroIllustration({ className = '' }) {
  return (
    <svg viewBox="0 0 480 420" className={className} role="img" aria-label="Illustration of a box marked Found with a teddy bear, camera and umbrella">
      <ellipse cx="240" cy="230" rx="215" ry="170" fill="#dbe9ff" />
      {/* leaves */}
      <path d="M60 330c-30-70-10-140 40-190 10 70 5 140-40 190z" fill="#5c94f7" />
      <path d="M90 340c-5-60 20-110 70-140 0 60-20 110-70 140z" fill="#8fb9ff" />
      <path d="M420 330c30-70 10-140-40-190-10 70-5 140 40 190z" fill="#5c94f7" />
      <path d="M390 340c5-60-20-110-70-140 0 60 20 110 70 140z" fill="#8fb9ff" />
      {/* pin */}
      <path d="M85 80a24 24 0 0 0-24 24c0 18 24 42 24 42s24-24 24-42a24 24 0 0 0-24-24z" fill="#2f6fe8" />
      <circle cx="85" cy="104" r="9" fill="#fff" />
      {/* umbrella */}
      <path d="M170 150C190 40 330 10 400 110 330 90 250 100 170 150z" fill="#1a56d6" />
      <path d="M170 150C230 105 320 95 400 110c-60 10-150 20-230 40z" fill="#2f6fe8" />
      <path d="M290 105 L240 215" stroke="#12308a" strokeWidth="5" strokeLinecap="round" />
      {/* camera */}
      <rect x="295" y="165" width="90" height="62" rx="10" fill="#2b3a55" />
      <rect x="315" y="155" width="30" height="14" rx="4" fill="#2b3a55" />
      <circle cx="340" cy="197" r="20" fill="#9fb4d6" />
      <circle cx="340" cy="197" r="12" fill="#1f2a40" />
      {/* bear */}
      <circle cx="195" cy="170" r="16" fill="#a8683a" />
      <circle cx="255" cy="170" r="16" fill="#a8683a" />
      <circle cx="225" cy="195" r="46" fill="#c07a45" />
      <ellipse cx="225" cy="210" rx="20" ry="15" fill="#f1d3ae" />
      <circle cx="208" cy="188" r="4.5" fill="#2b1d12" />
      <circle cx="242" cy="188" r="4.5" fill="#2b1d12" />
      <ellipse cx="225" cy="204" rx="6" ry="4.5" fill="#2b1d12" />
      {/* box */}
      <path d="M130 235 L330 235 L350 270 L110 270 Z" fill="#e2b078" />
      <rect x="130" y="260" width="200" height="120" rx="8" fill="#d9a566" />
      <rect x="180" y="295" width="100" height="40" rx="6" fill="#f7ead8" />
      <text x="230" y="324" textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="26" fill="#7a4a1e">
        FOUND
      </text>
    </svg>
  );
}
