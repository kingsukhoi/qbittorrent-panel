package qbClient

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"sort"
	"strings"
)

// RssArticle is a single article from an RSS feed.
// https://github.com/qbittorrent/qBittorrent/wiki/WebUI-API-(qBittorrent-4.1)#get-all-items
type RssArticle struct {
	Id          string `json:"id"`
	Title       string `json:"title"`
	Link        string `json:"link"`
	TorrentURL  string `json:"torrentURL"`
	Date        string `json:"date"`
	Description string `json:"description"`
	IsRead      bool   `json:"isRead"`
}

// RssFeed is an RSS feed configured in qBittorrent. Path is the full item path
// (folders joined with `\`), which is what qBittorrent expects for itemPath args.
type RssFeed struct {
	Path          string       `json:"-"`
	Uid           string       `json:"uid"`
	Url           string       `json:"url"`
	Title         string       `json:"title"`
	LastBuildDate string       `json:"lastBuildDate"`
	IsLoading     bool         `json:"isLoading"`
	HasError      bool         `json:"hasError"`
	Articles      []RssArticle `json:"articles"`
}

// RssRule is an RSS auto-downloading rule.
type RssRule struct {
	Name             string   `json:"-"`
	Enabled          bool     `json:"enabled"`
	MustContain      string   `json:"mustContain"`
	MustNotContain   string   `json:"mustNotContain"`
	UseRegex         bool     `json:"useRegex"`
	EpisodeFilter    string   `json:"episodeFilter"`
	SmartFilter      bool     `json:"smartFilter"`
	AffectedFeeds    []string `json:"affectedFeeds"`
	AssignedCategory string   `json:"assignedCategory"`
	SavePath         string   `json:"savePath"`
	AddPaused        *bool    `json:"addPaused"`
	IgnoreDays       int      `json:"ignoreDays"`
	LastMatch        string   `json:"lastMatch"`
}

// rssRuleTorrentParams is the newer (qBittorrent 4.6+/5.x) location of category/save path.
type rssRuleTorrentParams struct {
	Category string `json:"category"`
	SavePath string `json:"save_path"`
	Stopped  *bool  `json:"stopped"`
}

// RssPrefs is the subset of application preferences that controls RSS.
type RssPrefs struct {
	ProcessingEnabled      bool `json:"rss_processing_enabled"`
	AutoDownloadingEnabled bool `json:"rss_auto_downloading_enabled"`
	RefreshIntervalMinutes int  `json:"rss_refresh_interval"`
}

func (c *Client) rssGet(ctx context.Context, apiPath string, query url.Values) ([]byte, error) {
	path := c.BasePath.JoinPath(apiPath)
	if query != nil {
		path.RawQuery = query.Encode()
	}

	req, err := http.NewRequestWithContext(ctx, http.MethodGet, path.String(), nil)
	if err != nil {
		return nil, err
	}
	c.attachAuthHeader(req)

	resp, err := httpClient.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()

	body, err := io.ReadAll(resp.Body)
	if err != nil {
		return nil, err
	}
	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("%s: %d %s", apiPath, resp.StatusCode, strings.TrimSpace(string(body)))
	}
	return body, nil
}

func (c *Client) rssPost(ctx context.Context, apiPath string, data url.Values) error {
	path := c.BasePath.JoinPath(apiPath)

	req, err := http.NewRequestWithContext(ctx, http.MethodPost, path.String(), strings.NewReader(data.Encode()))
	if err != nil {
		return err
	}
	c.attachAuthHeader(req)
	req.Header.Set("Content-Type", "application/x-www-form-urlencoded; charset=UTF-8")

	resp, err := httpClient.Do(req)
	if err != nil {
		return err
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		body, _ := io.ReadAll(resp.Body)
		msg := strings.TrimSpace(string(body))
		if msg == "" {
			msg = resp.Status
		}
		return fmt.Errorf("%s: %s", apiPath, msg)
	}
	return nil
}

// GetRssFeeds returns every feed (flattened out of folders), including articles.
func (c *Client) GetRssFeeds(ctx context.Context) ([]RssFeed, error) {
	body, err := c.rssGet(ctx, "/api/v2/rss/items", url.Values{"withData": {"true"}})
	if err != nil {
		return nil, err
	}

	var root map[string]json.RawMessage
	if err = json.Unmarshal(body, &root); err != nil {
		return nil, err
	}

	feeds := make([]RssFeed, 0)
	if err = flattenRssItems(root, "", &feeds); err != nil {
		return nil, err
	}

	sort.Slice(feeds, func(i, j int) bool { return feeds[i].Path < feeds[j].Path })
	return feeds, nil
}

