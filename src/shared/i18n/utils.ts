import { defaultLang, type Lang, showDefaultLang } from "./config"
import { ui } from "./messages"

// helpers
const isValidLang = (lang: string): lang is Lang => lang in ui

const isExternalPath = (path: string) =>
	path.startsWith("mailto:") || path.startsWith("http://") || path.startsWith("https://")

const normalizePath = (path: string) => (path.startsWith("/") ? path : `/${path}`)

/** Abre en pestaña nueva solo los enlaces web; mailto: y tel: no deben abrir una pestaña vacía */
export const externalLinkProps = (href: string) =>
	href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {}

// lang desde URL
export const getLangFromUrl = (url: URL): Lang => {
	const [, lang] = url.pathname.split("/")
	return isValidLang(lang) ? lang : defaultLang
}

// traducciones
export const getTranslations = (lang: Lang) => (key: keyof (typeof ui)[typeof defaultLang]) =>
	ui[lang][key] ?? ui[defaultLang][key]

// paths
export const getTranslatedPath =
	(lang: Lang) =>
	(path: string, targetLang: Lang = lang) => {
		if (isExternalPath(path)) return path

		// Ancla de sección (#experience): siempre relativa a la página de inicio del idioma,
		// para que el menú funcione también desde otras páginas como la 404
		if (path.startsWith("#")) {
			const home = !showDefaultLang && targetLang === defaultLang ? "/" : `/${targetLang}/`
			return `${home}${path}`
		}

		const normalizedPath = normalizePath(path)

		if (!showDefaultLang && targetLang === defaultLang) {
			return normalizedPath
		}

		if (normalizedPath.startsWith(`/${targetLang}/`) || normalizedPath === `/${targetLang}`) {
			return normalizedPath
		}

		return `/${targetLang}${normalizedPath}`
	}
