interface Props {
	page: number
	isActive: boolean
	onClick: (page: number) => void
	label: string
}

export default function PaginationButton({ page, isActive, onClick, label }: Props) {
	return (
		<button
			type="button"
			onClick={() => onClick(page)}
			aria-label={label}
			aria-current={isActive ? "page" : undefined}
			className={`flex h-11 w-11 items-center justify-center rounded-full text-sm font-medium tabular-nums transition-colors ${
				isActive ? "bg-label text-bg shadow-soft" : "bg-fill text-label-2 hover:bg-fill-2 hover:text-label"
			}`}
		>
			{page}
		</button>
	)
}
