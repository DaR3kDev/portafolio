import { useStore } from "@nanostores/preact"
import { IconX } from "@tabler/icons-preact"
import { useEffect, useMemo, useState } from "react"
import { createPaginationStore } from "~/shared/lib/pagination"
import { Pagination, type PaginationLabels } from "~/shared/ui/pagination"

interface Diploma {
	title: string
	institution?: string
	description?: string
	date?: string
	image?: string
	file?: string
}

export interface DiplomaGridLabels {
	view: string
	certification: string
	preview: string
	close: string
}

interface DiplomaGridProps {
	labels: DiplomaGridLabels
	paginationLabels: PaginationLabels
	diplomas: Diploma[]
	images: Record<string, { default: { src: string } }>
}

export default function DiplomaGrid({ diplomas, images, labels, paginationLabels }: DiplomaGridProps) {
	const itemsPerPage = 6

	const pagination = useMemo(() => createPaginationStore(itemsPerPage, diplomas.length), [diplomas.length])

	const $pagination = useStore(pagination.store)

	const [activeImage, setActiveImage] = useState<string | null>(null)

	// Cerrar el visor con Escape
	useEffect(() => {
		if (!activeImage) return
		const onKey = (e: KeyboardEvent) => {
			if (e.key === "Escape") setActiveImage(null)
		}
		document.addEventListener("keydown", onKey)
		return () => document.removeEventListener("keydown", onKey)
	}, [activeImage])

	const paginatedDiplomas = diplomas.slice(
		($pagination.currentPage - 1) * $pagination.itemsPerPage,
		$pagination.currentPage * $pagination.itemsPerPage,
	)

	return (
		<div className="space-y-10">
			{/* GRID */}
			<div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
				{paginatedDiplomas.map((d) => (
					<article
						key={d.title}
						className="group/card flex flex-col overflow-hidden rounded-[22px] bg-cell ring-1 ring-edge shadow-soft transition-[box-shadow,translate] duration-300 ease-(--expo-out) hover:-translate-y-1 hover:shadow-lift"
					>
						{/* IMAGE */}
						{d.image && images[`/src/shared/assets/education/${d.image}`] && (
							<button
								type="button"
								onClick={() => setActiveImage(images[`/src/shared/assets/education/${d.image}`].default.src)}
								aria-label={`${labels.certification}: ${d.title}`}
								className="group block w-full overflow-hidden border-b-[0.5px] border-separator bg-fill"
							>
								<img
									src={images[`/src/shared/assets/education/${d.image}`].default.src}
									alt={d.title}
									loading="lazy"
									decoding="async"
									className="h-44 w-full object-cover object-top transition duration-500 ease-(--expo-out) group-hover:scale-105 sm:h-48"
								/>
							</button>
						)}

						{/* CONTENT */}
						<div className="flex flex-1 flex-col gap-2 p-5 sm:p-6">
							<h3 className="text-base font-semibold tracking-tight text-label sm:text-lg">{d.title}</h3>

							{d.institution && <p className="text-sm font-medium text-label-2">{d.institution}</p>}

							{d.description && <p className="text-sm leading-relaxed text-label-2">{d.description}</p>}

							{d.date && <p className="text-xs tabular-nums text-label-3">{d.date}</p>}

							{/* ACTIONS */}
							<div className="mt-auto grid grid-cols-2 gap-2 pt-3">
								{d.file && (
									<a
										href={d.file}
										target="_blank"
										className="inline-flex min-h-10 items-center justify-center rounded-full bg-label px-3 text-sm font-medium text-bg transition-opacity hover:opacity-85"
										rel="noopener"
									>
										{labels.view}
									</a>
								)}

								{d.image && (
									<button
										type="button"
										onClick={() => setActiveImage(images[`/src/shared/assets/education/${d.image}`].default.src)}
										className="inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-full bg-fill px-3 text-sm font-medium text-label transition-colors hover:bg-fill-2"
									>
										{labels.certification}
									</button>
								)}
							</div>
						</div>
					</article>
				))}
			</div>

			{/* PAGINATION */}
			<div className="flex justify-center">
				<Pagination
					totalItems={diplomas.length}
					itemsPerPage={itemsPerPage}
					paginationStore={pagination}
					labels={paginationLabels}
				/>
			</div>

			{/* MODAL IMAGE */}
			{activeImage && (
				<div
					role="dialog"
					aria-modal="true"
					aria-label={labels.preview}
					className="fixed inset-0 flex items-center justify-center z-50 bg-black/75 p-4 backdrop-blur-md"
				>
					{/* Clic fuera de la imagen para cerrar */}
					<button
						type="button"
						aria-label={labels.close}
						tabIndex={-1}
						onClick={() => setActiveImage(null)}
						className="absolute inset-0 cursor-pointer"
					/>
					<img
						src={activeImage}
						alt={labels.preview}
						className="relative max-h-[90vh] max-w-[95vw] sm:max-w-[80vw] rounded-xl shadow-2xl"
					/>
					<button
						type="button"
						aria-label={labels.close}
						onClick={() => setActiveImage(null)}
						// biome-ignore lint/a11y/noAutofocus: el foco pasa al visor al abrirlo
						autoFocus
						className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-black shadow-lg transition hover:bg-gray-200"
					>
						<IconX className="h-5 w-5" />
					</button>
				</div>
			)}
		</div>
	)
}