// flattenRssItems walks the nested folder structure. A feed is an object with a
// string "uid" field; anything else is a folder.
func flattenRssItems(items map[string]json.RawMessage, prefix string, out *[]RssFeed) error {
	for name, raw := range items {
		path := name
		if prefix != "" {
			path = prefix + `\` + name
		}

		var probe struct {
			Uid *string `json:"uid"`
		}
		if err := json.Unmarshal(raw, &probe); err == nil && probe.Uid != nil {
			var feed RssFeed
			if err = json.Unmarshal(raw, &feed); err != nil {
				return err
			}
			feed.Path = path
			if feed.Articles == nil {
				feed.Articles = []RssArticle{}
			}
			*out = append(*out, feed)
			continue
		}

		var folder map[string]json.RawMessage
		if err := json.Unmarshal(raw, &folder); err != nil {
			return err
		}
		if err := flattenRssItems(folder, path, out); err != nil {
			return err
		}
	}
	return nil
}

// AddRssFeed adds a feed. path is optional; qBittorrent uses the feed URL/title if empty.
func (c *Client) AddRssFeed(ctx context.Context, feedUrl string, path string) error {
	data := url.Values{}
	data.Set("url", feedUrl)
	if path != "" {
		data.Set("path", path)
	}
	return c.rssPost(ctx, "/api/v2/rss/addFeed", data)
}

// RemoveRssItem removes a feed or folder.
func (c *Client) RemoveRssItem(ctx context.Context, path string) error {
	return c.rssPost(ctx, "/api/v2/rss/removeItem", url.Values{"path": {path}})
}

// RefreshRssItem triggers a refresh of a feed or folder.
func (c *Client) RefreshRssItem(ctx context.Context, itemPath string) error {
	return c.rssPost(ctx, "/api/v2/rss/refreshItem", url.Values{"itemPath": {itemPath}})
}

// MarkRssAsRead marks one article (articleId set) or the whole feed (articleId empty) as read.
func (c *Client) MarkRssAsRead(ctx context.Context, itemPath string, articleId string) error {
	data := url.Values{}
	data.Set("itemPath", itemPath)
	if articleId != "" {
		data.Set("articleId", articleId)
	}
	return c.rssPost(ctx, "/api/v2/rss/markAsRead", data)
}

func (c *Client) getRawRssRules(ctx context.Context) (map[string]map[string]json.RawMessage, error) {
	body, err := c.rssGet(ctx, "/api/v2/rss/rules", nil)
	if err != nil {
		return nil, err
	}
	var raw map[string]map[string]json.RawMessage
	if err = json.Unmarshal(body, &raw); err != nil {
		return nil, err
	}
	return raw, nil
}

// GetRssRules returns all auto-downloading rules, sorted by name.
func (c *Client) GetRssRules(ctx context.Context) ([]RssRule, error) {
	raw, err := c.getRawRssRules(ctx)
	if err != nil {
		return nil, err
	}

	rules := make([]RssRule, 0, len(raw))
	for name, fields := range raw {
		encoded, err := json.Marshal(fields)
		if err != nil {
			return nil, err
		}

		var rule RssRule
		if err = json.Unmarshal(encoded, &rule); err != nil {
			return nil, err
		}
		rule.Name = name
		if rule.AffectedFeeds == nil {
			rule.AffectedFeeds = []string{}
		}

		// Newer qBittorrent versions keep category/save path in torrentParams.
		if tp, ok := fields["torrentParams"]; ok {
			var params rssRuleTorrentParams
			if json.Unmarshal(tp, &params) == nil {
				if params.Category != "" {
					rule.AssignedCategory = params.Category
				}
				if params.SavePath != "" {
					rule.SavePath = params.SavePath
				}
				if params.Stopped != nil {
					rule.AddPaused = params.Stopped
				}
			}
		}

		rules = append(rules, rule)
	}

	sort.Slice(rules, func(i, j int) bool { return rules[i].Name < rules[j].Name })
	return rules, nil
}

// SetRssRule creates or replaces a rule. Fields of an existing rule that this
// panel does not manage are preserved.
func (c *Client) SetRssRule(ctx context.Context, rule RssRule) error {
	if rule.Name == "" {
		return errors.New("rule name is empty")
	}

	existing, err := c.getRawRssRules(ctx)
	if err != nil {
		return err
	}

	def := map[string]any{}
	if prev, ok := existing[rule.Name]; ok {
		for k, v := range prev {
			def[k] = v
		}
	}

	affected := rule.AffectedFeeds
	if affected == nil {
		affected = []string{}
	}

	def["enabled"] = rule.Enabled
	def["mustContain"] = rule.MustContain
	def["mustNotContain"] = rule.MustNotContain
	def["useRegex"] = rule.UseRegex
	def["episodeFilter"] = rule.EpisodeFilter
	def["smartFilter"] = rule.SmartFilter
	def["affectedFeeds"] = affected
	def["ignoreDays"] = rule.IgnoreDays
	// Legacy fields (qBittorrent < 4.6) ...
	def["assignedCategory"] = rule.AssignedCategory
	def["savePath"] = rule.SavePath
	def["addPaused"] = rule.AddPaused

	// ... and newer torrentParams, merged into any existing params.
	params := map[string]any{}
	if prev, ok := def["torrentParams"].(json.RawMessage); ok {
		_ = json.Unmarshal(prev, &params)
	}
	params["category"] = rule.AssignedCategory
	params["save_path"] = rule.SavePath
	if rule.SavePath != "" {
		params["use_auto_tmm"] = false
	}
	if rule.AddPaused != nil {
		params["stopped"] = *rule.AddPaused
	} else {
		delete(params, "stopped")
	}
	def["torrentParams"] = params

	buf := &bytes.Buffer{}
	enc := json.NewEncoder(buf)
	enc.SetEscapeHTML(false)
	if err = enc.Encode(def); err != nil {
		return err
	}

	data := url.Values{}
	data.Set("ruleName", rule.Name)
	data.Set("ruleDef", strings.TrimSpace(buf.String()))
	return c.rssPost(ctx, "/api/v2/rss/setRule", data)
}

// RemoveRssRule deletes a rule.
func (c *Client) RemoveRssRule(ctx context.Context, name string) error {
	return c.rssPost(ctx, "/api/v2/rss/removeRule", url.Values{"ruleName": {name}})
}

// GetRssMatchingArticles returns feed name -> matching article titles for a rule.
func (c *Client) GetRssMatchingArticles(ctx context.Context, ruleName string) (map[string][]string, error) {
	body, err := c.rssGet(ctx, "/api/v2/rss/matchingArticles", url.Values{"ruleName": {ruleName}})
	if err != nil {
		return nil, err
	}
	var result map[string][]string
	if err = json.Unmarshal(body, &result); err != nil {
		return nil, err
	}
	return result, nil
}

// GetRssPrefs reads the RSS-related application preferences.
func (c *Client) GetRssPrefs(ctx context.Context) (*RssPrefs, error) {
	body, err := c.rssGet(ctx, "/api/v2/app/preferences", nil)
	if err != nil {
		return nil, err
	}
	var prefs RssPrefs
	if err = json.Unmarshal(body, &prefs); err != nil {
		return nil, err
	}
	return &prefs, nil
}

// SetRssPrefs updates only the RSS preferences that are non-nil.
func (c *Client) SetRssPrefs(ctx context.Context, processing *bool, autoDownloading *bool, refreshMinutes *int) error {
	prefs := map[string]any{}
	if processing != nil {
		prefs["rss_processing_enabled"] = *processing
	}
	if autoDownloading != nil {
		prefs["rss_auto_downloading_enabled"] = *autoDownloading
	}
	if refreshMinutes != nil {
		if *refreshMinutes < 1 {
			return errors.New("refresh interval must be at least 1 minute")
		}
		prefs["rss_refresh_interval"] = *refreshMinutes
	}
	if len(prefs) == 0 {
		return nil
	}

	encoded, err := json.Marshal(prefs)
	if err != nil {
		return err
	}
	return c.rssPost(ctx, "/api/v2/app/setPreferences", url.Values{"json": {string(encoded)}})
}
