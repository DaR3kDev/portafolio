import type { Lang } from "~/shared/i18n/config"
import { nav } from "~/shared/i18n/messages/nav"

export const ui: Record<Lang, Record<string, string>> = {
	en: {
		...nav.en,
	},
	es: {
		...nav.es,
	},
}
