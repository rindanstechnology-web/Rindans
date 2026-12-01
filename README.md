# Rindans

## SEO tooling

This repo enables the [Claude SEO](https://github.com/AgriciDaniel/claude-seo) plugin
(MIT, pinned to `v2.7.1`) for Claude Code via `.claude/settings.json`. When you open
the repo in Claude Code and trust the folder, it asks to install the plugin.

Useful commands once it's installed:

- `/seo audit <url>`: full site audit with a prioritized action plan
- `/seo page <url>`: single-page analysis
- `/seo technical <url>`, `/seo schema <url>`, `/seo geo <url>`, `/seo local <url>`

To upgrade, change `ref` in `.claude/settings.json` to a newer release tag.

## YouTube Automation Agent

`youtube-automation-agent/` is a vendored copy of
[darkzOGx/youtube-automation-agent](https://github.com/darkzOGx/youtube-automation-agent)
(MIT, see its `LICENSE`), imported at upstream commit `f63f018` (v2.12.0).

Local change from upstream: `utils/ai-video-generator.js` adds `fps=30` after
`setpts` in the Ken Burns filter so FFmpeg 7's `xfade` gets a constant frame rate
(without it, Ken Burns slideshow rendering fails).

```bash
cd youtube-automation-agent
npm install
npm run demo   # dashboard at http://localhost:3456, no API keys needed
npm test
```

Its `.github/` folder is kept for reference only; GitHub only runs workflows from the
repo root, so its CI does not run here.
