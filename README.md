# PatchWave

**Phased patch deployment ring planner** — organize servers into pilot, dev, staging, and production rings, track patch status, and export campaign JSON for change tickets.

Built for the monthly patch Tuesday workflow: know what's patched, what's waiting, and what's blocked before you touch production.

## Screenshots

| View | Preview |
|------|---------|
| Overview | ![Patch ring dashboard with campaign stats](media/overview.png) |

![PatchWave overview](media/overview.png)

## What it does

| Feature | Purpose |
|---------|---------|
| **Ring tiers** | Pilot → Dev → Staging → Prod rollout model |
| **Campaign tracking** | Name and KB/advisory per patch wave |
| **Status board** | Pending, in-progress, complete, failed per server |
| **JSON export** | Attach campaign data to CAB or ticketing systems |

## Run

No build step. Data persists in browser localStorage.

### Linux

```bash
git clone <your-repo-url>
cd PatchWave
python3 -m http.server 8080
```

Open http://localhost:8080

### Windows

```powershell
git clone <your-repo-url>
cd PatchWave
python -m http.server 8080
```

Open http://localhost:8080

### macOS

```bash
git clone <your-repo-url>
cd PatchWave
python3 -m http.server 8080
open http://localhost:8080
```

## Project structure

```
PatchWave/
├── index.html
├── css/styles.css
├── js/app.js
├── media/
└── README.md
```

## Security & privacy

- All data stored in **browser localStorage** only
- Example hostnames use generic `srv-*.example.com` placeholders
- Export JSON for team backups — store in private Git

## License

MIT
