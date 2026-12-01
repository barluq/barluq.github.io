import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = new URL('../public/', import.meta.url);
const iconSvg = await readFile(new URL('favicon.svg', root), 'utf8');
const output = (name) => fileURLToPath(new URL(name, root));

const icons = [
	{ name: 'favicon-16.png', size: 16 },
	{ name: 'favicon-32.png', size: 32 },
	{ name: 'apple-touch-icon.png', size: 180 },
	{ name: 'icon-192.png', size: 192 },
	{ name: 'icon-512.png', size: 512 },
];

for (const icon of icons) {
	await sharp(Buffer.from(iconSvg))
		.resize(icon.size, icon.size)
		.png()
		.toFile(output(icon.name));
}

const ogSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
	<defs>
		<radialGradient id="glow" cx="78%" cy="12%" r="62%">
			<stop offset="0" stop-color="#a855f7" stop-opacity="0.42" />
			<stop offset="0.55" stop-color="#a855f7" stop-opacity="0.08" />
			<stop offset="1" stop-color="#a855f7" stop-opacity="0" />
		</radialGradient>
		<linearGradient id="fade" x1="0" y1="0" x2="1" y2="0">
			<stop offset="0" stop-color="#e9d5ff" />
			<stop offset="0.55" stop-color="#a855f7" />
			<stop offset="1" stop-color="#e879f9" />
		</linearGradient>
		<pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
			<path d="M48 0H0V48" fill="none" stroke="#a855f7" stroke-opacity="0.12" stroke-width="1" />
		</pattern>
	</defs>

	<rect width="1200" height="630" fill="#07050b" />
	<rect width="1200" height="630" fill="url(#glow)" />
	<rect width="1200" height="630" fill="url(#grid)" />

	<rect x="64" y="64" width="88" height="88" rx="10" fill="#a855f7" />
	<path d="M92 94l18 14-18 14" fill="none" stroke="#12061d" stroke-width="7" stroke-linecap="square" />
	<rect x="118" y="116" width="18" height="5" fill="#12061d" />

	<text x="176" y="126" fill="#f3ecff" font-family="monospace" font-size="30" letter-spacing="2">barluq</text>

	<text x="64" y="330" fill="#f3ecff" font-family="sans-serif" font-weight="700" font-size="108" letter-spacing="-3">LUKAS BARES</text>
	<text x="66" y="400" fill="url(#fade)" font-family="monospace" font-size="34" letter-spacing="4">BUILDER / BREAKER / TINKERER</text>

	<line x1="64" y1="470" x2="1136" y2="470" stroke="#392351" stroke-width="1" />
	<text x="64" y="524" fill="#ab98bf" font-family="monospace" font-size="24">free software · self-hosted · no trackers</text>
	<text x="1136" y="524" fill="#d8b4fe" font-family="monospace" font-size="24" text-anchor="end">barluq.com</text>
</svg>
`;

await sharp(Buffer.from(ogSvg)).png().toFile(output('og-image.png'));

console.log('Generated favicons, app icons and og-image.png');
