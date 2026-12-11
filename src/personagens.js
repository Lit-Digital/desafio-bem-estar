// Personagens desenhados em SVG (originais). O mesmo texto serve para a tela e para a imagem do termo.
const INTERNO = {
  sono: `
<path d="M98 12 a12 12 0 1 0 10 19 a9 9 0 1 1 -10 -19z" fill="#FFBF21"/>
<polygon points="24,40 34,14 48,34" fill="#2E4AED"/>
<polygon points="72,34 86,14 96,40" fill="#2E4AED"/>
<ellipse cx="60" cy="70" rx="38" ry="42" fill="#2E4AED"/>
<ellipse cx="60" cy="86" rx="24" ry="22" fill="#D6DBFC"/>
<circle cx="45" cy="56" r="13" fill="#FFFFFF"/>
<circle cx="75" cy="56" r="13" fill="#FFFFFF"/>
<path d="M37 56 Q45 62 53 56" stroke="#000075" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M67 56 Q75 62 83 56" stroke="#000075" stroke-width="3" fill="none" stroke-linecap="round"/>
<polygon points="55,66 65,66 60,74" fill="#FFBF21"/>
<path d="M48 88 Q60 82 72 88 M48 96 Q60 90 72 96" stroke="#96A3F5" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  movimento: `
<polygon points="20,46 28,8 54,34" fill="#FF5729"/>
<polygon points="66,34 92,8 100,46" fill="#FF5729"/>
<polygon points="28,38 31,20 44,33" fill="#520000"/>
<polygon points="76,33 89,20 92,38" fill="#520000"/>
<ellipse cx="60" cy="68" rx="40" ry="38" fill="#FF5729"/>
<path d="M26 72 Q60 116 94 72 Q60 90 26 72z" fill="#FCF7F2"/>
<rect x="21" y="44" width="78" height="10" rx="5" fill="#2E4AED"/>
<circle cx="46" cy="66" r="5" fill="#3B0012"/>
<circle cx="74" cy="66" r="5" fill="#3B0012"/>
<ellipse cx="60" cy="84" rx="6" ry="4.5" fill="#3B0012"/>
<path d="M54 92 Q60 97 66 92" stroke="#3B0012" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
  alimentacao: `
<ellipse cx="44" cy="28" rx="10" ry="25" fill="#73D26B"/>
<ellipse cx="76" cy="28" rx="10" ry="25" fill="#73D26B"/>
<ellipse cx="44" cy="30" rx="4.5" ry="16" fill="#BAF2B5"/>
<ellipse cx="76" cy="30" rx="4.5" ry="16" fill="#BAF2B5"/>
<circle cx="60" cy="72" r="38" fill="#73D26B"/>
<ellipse cx="60" cy="88" rx="19" ry="14" fill="#E3FAE0"/>
<circle cx="47" cy="68" r="5" fill="#124F00"/>
<circle cx="73" cy="68" r="5" fill="#124F00"/>
<ellipse cx="60" cy="82" rx="5" ry="3.5" fill="#E86F8A"/>
<path d="M55 90 Q60 94 65 90" stroke="#124F00" stroke-width="2.5" fill="none" stroke-linecap="round"/>
<path d="M88 92 L110 114 L98 86z" fill="#FF5729"/>
<path d="M92 86 L88 74 M95 85 L98 72 M97 88 L108 80" stroke="#124F00" stroke-width="3" stroke-linecap="round"/>`,
  hidratacao: `
<path d="M60 6 C60 6 20 56 20 80 A40 40 0 0 0 100 80 C100 56 60 6 60 6z" fill="#00BFDE"/>
<ellipse cx="42" cy="66" rx="6" ry="12" fill="#FFFFFF" opacity="0.4"/>
<circle cx="49" cy="80" r="5" fill="#003D54"/>
<circle cx="71" cy="80" r="5" fill="#003D54"/>
<path d="M50 94 Q60 103 70 94" stroke="#003D54" stroke-width="3" fill="none" stroke-linecap="round"/>
<circle cx="40" cy="90" r="4" fill="#80DEF0"/>
<circle cx="80" cy="90" r="4" fill="#80DEF0"/>`,
  mente: `
<circle cx="60" cy="34" r="18" fill="#BFABF7"/>
<path d="M50 34 Q54 38 58 34 M62 34 Q66 38 70 34" stroke="#330066" stroke-width="2.5" fill="none" stroke-linecap="round"/>
<path d="M55 42 Q60 45 65 42" stroke="#330066" stroke-width="2" fill="none" stroke-linecap="round"/>
<ellipse cx="30" cy="98" rx="12" ry="7" fill="#BFABF7"/>
<ellipse cx="90" cy="98" rx="12" ry="7" fill="#BFABF7"/>
<path d="M16 94 A44 44 0 0 1 104 94 Z" fill="#8054F2"/>
<path d="M60 58 L74 68 L70 84 L50 84 L46 68 Z" fill="none" stroke="#E5DEFC" stroke-width="2.5"/>
<path d="M46 68 L30 74 M74 68 L90 74 M50 84 L42 94 M70 84 L78 94 M60 58 L60 52" stroke="#E5DEFC" stroke-width="2.5" stroke-linecap="round"/>
<circle cx="96" cy="22" r="3" fill="#BFABF7"/>
<circle cx="24" cy="28" r="2.5" fill="#BFABF7"/>`,
};

export function svgPersonagem(tipo) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="100%" height="100%">${INTERNO[tipo] || INTERNO.sono}</svg>`;
}
