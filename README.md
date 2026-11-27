v2rayA RoutingA Helper ? browser extension

Features
- Login to v2rayA and save the JWT token in extension storage.
- View core status and start or stop the core.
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
- Remaining panel requests use /api/login, /api/touch, /api/v2ray and /api/ports.
- The authentication token is stored locally in browser storage.
