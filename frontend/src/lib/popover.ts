/**
 * Ref callback that promotes an element with `popover="manual"` to the top
 * layer as soon as it mounts.
 *
 * Used for Headless UI `ComboboxOptions` inside a native modal `<dialog>`:
 * Headless's own `anchor` portals the list into `<body>`, which sits under the
 * modal's top layer and is inert. As a top-layer popover the list renders
 * above the dialog and escapes its overflow clipping. Position it with the
 * `.anchored-popover` class (CSS anchor positioning) in `styles.css`.
 *
 * Headless mounts the list only while the combobox is open, so unmounting
 * removes it from the top layer. Keep this function module-level so its
 * identity is stable and React calls it once per mount.
 */
export function showAsPopover(el: HTMLElement | null) {
	if (el && !el.matches(":popover-open")) el.showPopover();
}
