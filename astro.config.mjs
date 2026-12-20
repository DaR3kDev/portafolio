// @ts-check

import path from "node:path"
import preact from "@astrojs/preact"
import sitemap from "@astrojs/sitemap"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "astro/config"

export default defineConfig({
	site: "https://portafolio-opal-beta-55.vercel.app/",

	// Content-Security-Policy con hashes: solo corren los scripts y estilos que genera el build
	security: {
		csp: true,
	},

	// Sin bloques de código en el contenido: el resaltado (Shiki) solo añadiría estilos en línea que la CSP bloquea
	markdown: {
		syntaxHighlight: false,
	},

	vite: {
		plugins: [tailwindcss()],
		resolve: {
			alias: {
				"~": path.resolve("./src"),
			},
		},
	},

	integrations: [
		sitemap(),
		// Preact con compatibilidad de React: mismo código, unas 10 veces menos JavaScript
		preact({ compat: true }),
	],
})
