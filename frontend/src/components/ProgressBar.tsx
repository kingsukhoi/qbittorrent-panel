interface ProgressBarProps {
	/** Fraction complete, 0–1 */
	value: number;
	label: string;
	className?: string;
	textClassName?: string;
}

export default function ProgressBar({
	value,
	label,
	className = "h-4",
	textClassName = "text-xs",
}: ProgressBarProps) {
	const percent = `${(value * 100).toFixed(1)}%`;
	return (
		<div className={`relative ${className}`}>
			<progress
				className="qbt-progress"
				max={1}
				value={value}
				aria-label={label}
			>
				{percent}
			</progress>
			<span
				aria-hidden="true"
				className={`absolute inset-0 flex items-center justify-center font-medium text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)] ${textClassName}`}
			>
				{percent}
			</span>
		</div>
	);
}
