import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";

interface ConfirmDialogProps {
	isOpen: boolean;
	title: string;
	message?: string;
	confirmLabel?: string;
	onConfirm: () => void;
	onClose: () => void;
}

export default function ConfirmDialog({
	isOpen,
	title,
	message,
	confirmLabel = "Delete",
	onConfirm,
	onClose,
}: ConfirmDialogProps) {
	return (
		<Dialog open={isOpen} onClose={onClose} className="relative z-50">
			<div className="fixed inset-0 bg-black/50" aria-hidden="true" />
			<div className="fixed inset-0 flex items-center justify-center p-4">
				<DialogPanel className="bg-[var(--qbt-bg-secondary)] border border-[var(--qbt-border)] rounded-lg w-full max-w-sm shadow-xl p-6 space-y-4">
					<DialogTitle className="text-lg font-semibold text-[var(--qbt-text-primary)] break-words">
						{title}
					</DialogTitle>
					{message && (
						<p className="text-sm text-[var(--qbt-text-secondary)]">
							{message}
						</p>
					)}
					<div className="flex justify-end gap-2 pt-2">
						<button
							type="button"
							onClick={onClose}
							data-autofocus
							className="px-4 py-2 bg-[var(--qbt-bg-tertiary)] hover:bg-[var(--qbt-bg-primary)] text-[var(--qbt-text-primary)] rounded transition-colors"
						>
							Cancel
						</button>
						<button
							type="button"
							onClick={() => {
								onClose();
								onConfirm();
							}}
							className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded transition-colors"
						>
							{confirmLabel}
						</button>
					</div>
				</DialogPanel>
			</div>
		</Dialog>
	);
}
