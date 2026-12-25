# qbittorrent-panel

A web panel that shows and manages torrents across several qBittorrent servers from one place.

## Language

**Apply**:
Writing a **Server**'s **Drafts** to it, then reading its **Server settings** again.
_Avoid_: Save, push, sync

**Draft**:
An edited value for one **Server setting** on one **Server** that has not been applied yet.
_Avoid_: Pending change, staged value

**Initial load**:
The period after a page load, before the panel has first received the data the current route needs to show.
_Avoid_: First startup, boot, splash

**Recheck**:
Making a **Server** re-verify a torrent's downloaded data against the torrent's piece hashes.
_Avoid_: Force recheck, rehash, verify

**Reported value**:
The value a **Server** gives for a **Server setting** when its settings are read. The panel always shows this, never the value it last sent.
_Avoid_: Current value, actual value

**Server**:
One qBittorrent instance the panel is configured to manage, identified by its base URL.
_Avoid_: Client, instance, node

**Server settings**:
The qBittorrent application preferences of one **Server**, as qBittorrent itself defines them. The panel's own setup is not Server settings.
_Avoid_: Preferences, config, configuration, options

**Server-specific setting**:
A **Server setting** whose right value depends on the machine the **Server** runs on, such as its listen port or network interface. It is compared across servers but never copied from one to another.
_Avoid_: Local setting, host setting

**Unapplied change**:
A **Draft** whose **Reported value** after **Apply** differs from the value that was sent, for example because qBittorrent clamped it.
_Avoid_: Rejected change, failed change, didn't stick

**Unavailable server**:
A **Server** whose data could not be fetched for a given request, whatever the cause (refused, timed out, login failed, bad response). Its torrents are left out of that response and it is reported as unavailable.
_Avoid_: Down server, dead server, offline server, unreachable server
