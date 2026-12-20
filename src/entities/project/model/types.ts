import type { CollectionEntry } from "astro:content"

/** Un proyecto tal como lo valida el esquema de `src/content.config.ts` (única fuente de verdad) */
export type Project = CollectionEntry<"projects">["data"]["projects"][number]

/** Etiquetas del filtro: "Todos" más las que admite el esquema */
export type ProjectTag = "Todos" | Project["tag"]
