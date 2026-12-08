// Inline product illustrations (no external requests). Real image URLs pass through unchanged.
const S = "#cfd2e2";
const ART = {
  camv4: (c, l) => `<rect x="38" y="38" width="84" height="74" rx="24" fill="${c}" stroke="${S}" stroke-width="2"/><circle cx="80" cy="75" r="26" fill="#12131a"/><circle cx="80" cy="75" r="11" fill="#2b3052"/><circle cx="74" cy="69" r="3" fill="#fff" opacity=".7"/><rect x="62" y="116" width="36" height="10" rx="5" fill="${c}" stroke="${S}" stroke-width="2"/>`,
  pan: (c) => `<rect x="52" y="116" width="56" height="14" rx="7" fill="${c}" stroke="${S}" stroke-width="2"/><circle cx="80" cy="72" r="46" fill="${c}" stroke="${S}" stroke-width="2"/><circle cx="80" cy="72" r="28" fill="#12131a"/><circle cx="80" cy="72" r="11" fill="#2b3052"/><circle cx="73" cy="65" r="3" fill="#fff" opacity=".7"/>`,
  flood: (c) => `<rect x="26" y="34" width="108" height="14" rx="7" fill="${c}" stroke="${S}" stroke-width="2"/><ellipse cx="40" cy="62" rx="13" ry="12" fill="#fff" stroke="${S}" stroke-width="2"/><ellipse cx="120" cy="62" rx="13" ry="12" fill="#fff" stroke="${S}" stroke-width="2"/><rect x="56" y="54" width="48" height="60" rx="16" fill="${c}" stroke="${S}" stroke-width="2"/><circle cx="80" cy="82" r="14" fill="#12131a"/><circle cx="80" cy="82" r="6" fill="#2b3052"/>`,
  doorbell: () => `<rect x="54" y="14" width="52" height="132" rx="16" fill="#1f2027"/><circle cx="80" cy="44" r="14" fill="#0b0c10" stroke="#4a4c5a" stroke-width="2"/><circle cx="80" cy="44" r="5" fill="#2b3052"/><circle cx="80" cy="88" r="14" fill="#0b0c10" stroke="#4a4c5a" stroke-width="2"/><circle cx="80" cy="88" r="5" fill="#2b3052"/><circle cx="80" cy="124" r="8" fill="#2f313c" stroke="#5b5d6b" stroke-width="2"/>`,
  battery: (c) => `<rect x="40" y="38" width="80" height="82" rx="26" fill="${c}" stroke="${S}" stroke-width="2"/><circle cx="80" cy="82" r="24" fill="#12131a"/><circle cx="80" cy="82" r="10" fill="#2b3052"/><circle cx="80" cy="52" r="4" fill="#ffe9a8" stroke="${S}"/><circle cx="73" cy="75" r="3" fill="#fff" opacity=".7"/>`,
  plan: () => `<rect x="36" y="36" width="88" height="88" rx="22" fill="#4a2bd8"/><text x="80" y="98" font-family="sans-serif" font-size="52" font-weight="700" fill="#fff" text-anchor="middle">∞</text>`,
  motion: (c) => `<rect x="54" y="42" width="52" height="76" rx="14" fill="${c}" stroke="${S}" stroke-width="2"/><circle cx="80" cy="72" r="12" fill="#dfe3ff" stroke="${S}" stroke-width="2"/><circle cx="80" cy="102" r="3" fill="#3ccf7a"/>`,
  hub: (c) => `<rect x="76" y="30" width="8" height="38" rx="4" fill="${c}" stroke="${S}" stroke-width="2"/><rect x="36" y="64" width="88" height="50" rx="14" fill="${c}" stroke="${S}" stroke-width="2"/><circle cx="62" cy="89" r="4" fill="#3ccf7a"/><circle cx="80" cy="89" r="4" fill="#4a2bd8"/>`,
  sd: () => `<path d="M54 30h44l14 14v88a6 6 0 0 1-6 6H60a6 6 0 0 1-6-6z" fill="#20222b"/><g fill="#d9b24a"><rect x="60" y="34" width="6" height="16"/><rect x="70" y="34" width="6" height="16"/><rect x="80" y="34" width="6" height="16"/><rect x="90" y="34" width="6" height="16"/></g><rect x="62" y="78" width="38" height="38" rx="6" fill="#4a2bd8"/><text x="81" y="102" font-family="sans-serif" font-size="11" font-weight="700" fill="#fff" text-anchor="middle">256GB</text>`,
};
export function img(src, variantId) {
  if (!src.startsWith("art:")) return src;
  const body = variantId === "black" ? "#26272e" : "#f7f7fa";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="160" height="160"><ellipse cx="80" cy="144" rx="38" ry="6" fill="#000" opacity=".07"/>${ART[src.slice(4)](body)}</svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}
