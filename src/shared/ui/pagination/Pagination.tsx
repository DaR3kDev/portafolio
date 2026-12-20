import { useStore } from "@nanostores/preact"
import { IconChevronsLeft, IconChevronsRight } from "@tabler/icons-preact"
import type { createPaginationStore } from "~/shared/lib/pagination"
import PaginationButton from "./PaginationButton"

interface PaginationProps {
	totalItems: number
	itemsPerPage: number
	paginationStore: ReturnType<typeof createPaginationStore>
	labels?: PaginationLabels
}

export interface PaginationLabels {
	navigation: string
	previous: string
	next: string
	page: string
}

const defaultLabels: PaginationLabels = {
	navigation: "Pagination",
	previous: "Previous page",
	next: "Next page",
	page: "Page",
}

export default function Pagination({
	totalItems,
	itemsPerPage,
	paginationStore,
	labels = defaultLabels,
}: PaginationProps) {
	const $pagination = useStore(paginationStore.store)
	const totalPages = Math.ceil(totalItems / itemsPerPage)

	if (totalPages <= 1) return null

	return (
		<nav aria-label={labels.navigation} className="mt-8 flex flex-wrap items-center justify-center gap-2">
			<button
				type="button"
				aria-label={labels.previous}
				onClick={paginationStore.prevPage}
				disabled={$pagination.currentPage === 1}
				className="flex h-11 w-11 items-center justify-center rounded-full bg-fill text-label transition-colors hover:bg-fill-2 disabled:pointer-events-none disabled:opacity-40"
			>
				<IconChevronsLeft size={20} />
			</button>

			{[...Array(totalPages)].map((_, i) => {
				const page = i + 1
				return (
					<PaginationButton
						key={page}
						page={page}
						isActive={$pagination.currentPage === page}
						onClick={() => paginationStore.setPage(page)}
						label={`${labels.page} ${page}`}
					/>
				)
			})}

			<button
				type="button"
				aria-label={labels.next}
				onClick={paginationStore.nextPage}
				disabled={$pagination.currentPage === totalPages}
				className="flex h-11 w-11 items-center justify-center rounded-full bg-fill text-label transition-colors hover:bg-fill-2 disabled:pointer-events-none disabled:opacity-40"
			>
				<IconChevronsRight size={20} />
			</button>
		</nav>
	)
}
