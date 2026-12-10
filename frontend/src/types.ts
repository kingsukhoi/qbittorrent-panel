export interface File {
	Availability: number;
	Index: number;
	IsSeed: boolean;
	Name: string;
	PieceRange: number[];
	Priority: number;
	Progress: number;
	SizeBytes: number;
}

export interface Tracker {
	Tier: number;
	Url: string;
	Status: string;
	Peers: number;
	Seeds: number;
	Leeches: number;
	TimesDownloaded: number;
	Message: string;
}

/** A server whose torrents could not be fetched for the latest poll. */
export interface UnavailableServer {
	Server: string;
	Message: string;
}

export interface Torrent {
	Server: string;
	Name: string;
	Category: string;
	Ratio: number;
	InfoHashV1: string;
	Comment: string;
	RootPath: string;
	SavePath: string;
	SizeBytes: number;
	TrackerUrl: string;
	Trackers: Tracker[];
	Files: File[];
	AddedOn: number;
	State: string;
}

export interface Category {
	Name: string;
	Path: string;
	Servers: string[];
}

export interface RssArticle {
	Id: string;
	Title: string;
	Link: string;
	TorrentUrl: string;
	Date: string;
	Description: string;
	IsRead: boolean;
}

export interface RssFeed {
	Server: string;
	Path: string;
	Uid: string;
	Url: string;
	Title: string;
	LastBuildDate: string;
	IsLoading: boolean;
	HasError: boolean;
	Articles: RssArticle[];
}

export interface RssRuleInput {
	Enabled: boolean;
	MustContain: string;
	MustNotContain: string;
	UseRegex: boolean;
	EpisodeFilter: string;
	SmartFilter: boolean;
	AffectedFeeds: string[];
	AssignedCategory: string;
	SavePath: string;
	AddPaused: boolean | null;
	IgnoreDays: number;
}

export interface RssRule extends RssRuleInput {
	Server: string;
	Name: string;
	LastMatch: string;
}

export interface RssSettings {
	Server: string;
	ProcessingEnabled: boolean;
	AutoDownloadingEnabled: boolean;
	RefreshIntervalMinutes: number;
}

export interface RssMatch {
	Feed: string;
	Titles: string[];
}
