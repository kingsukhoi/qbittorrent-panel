import { CONNECTION_SETTINGS, graphqlField } from "./lib/serverSettings";

export const GET_TORRENTS = `
    query GetTorrents($categories: [String!], $servers: [String!]) {
        Torrents(categories: $categories, servers: $servers) {
            Server
            Name
            Category
            Ratio
            InfoHashV1
            Comment
            RootPath
            SavePath
            SizeBytes
            TrackerUrl
            AddedOn
            State
            Trackers {
                Url
                Status
            }
            Files {
                Availability
                Index
                IsSeed
                Name
                PieceRange
                Priority
                Progress
                SizeBytes
            }
        }
    }
`;

export const GET_TORRENT_TRACKERS = `
    query GetTorrentTrackers($infoHashV1: String!) {
        Torrent(infoHashV1: $infoHashV1) {
            InfoHashV1
            Server
            Trackers {
                Tier
                Url
                Status
                Peers
                Seeds
                Leeches
                TimesDownloaded
                Message
            }
        }
    }
`;

export const GET_CATEGORIES = `
    query GetCategories {
        Categories {
            Name
            Path
            Servers
        }
    }
`;

export const CREATE_CATEGORY = `
    mutation CreateCategory($args: CreateCategoryArgs!) {
        createCategory(args: $args) {
            Success
        }
    }
`;

export const PAUSE_TORRENTS = `
    mutation PauseTorrents($args: PauseTorrentsArgs!) {
        pauseTorrents(args: $args) {
            Success
        }
    }
`;

export const RESUME_TORRENTS = `
    mutation ResumeTorrents($args: ResumeTorrentsArgs!) {
        resumeTorrents(args: $args) {
            Success
        }
    }
`;

export const DELETE_TORRENTS = `
    mutation DeleteTorrents($args: DeleteTorrentsArgs!) {
        deleteTorrents(args: $args) {
            Success
        }
    }
`;

export const RECHECK_TORRENTS = `
    mutation RecheckTorrents($args: RecheckTorrentsArgs!) {
        recheckTorrents(args: $args) {
            Success
        }
    }
`;

export const GET_RSS_FEEDS = `
    query GetRssFeeds($servers: [String!]) {
        RssFeeds(servers: $servers) {
            Server
            Path
            Uid
            Url
            Title
            LastBuildDate
            IsLoading
            HasError
            Articles {
                Id
                Title
                Link
                TorrentUrl
                Date
                Description
                IsRead
            }
        }
    }
`;

export const GET_RSS_RULES = `
    query GetRssRules($servers: [String!]) {
        RssRules(servers: $servers) {
            Server
            Name
            Enabled
            MustContain
            MustNotContain
            UseRegex
            EpisodeFilter
            SmartFilter
            AffectedFeeds
            AssignedCategory
            SavePath
            AddPaused
            IgnoreDays
            LastMatch
        }
    }
`;

export const GET_RSS_SETTINGS = `
    query GetRssSettings {
        RssSettings {
            Server
            ProcessingEnabled
            AutoDownloadingEnabled
            RefreshIntervalMinutes
        }
    }
`;

export const GET_RSS_MATCHING_ARTICLES = `
    query GetRssMatchingArticles($server: String!, $ruleName: String!) {
        RssMatchingArticles(server: $server, ruleName: $ruleName) {
            Feed
            Titles
        }
    }
`;

export const ADD_RSS_FEED = `
    mutation AddRssFeed($server: String!, $url: String!, $path: String) {
        addRssFeed(server: $server, url: $url, path: $path)
    }
`;

export const REMOVE_RSS_FEED = `
    mutation RemoveRssFeed($server: String!, $path: String!) {
        removeRssFeed(server: $server, path: $path)
    }
`;

export const REFRESH_RSS_FEED = `
    mutation RefreshRssFeed($server: String!, $path: String!) {
        refreshRssFeed(server: $server, path: $path)
    }
`;

export const MARK_RSS_READ = `
    mutation MarkRssRead($server: String!, $path: String!, $articleId: String) {
        markRssRead(server: $server, path: $path, articleId: $articleId)
    }
`;

export const SET_RSS_RULE = `
    mutation SetRssRule($server: String!, $name: String!, $rule: RssRuleInput!) {
        setRssRule(server: $server, name: $name, rule: $rule)
    }
`;

export const REMOVE_RSS_RULE = `
    mutation RemoveRssRule($server: String!, $name: String!) {
        removeRssRule(server: $server, name: $name)
    }
`;

export const SET_RSS_SETTINGS = `
    mutation SetRssSettings(
        $server: String!
        $processingEnabled: Boolean
        $autoDownloadingEnabled: Boolean
        $refreshIntervalMinutes: Int
    ) {
        setRssSettings(
            server: $server
            processingEnabled: $processingEnabled
            autoDownloadingEnabled: $autoDownloadingEnabled
            refreshIntervalMinutes: $refreshIntervalMinutes
        )
    }
`;

// Every Connection setting except the write-only proxy password, which the
// server never sends.
export const GET_SERVER_SETTINGS = `
    query GetServerSettings($servers: [String!]) {
        ServerSettings(servers: $servers) {
            Server
${CONNECTION_SETTINGS.filter((def) => def.kind.type !== "password")
	.map((def) => `            ${graphqlField(def.key)}`)
	.join("\n")}
        }
    }
`;

export const SET_SERVER_SETTINGS = `
    mutation SetServerSettings($server: String!, $settings: ServerSettingsInput!) {
        setServerSettings(server: $server, settings: $settings)
    }
`;
