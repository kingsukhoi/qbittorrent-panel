import { useId } from "react";
import Modal from "./Modal";

interface ConfirmDialogProps {
	isOpen: boolean;
	title: string;
	message?: string;
	confirmLabel?: string;
	cancelLabel?: string;
	onConfirm: () => void;
	onClose: () => void;
}

export default function ConfirmDialog({
	isOpen,
	title,
	message,
	confirmLabel = "Delete",
	cancelLabel = "Cancel",
	onConfirm,
	onClose,
}: ConfirmDialogProps) {
	const titleId = useId();
	return (
		<Modal
			isOpen={isOpen}
			onClose={onClose}
			labelledBy={titleId}
			closedBy="any"
			className="max-w-sm p-6 space-y-4"
		>
			<h1
				id={titleId}
				className="text-lg font-semibold text-[var(--qbt-text-primary)] break-words"
			>
				{title}
			</h1>
			{message && (
				<p className="text-sm text-[var(--qbt-text-secondary)]">{message}</p>
			)}
			<div className="flex justify-end gap-2 pt-2">
				<button
					type="button"
					onClick={onClose}
					data-autofocus
					className="px-4 py-2 bg-[var(--qbt-bg-tertiary)] hover:bg-[var(--qbt-bg-primary)] text-[var(--qbt-text-primary)] rounded transition-colors"
				>
					{cancelLabel}
				</button>
				<button
					type="button"
					onClick={() => {
						// Confirm first: onClose alone means the user cancelled.
						onConfirm();
						onClose();
					}}
					className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded transition-colors"
				>
					{confirmLabel}
				</button>
			</div>
		</Modal>
	);
}
