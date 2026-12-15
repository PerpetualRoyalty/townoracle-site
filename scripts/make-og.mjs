// Regenerates public/og-default.png (1200x630). Run: node scripts/make-og.mjs
import sharp from 'sharp';
const rings = [140, 105, 70, 35].map((r) => `<ellipse cx="960" cy="200" rx="${r * 1.6}" ry="${r}" fill="none" stroke="#CFE0D3" stroke-opacity=".22" stroke-width="2"/>`).join('');
const lines = Array.from({ length: 8 }, (_, i) => `<path d="M-20 ${560 - i * 45}C200 ${510 - i * 45} 380 ${545 - i * 45} 600 ${490 - i * 45}S1000 ${400 - i * 45} 1220 ${450 - i * 45}" fill="none" stroke="#CFE0D3" stroke-opacity=".14" stroke-width="2"/>`).join('');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#0B302C"/>${lines}${rings}
<g transform="translate(90 120) scale(2.2)"><path d="M20 2C12.3 2 6 8.1 6 15.7 6 26 20 38 20 38s14-12 14-22.3C34 8.1 27.7 2 20 2Z" fill="#CFE0D3"/><circle cx="20" cy="15.5" r="8.6" fill="none" stroke="#0B302C" stroke-width="1.6"/><circle cx="20" cy="15.5" r="5.4" fill="none" stroke="#0B302C" stroke-width="1.6"/><circle cx="20" cy="15.5" r="2.2" fill="#D9A441"/></g>
<text x="200" y="185" font-family="Georgia, 'DejaVu Serif', serif" font-weight="700" font-size="64" fill="#FFFCF6">Town<tspan fill="#CFE0D3">Oracle</tspan></text>
<text x="90" y="360" font-family="Georgia, 'DejaVu Serif', serif" font-weight="600" font-size="62" fill="#FFFCF6">Civic intelligence,</text>
<text x="90" y="440" font-family="Georgia, 'DejaVu Serif', serif" font-weight="600" font-size="62" fill="#FFFCF6">rooted in community.</text>
<text x="90" y="530" font-family="'DejaVu Sans', Arial, sans-serif" font-size="28" fill="#D9A441">For small towns and special districts · Florida’s Gulf Coast</text>
</svg>`;
await sharp(Buffer.from(svg)).png().toFile('public/og-default.png');
console.log('wrote public/og-default.png');
