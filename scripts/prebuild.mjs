// Copies self-hosted subset fonts from @fontsource and renders the OG image, so binaries need not be committed.
import { copyFileSync, existsSync } from 'node:fs';
copyFileSync('node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2', 'public/fraunces-latin.woff2');
copyFileSync('node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2', 'public/inter-latin.woff2');
if (!existsSync('public/og-default.png')) await import('./make-og.mjs');
