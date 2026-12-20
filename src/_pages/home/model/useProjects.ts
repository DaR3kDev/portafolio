import { useStore } from "@nanostores/preact"
import { useMemo, useState } from "react"
import type { Project, ProjectTag } from "~/entities/project"
import { createPaginationStore } from "~/shared/lib/pagination"

export function useProjects(projects: Project[], itemsPerPage: number) {
	const [currentTag, setCurrentTag] = useState<ProjectTag>("Todos")

	const filteredProjects = useMemo(() => {
		if (currentTag === "Todos") {
			return projects
		}

		return projects.filter((project) => project.tag === currentTag)
	}, [projects, currentTag])

	const pagination = useMemo(
		() => createPaginationStore(itemsPerPage, filteredProjects.length),
		[itemsPerPage, filteredProjects.length],
	)

	const { currentPage } = useStore(pagination.store)

	const start = (currentPage - 1) * itemsPerPage
	const end = start + itemsPerPage

	const pageProjects = filteredProjects.slice(start, end)

	function handleTagClick(tag: ProjectTag) {
		setCurrentTag(tag)
		pagination.setPage(1)
	}

	return {
		currentTag,
		filteredProjects,
		pageProjects,
		pagination,
		handleTagClick,
	}
}
