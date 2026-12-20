import { useProjects } from "~/_pages/home/model/useProjects"
import { type Project, ProjectCard, type ProjectTag } from "~/entities/project"
import { Pagination, type PaginationLabels } from "~/shared/ui/pagination"
import TagButton from "./TagButton"

const ITEMS_PER_PAGE = 6

interface ProjectSectionProps {
	title: string
	subtitle: string
	viewProject: string
	projects: Project[]
	allLabel: string
	paginationLabels: PaginationLabels
}

export default function ProjectSection({
	title,
	subtitle,
	viewProject,
	projects: allProjects,
	allLabel,
	paginationLabels,
}: ProjectSectionProps) {
	// Las plantillas y borradores (draft: true) no se muestran
	const projects = allProjects.filter((project) => !project.draft)

	const projectTags = new Set(projects.map((project) => project.tag))

	const tags: ProjectTag[] = ["Todos", ...projectTags]

	const { currentTag, filteredProjects, pageProjects, pagination, handleTagClick } = useProjects(
		projects,
		ITEMS_PER_PAGE,
	)

	return (
		<section id="projects" className="px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
			<div className="mx-auto max-w-3xl space-y-4 text-center">
				<h2 className="text-balance text-3xl font-semibold tracking-[-0.03em] text-label sm:text-4xl md:text-5xl">
					{title}
				</h2>

				<p className="text-pretty text-base leading-relaxed text-label-2 sm:text-lg">{subtitle}</p>
			</div>

			<div className="mx-auto mt-10 mb-12 flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-full bg-fill-2 p-1">
				{tags.map((tag) => (
					<TagButton
						key={tag}
						tag={tag}
						label={tag === "Todos" ? allLabel : tag}
						isActive={currentTag === tag}
						onClick={handleTagClick}
					/>
				))}
			</div>

			<div className="mx-auto grid max-w-7xl grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
				{pageProjects.map((project) => (
					<ProjectCard key={`${project.title}-${project.tag}`} project={project} viewProject={viewProject} />
				))}
			</div>

			<div className="mt-12 flex justify-center">
				<Pagination
					totalItems={filteredProjects.length}
					itemsPerPage={ITEMS_PER_PAGE}
					paginationStore={pagination}
					labels={paginationLabels}
				/>
			</div>
		</section>
	)
}
