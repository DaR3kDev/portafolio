import { IconBrandGithub, IconExternalLink } from "@tabler/icons-preact"
import type { Project } from "~/entities/project/model/types"

interface ProjectCardProps {
	project: Project
	viewProject: string
}

export default function ProjectCard({ project, viewProject }: ProjectCardProps) {
	return (
		<div className="group flex w-full max-w-sm flex-col overflow-hidden rounded-[22px] bg-cell ring-1 ring-edge shadow-soft transition-[box-shadow,translate] duration-300 ease-(--expo-out) hover:-translate-y-1 hover:shadow-lift">
			<div className="relative aspect-video w-full overflow-hidden border-b-[0.5px] border-separator bg-fill">
				<img
					src={project.img}
					alt={project.title}
					loading="lazy"
					decoding="async"
					className="h-full w-full object-cover transition-transform duration-500 ease-(--expo-out) group-hover:scale-105"
				/>

				{/* Con mouse: aparece al pasar por encima o al navegar con teclado.
				    En pantallas táctiles (sin hover): íconos siempre visibles en la esquina. */}
				<div className="absolute inset-0 flex items-center justify-center gap-4 bg-black/55 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-focus-within:opacity-100 group-hover:opacity-100 [@media(hover:none)]:items-start [@media(hover:none)]:justify-end [@media(hover:none)]:gap-2 [@media(hover:none)]:bg-transparent [@media(hover:none)]:p-3 [@media(hover:none)]:opacity-100">
					{project.gitUrl && (
						<a
							href={project.gitUrl}
							target="_blank"
							rel="noopener noreferrer"
							aria-label={`GitHub: ${project.title}`}
							className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-black shadow-md transition hover:bg-gray-200"
						>
							<IconBrandGithub className="h-5 w-5" />
						</a>
					)}

					{project.url && (
						<a
							href={project.url}
							target="_blank"
							rel="noopener noreferrer"
							aria-label={`${viewProject}: ${project.title}`}
							className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-black shadow-md transition hover:bg-gray-200"
						>
							<IconExternalLink className="h-5 w-5" />
						</a>
					)}
				</div>
			</div>

			<div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
				<h3 className="text-lg font-semibold tracking-tight text-label sm:text-xl">{project.title}</h3>

				<p className="text-sm leading-relaxed text-label-2 sm:text-base">{project.description}</p>

				<ul className="flex flex-wrap gap-1.5 pt-1">
					{project.techs.map((tech) => (
						<li key={tech} className="rounded-full bg-chip px-2.5 py-1 text-xs font-medium text-label-2">
							{tech}
						</li>
					))}
				</ul>

				{project.url && (
					<a
						href={project.url}
						target="_blank"
						rel="noopener noreferrer"
						className="mt-auto flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-label text-sm font-medium text-bg transition-opacity hover:opacity-85 sm:text-base"
					>
						{viewProject}
						<IconExternalLink className="h-4 w-4" aria-hidden="true" />
					</a>
				)}
			</div>
		</div>
	)
}
