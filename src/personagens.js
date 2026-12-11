// Personagens desenhados em SVG (originais). O mesmo texto serve para a tela e para a imagem do termo.
const INTERNO = {
  sono: `
<path d="M98 12 a12 12 0 1 0 10 19 a9 9 0 1 1 -10 -19z" fill="#F2C94C"/>
<polygon points="24,40 34,14 48,34" fill="#4C5BD4"/>
<polygon points="72,34 86,14 96,40" fill="#4C5BD4"/>
<ellipse cx="60" cy="70" rx="38" ry="42" fill="#4C5BD4"/>
<ellipse cx="60" cy="86" rx="24" ry="22" fill="#DDE1FA"/>
<circle cx="45" cy="56" r="13" fill="#FFFFFF"/>
<circle cx="75" cy="56" r="13" fill="#FFFFFF"/>
<path d="M37 56 Q45 62 53 56" stroke="#1E2559" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M67 56 Q75 62 83 56" stroke="#1E2559" stroke-width="3" fill="none" stroke-linecap="round"/>
<polygon points="55,66 65,66 60,74" fill="#F2A93B"/>
<path d="M48 88 Q60 82 72 88 M48 96 Q60 90 72 96" stroke="#AEB6F0" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  movimento: `
<polygon points="20,46 28,8 54,34" fill="#E8742A"/>
<polygon points="66,34 92,8 100,46" fill="#E8742A"/>
<polygon points="28,38 31,20 44,33" fill="#8A3A0B"/>
<polygon points="76,33 89,20 92,38" fill="#8A3A0B"/>
<ellipse cx="60" cy="68" rx="40" ry="38" fill="#E8742A"/>
<path d="M26 72 Q60 116 94 72 Q60 90 26 72z" fill="#FFF3EA"/>
<rect x="21" y="44" width="78" height="10" rx="5" fill="#2457D6"/>
<circle cx="46" cy="66" r="5" fill="#2B1608"/>
<circle cx="74" cy="66" r="5" fill="#2B1608"/>
<ellipse cx="60" cy="84" rx="6" ry="4.5" fill="#2B1608"/>
<path d="M54 92 Q60 97 66 92" stroke="#2B1608" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
  alimentacao: `
<ellipse cx="44" cy="28" rx="10" ry="25" fill="#2E9E5B"/>
<ellipse cx="76" cy="28" rx="10" ry="25" fill="#2E9E5B"/>
<ellipse cx="44" cy="30" rx="4.5" ry="16" fill="#BFE8CF"/>
<ellipse cx="76" cy="30" rx="4.5" ry="16" fill="#BFE8CF"/>
<circle cx="60" cy="72" r="38" fill="#2E9E5B"/>
<ellipse cx="60" cy="88" rx="19" ry="14" fill="#E3F6EA"/>
<circle cx="47" cy="68" r="5" fill="#0F3A22"/>
<circle cx="73" cy="68" r="5" fill="#0F3A22"/>
<ellipse cx="60" cy="82" rx="5" ry="3.5" fill="#E86F8A"/>
<path d="M55 90 Q60 94 65 90" stroke="#0F3A22" stroke-width="2.5" fill="none" stroke-linecap="round"/>
<path d="M88 92 L110 114 L98 86z" fill="#F08A24"/>
<path d="M92 86 L88 74 M95 85 L98 72 M97 88 L108 80" stroke="#2E9E5B" stroke-width="3" stroke-linecap="round"/>`,
  hidratacao: `
<path d="M60 6 C60 6 20 56 20 80 A40 40 0 0 0 100 80 C100 56 60 6 60 6z" fill="#1A93B8"/>
<ellipse cx="42" cy="66" rx="6" ry="12" fill="#FFFFFF" opacity="0.4"/>
<circle cx="49" cy="80" r="5" fill="#062F3C"/>
<circle cx="71" cy="80" r="5" fill="#062F3C"/>
<path d="M50 94 Q60 103 70 94" stroke="#062F3C" stroke-width="3" fill="none" stroke-linecap="round"/>
<circle cx="40" cy="90" r="4" fill="#7FD3EA"/>
<circle cx="80" cy="90" r="4" fill="#7FD3EA"/>`,
  mente: `
<circle cx="60" cy="34" r="18" fill="#B99BE6"/>
<path d="M50 34 Q54 38 58 34 M62 34 Q66 38 70 34" stroke="#2E1A4D" stroke-width="2.5" fill="none" stroke-linecap="round"/>
<path d="M55 42 Q60 45 65 42" stroke="#2E1A4D" stroke-width="2" fill="none" stroke-linecap="round"/>
<ellipse cx="30" cy="98" rx="12" ry="7" fill="#B99BE6"/>
<ellipse cx="90" cy="98" rx="12" ry="7" fill="#B99BE6"/>
<path d="M16 94 A44 44 0 0 1 104 94 Z" fill="#8A5CC7"/>
<path d="M60 58 L74 68 L70 84 L50 84 L46 68 Z" fill="none" stroke="#D9C8F5" stroke-width="2.5"/>
<path d="M46 68 L30 74 M74 68 L90 74 M50 84 L42 94 M70 84 L78 94 M60 58 L60 52" stroke="#D9C8F5" stroke-width="2.5" stroke-linecap="round"/>
<circle cx="96" cy="22" r="3" fill="#C9B3EE"/>
<circle cx="24" cy="28" r="2.5" fill="#C9B3EE"/>`,
};

export function svgPersonagem(tipo) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="100%" height="100%">${INTERNO[tipo] || INTERNO.sono}</svg>`;
}
