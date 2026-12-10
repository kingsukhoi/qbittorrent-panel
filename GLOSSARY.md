# qbittorrent-panel

A web panel that shows and manages torrents across several qBittorrent servers from one place.

## Language

**Initial load**:
The period after a page load, before the panel has first received the data the current route needs to show.
_Avoid_: First startup, boot, splash

**Server**:
One qBittorrent instance the panel is configured to manage, identified by its base URL.
_Avoid_: Client, instance, node

**Unavailable server**:
A **Server** whose data could not be fetched for a given request, whatever the cause (refused, timed out, login failed, bad response). Its torrents are left out of that response and it is reported as unavailable.
_Avoid_: Down server, dead server, offline server, unreachable server
