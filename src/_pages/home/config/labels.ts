import type { Lang } from "~/shared/i18n"
import type { PaginationLabels } from "~/shared/ui/pagination"

interface HomeLabels {
	allProjects: string
	diplomaPreview: string
	close: string
	profilePhoto: string
	pagination: PaginationLabels
	contact: { title: string; text: string; email: string }
	highlights: {
		title: string
		since: string
		companies: string
		technologies: string
		diplomas: string
	}
}

/** Textos de interfaz de la página de inicio (los textos de contenido viven en src/content) */
export const homeLabels: Record<Lang, HomeLabels> = {
	es: {
		allProjects: "Todos",
		diplomaPreview: "Vista previa del diploma",
		close: "Cerrar",
		profilePhoto: "Foto de Kevin Villegas",
		highlights: {
			title: "Datos clave",
			since: "Experiencia desde",
			companies: "Empresas",
			technologies: "Tecnologías",
			diplomas: "Certificaciones",
		},
		contact: {
			title: "¿Trabajamos juntos?",
			text: "Si tienes un proyecto o una vacante, escríbeme y lo conversamos.",
			email: "Escríbeme",
		},
		pagination: {
			navigation: "Paginación",
			previous: "Página anterior",
			next: "Página siguiente",
			page: "Página",
		},
	},
	en: {
		allProjects: "All",
		diplomaPreview: "Diploma preview",
		close: "Close",
		profilePhoto: "Photo of Kevin Villegas",
		highlights: {
			title: "Key facts",
			since: "Experience since",
			companies: "Companies",
			technologies: "Technologies",
			diplomas: "Certifications",
		},
		contact: {
			title: "Let's work together",
			text: "If you have a project or an open role, send me a message and we can talk.",
			email: "Email me",
		},
		pagination: {
			navigation: "Pagination",
			previous: "Previous page",
			next: "Next page",
			page: "Page",
		},
	},
}
