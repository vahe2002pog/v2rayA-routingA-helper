v2rayA RoutingA Helper ? browser extension

Features
- Login to v2rayA and save the JWT token in extension storage.
- Start or stop the core with explicit buttons; no automatic status polling.
- Manage browser proxy settings and toggle proxying for the current site.
- View contacted domains and copy their hostnames.

Install
1. Open chrome://extensions and enable Developer mode.
2. Choose "Load unpacked" and select this folder.

Configuration
- Set Server URL to your v2rayA address (default http://192.168.1.1:2017).
- Log in with the account created on the server.
- Configure browser proxy host, port, protocol and domains in Settings.

Notes
- RoutingA configuration tabs, editing and compaction have been removed.
- The extension does not fetch or write /api/routingA.
- Panel API requests only run on explicit login, start or stop clicks (/api/login and /api/v2ray).
- Opening the popup, hovering buttons and changing browser proxy settings do not call the panel API.
- Enter the proxy port manually; automatic port retrieval has been removed.
- Explicit API requests have an 8-second client timeout, no retries, and duplicate-click protection.
- The authentication token is stored locally in browser storage.
