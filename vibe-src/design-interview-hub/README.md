# Design interview hub (public version)

Source of the Build "Design interview hub" embed (`vibe-4`). The UI is the internal hub's source; every piece of content (levels, skills, capabilities, questions, whiteboard prompts, the review example, and the packaged skill's references) is fictional sample content written for the portfolio. Never copy the internal `data/*.json`, `reference/` or skill references in here.

- Content: `scripts/sample_data.py`, `scripts/sample_whiteboard.py`. The skill references are generated from them by `scripts/build_skill.py`.
- Build: `npm install`, then `npm run build` (writes `data/`, the skill zip and `dist/`).
- Publish: replace `public/vibe/design-interview-hub/` with `dist/` (`index.html` + `fonts/`). React and fonts are bundled locally, no CDN.
- The "fictional example" note lives only in the Lightbox description in `src/data/portfolio.js`, not in the app.
