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
