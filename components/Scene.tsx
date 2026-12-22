/** Ilustrasi garis per kanal, dipakai sebagai thumbnail sampai foto asli dipasang. */
const bars = [40, 70, 55, 100, 130];
const scenes: Record<string, React.ReactNode> = {
  Nasional: (<>
    <polygon points="110,120 200,70 290,120" />
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={125 + i * 34} y="125" width="14" height="65" />)}
    <rect x="105" y="190" width="190" height="16" /><line x1="200" y1="70" x2="200" y2="38" /><rect x="200" y="38" width="28" height="16" />
  </>),
  Ekonomi: (<>
    {bars.map((h, i) => <rect key={i} x={90 + i * 48} y={220 - h} width="30" height={h} />)}
    <line x1="70" y1="220" x2="330" y2="220" /><polyline points="80,170 140,148 200,158 260,108 330,70" fill="none" />
  </>),
  Politik: (<>
    <path d="M110 200 A90 90 0 0 1 290 200 Z" /><line x1="200" y1="110" x2="200" y2="75" /><rect x="100" y="200" width="200" height="16" />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={122 + i * 50} y="216" width="16" height="30" />)}
  </>),
  Teknologi: (<>
    <rect x="150" y="100" width="100" height="100" rx="10" /><rect x="178" y="128" width="44" height="44" rx="4" />
    {[0, 1, 2].map((i) => <g key={i}><line x1={170 + i * 30} y1="100" x2={170 + i * 30} y2="72" /><line x1={170 + i * 30} y1="200" x2={170 + i * 30} y2="228" /><line x1="150" y1={120 + i * 30} x2="122" y2={120 + i * 30} /><line x1="250" y1={120 + i * 30} x2="278" y2={120 + i * 30} /></g>)}
    <circle cx="110" cy="240" r="6" /><circle cx="300" cy="60" r="6" />
  </>),
  Olahraga: (<>
    <ellipse cx="200" cy="205" rx="150" ry="55" /><ellipse cx="200" cy="205" rx="95" ry="30" />
    <circle cx="200" cy="105" r="38" /><path d="M162 105 Q200 85 238 105 M162 105 Q200 125 238 105 M200 67 V143" fill="none" />
  </>),
  Hiburan: (<>
    <polygon points="178,40 222,40 300,230 100,230" /><rect x="80" y="230" width="240" height="14" />
    <circle cx="90" cy="90" r="5" /><circle cx="320" cy="120" r="5" /><circle cx="130" cy="60" r="4" /><circle cx="285" cy="62" r="4" />
  </>),
  "Gaya Hidup": (<>
    <path d="M140 150 h110 v40 a55 42 0 0 1 -110 0 Z" /><path d="M250 162 h14 a22 22 0 0 1 0 44 h-22" fill="none" />
    <path d="M170 130 q-10 -18 0 -34 M200 130 q-10 -18 0 -34 M230 130 q-10 -18 0 -34" fill="none" />
    <ellipse cx="95" cy="210" rx="14" ry="38" transform="rotate(-25 95 210)" /><ellipse cx="320" cy="85" rx="12" ry="32" transform="rotate(30 320 85)" />
  </>),
  Internasional: (<>
    <circle cx="200" cy="150" r="95" /><ellipse cx="200" cy="150" rx="42" ry="95" /><line x1="105" y1="150" x2="295" y2="150" />
    <path d="M118 108 Q200 130 282 108 M118 192 Q200 170 282 192" fill="none" />
  </>),
  Kesehatan: (<>
    <rect x="172" y="70" width="56" height="130" rx="10" /><rect x="135" y="107" width="130" height="56" rx="10" />
    <polyline points="50,245 150,245 175,222 200,268 225,205 250,245 350,245" fill="none" />
  </>),
  Pendidikan: (<>
    <path d="M200 120 L105 140 V235 L200 215 Z" /><path d="M200 120 L295 140 V235 L200 215 Z" />
    <polygon points="200,45 275,78 200,111 125,78" /><line x1="275" y1="78" x2="275" y2="112" />
  </>),
  Otomotif: (<>
    <path d="M85 205 h230 l-12 -42 q-10 -22 -42 -24 h-92 q-30 2 -48 30 Z" />
    <circle cx="140" cy="208" r="22" /><circle cx="262" cy="208" r="22" />
    <line x1="60" y1="245" x2="340" y2="245" strokeDasharray="14 12" />
  </>),
};

export default function Scene({ category }: { category?: string }) {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden className="absolute inset-0 h-full w-full"
      fill="white" fillOpacity=".12" stroke="white" strokeOpacity=".5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      {(category && scenes[category]) || <circle cx="200" cy="150" r="70" />}
    </svg>
  );
}
