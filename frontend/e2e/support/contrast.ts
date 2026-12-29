import type { Locator } from "@playwright/test";

/** What a contrast measurement compares, as opaque RGB. */
export interface Contrast {
	ratio: number;
	foreground: string;
	background: string;
}

/**
 * The contrast ratio (WCAG 2) of an element's text, or of its border, against
 * what is behind it. Translucent colors are composited first: every background
 * from the element up to the first opaque one is painted on a canvas, and the
 * text or border color over them. Waits for running color transitions.
 * - "text": the text color on the element's own background
 * - "border": the top border color on the background around the element
 */
export function contrast(element: Locator, of: "text" | "border" = "text"): Promise<Contrast> {
	return element.evaluate(async (el, of) => {
		await Promise.all(el.getAnimations().map((a) => a.finished.catch(() => undefined)));

		const canvas = document.createElement("canvas");
		canvas.width = canvas.height = 1;
		const ctx = canvas.getContext("2d", { willReadFrequently: true });
		if (!ctx) throw new Error("No 2d canvas");
		const read = () => [...ctx.getImageData(0, 0, 1, 1).data];
		const paint = (color: string) => {
			ctx.fillStyle = color;
			ctx.fillRect(0, 0, 1, 1);
		};
		const opaque = (color: string) => {
			ctx.clearRect(0, 0, 1, 1);
			paint(color);
			return read()[3] === 255;
		};

		// Group opacity (e.g. a disabled button) is not composited here.
		for (let node: Element | null = el; node; node = node.parentElement) {
			if (getComputedStyle(node).opacity !== "1") throw new Error("The element or an ancestor is not fully opaque");
		}

		const layers: string[] = [];
		let node: Element | null = of === "border" ? el.parentElement : el;
		for (; node; node = node.parentElement) {
			const color = getComputedStyle(node).backgroundColor;
			layers.unshift(color);
			if (opaque(color)) break;
		}
		if (!node) throw new Error("No opaque background behind the element");

		ctx.clearRect(0, 0, 1, 1);
		for (const layer of layers) paint(layer);
		const background = read();
		const style = getComputedStyle(el);
		paint(of === "border" ? style.borderTopColor : style.color);
		const foreground = read();

		const luminance = (rgb: number[]) => {
			const [r, g, b] = rgb.slice(0, 3).map((v) => {
				const c = v / 255;
				return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
			});
			return 0.2126 * r + 0.7152 * g + 0.0722 * b;
		};
		const [low, high] = [luminance(foreground), luminance(background)].sort((a, b) => a - b);
		const show = (rgb: number[]) => `rgb(${rgb.slice(0, 3).join(" ")})`;
		return { ratio: (high + 0.05) / (low + 0.05), foreground: show(foreground), background: show(background) };
	}, of);
}
