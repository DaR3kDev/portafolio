import type { ProjectTag } from "~/entities/project"

interface TagButtonProps {
	tag: ProjectTag
	isActive: boolean
	onClick: (tag: ProjectTag) => void
	label?: string
}

export default function TagButton({ tag, isActive, onClick, label = tag }: TagButtonProps) {
	return (
		<button
			onClick={() => onClick(tag)}
			type="button"
			aria-pressed={isActive}
			className={`min-h-10 whitespace-nowrap rounded-full px-5 text-sm font-medium transition-[background-color,color,box-shadow] duration-200 ${
				isActive
					? "bg-chip text-label shadow-[0_1px_3px_rgba(0,0,0,0.12)] dark:bg-white/15"
					: "text-label-2 hover:text-label"
			}`}
		>
			{label}
		</button>
	)
}
