// @ts-check
import { defineConfig } from 'astro/config';

// Web de usuario en GitHub Pages: https://josesoyo.github.io (sin subcarpeta)
export default defineConfig({
	site: 'https://josesoyo.github.io',
	build: {
		// Genera research.html en lugar de research/index.html: las URLs antiguas no cambian
		format: 'file',
	},
});
