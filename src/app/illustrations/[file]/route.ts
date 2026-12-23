const illustrations: Record<string, { label: string; accent: string }> = {
  "qui-sommes-nous": { label: "NOTRE ÉQUIPE", accent: "#8AE856" },
  "notre-effectif": { label: "NOS TALENTS", accent: "#F28837" },
  partenariats: { label: "PARTENAIRES", accent: "#38BDF8" },
  vision: { label: "NOTRE VISION", accent: "#A78BFA" },
  "les-incubes": { label: "LES INCUBÉS", accent: "#FB7185" },
  "nos-realisations": { label: "NOS PROJETS", accent: "#FACC15" },
  "actualites-blog": { label: "ACTUALITÉS", accent: "#2DD4BF" },
  innovation: { label: "INNOVATION", accent: "#8AE856" },
  talents: { label: "TALENTS", accent: "#38BDF8" },
  incubation: { label: "INCUBATION", accent: "#F28837" },
  solutions: { label: "SOLUTIONS", accent: "#A78BFA" },
};

function escapeXml(value: string) {
  return value.replace(/[<>&'"]/g, (character) => {
    const entities: Record<string, string> = {
      "<": "&lt;",
      ">": "&gt;",
      "&": "&amp;",
      "'": "&apos;",
      '"': "&quot;",
    };
    return entities[character];
  });
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ file: string }> },
) {
  const { file } = await params;
  const slug = file.endsWith(".svg") ? file.slice(0, -4) : file;
  const illustration = illustrations[slug];

  if (!illustration) {
    return new Response("Illustration introuvable", { status: 404 });
  }

  const label = escapeXml(illustration.label);
  const accent = illustration.accent;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540">
    <defs>
      <linearGradient id="background" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#101c2c"/>
        <stop offset="1" stop-color="#070a14"/>
      </linearGradient>
      <linearGradient id="glow" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${accent}" stop-opacity=".42"/>
        <stop offset="1" stop-color="${accent}" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <rect width="960" height="540" fill="url(#background)"/>
    <circle cx="700" cy="210" r="220" fill="url(#glow)"/>
    <circle cx="700" cy="210" r="145" fill="none" stroke="${accent}" stroke-opacity=".5" stroke-width="2"/>
    <circle cx="700" cy="210" r="105" fill="none" stroke="#ffffff" stroke-opacity=".18" stroke-width="1"/>
    <path d="M0 430 280 250l165 105 170-180 345 260v105H0Z" fill="#070a14" fill-opacity=".72"/>
    <path d="M0 460 260 320l170 92 200-145 330 206v67H0Z" fill="${accent}" fill-opacity=".13"/>
    <rect x="64" y="64" width="52" height="6" rx="3" fill="${accent}"/>
    <text x="64" y="126" fill="#ffffff" font-family="Arial, sans-serif" font-size="18" font-weight="700" letter-spacing="5">${label}</text>
    <text x="64" y="484" fill="#ffffff" fill-opacity=".78" font-family="Arial, sans-serif" font-size="13" letter-spacing="3">TE-SEA  •  INNOVATION</text>
    <circle cx="820" cy="405" r="9" fill="${accent}"/>
    <circle cx="851" cy="405" r="5" fill="#ffffff" fill-opacity=".6"/>
  </svg>`;

  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
