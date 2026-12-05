import type { RssFeed, RssMatch, RssRuleInput } from "../types";

// Client-side approximation of qBittorrent's rule matching, run against the
// articles already loaded for the rule's selected feeds. Smart episode filter
// and "ignore days" depend on download history, so they are not applied.

function escapeRegex(s: string): string {
	return s.replace(/[.+^${}()|[\]\\]/g, "\\$&");
}

function wildcardToRegex(token: string): RegExp {
	const pattern = escapeRegex(token).replace(/\*/g, ".*").replace(/\?/g, ".");
	return new RegExp(pattern, "i");
}

function compileRegex(expr: string): RegExp | null {
	try {
		return new RegExp(expr, "i");
	} catch {
		return null;
	}
}

// Wildcard mode: "|" separates alternatives; whitespace within an alternative
// means every token must match.
function matchesWildcard(expr: string, title: string): boolean {
	return expr.split("|").some((alt) => {
		const tokens = alt.trim().split(/\s+/).filter(Boolean);
		return (
			tokens.length > 0 && tokens.every((t) => wildcardToRegex(t).test(title))
		);
	});
}

const episodePattern = /\b(?:s(\d+)[ ._-]?e(\d+)|(\d+)x(\d+))\b/i;

interface EpisodeFilter {
	season: number;
	ranges: string[];
}

// Format: "<season>x<ranges>" with ";"-separated ranges, e.g. "1x2;8-15;5;30-;"
function parseEpisodeFilter(filter: string): EpisodeFilter | null {
	const m = /^\s*(\d+)x(.*)$/i.exec(filter);
	if (!m) return null;
	const ranges = m[2]
		.split(";")
		.map((r) => r.trim())
		.filter(Boolean);
	if (ranges.length === 0 || !ranges.every((r) => /^\d+(-\d*)?$/.test(r))) {
		return null;
	}
	return { season: Number(m[1]), ranges };
}

function matchesEpisodeFilter(filter: EpisodeFilter, title: string): boolean {
	const ep = episodePattern.exec(title);
	if (!ep) return false;
	const season = Number(ep[1] ?? ep[3]);
	const episode = Number(ep[2] ?? ep[4]);

	return filter.ranges.some((r) => {
		const [fromStr, toStr] = r.split("-");
		const from = Number(fromStr);
		if (toStr === undefined) {
			return season === filter.season && episode === from;
		}
		if (toStr === "") {
			// Open-ended range also covers later seasons.
			return (
				season > filter.season || (season === filter.season && episode >= from)
			);
		}
		return (
			season === filter.season && episode >= from && episode <= Number(toStr)
		);
	});
}

export function previewRule(rule: RssRuleInput, feeds: RssFeed[]): RssMatch[] {
	const mustContain = rule.MustContain.trim();
	const mustNotContain = rule.MustNotContain.trim();
	const episodeExpr = rule.EpisodeFilter.trim();

	const compile = (expr: string, field: string) => {
		if (!expr || !rule.UseRegex) return null;
		const re = compileRegex(expr);
		if (!re) throw new Error(`Invalid regular expression in "${field}".`);
		return re;
	};
	const mustRe = compile(mustContain, "Must contain");
	const mustNotRe = compile(mustNotContain, "Must not contain");

	const episodeFilter = episodeExpr ? parseEpisodeFilter(episodeExpr) : null;
	if (episodeExpr && !episodeFilter) {
		throw new Error("Invalid episode filter.");
	}

	const matches = (expr: string, re: RegExp | null, title: string) =>
		re ? re.test(title) : matchesWildcard(expr, title);

	const matchesTitle = (title: string) =>
		(!mustContain || matches(mustContain, mustRe, title)) &&
		(!mustNotContain || !matches(mustNotContain, mustNotRe, title)) &&
		(!episodeFilter || matchesEpisodeFilter(episodeFilter, title));

	return feeds
		.filter((f) => rule.AffectedFeeds.includes(f.Url))
		.map((f) => ({
			Feed: f.Title || f.Path,
			Titles: f.Articles.map((a) => a.Title).filter(matchesTitle),
		}))
		.filter((m) => m.Titles.length > 0);
}
