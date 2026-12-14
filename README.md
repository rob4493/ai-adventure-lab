# AILearn

**Live app:** [AILearn](https://ailearnapp.netlify.app/)

AILearn is a mobile-first React app for practicing AI judgment. Learners build prompts, check claims against evidence, and decide when to protect private information or ask a person for help. Guest play does not require an account or API keys.

## Run locally

Use Node.js 22 LTS (22.13 or newer in that line) or Node.js 24 LTS, with npm. From the repository root:

```sh
npm ci
npm run dev
```

Open [localhost:5177](http://localhost:5177/). Use the same hostname and port each time: `localhost` and `127.0.0.1` have separate browser saves. Both the dev server and production preview use port 5177 and stop if it is occupied. In Windows PowerShell, use `npm.cmd` if the execution policy blocks `npm.ps1`.

| Command | Purpose |
| --- | --- |
| `npm test` | Run the Node test suite |
| `npm run lint` | Check the source with ESLint |
| `npm run build` | Create the production site in `dist/` |
| `npm run preview` | Serve the production build after stopping the dev server |

## Learning paths

The landing page links directly to the learning dashboard and Meet the Team. From the dashboard, choose an audience and focus, then play the unlocked lessons in order.

Mission selection keeps the existing mobile layout below 768px, widens to one column at 768px, and adds a progress sidebar at 1024px. Desktop content is centered and capped at 1280px. Desktop mission cards omit repeated decorative Pixel artwork.

| Audience | Playable focuses |
| --- | --- |
| Student | Elementary (grades 3-5), Middle School, High School, College / Adult Learner |
| Everyday User | News & Social Media, Scams & Suspicious Messages, AI Usage & Best Practices, Privacy & Safety |

Job Seeker, Small Business Owner, and Workplace User are previews, not playable paths. The [path catalog](src/data/tracks.js) defines availability and links each focus to its level list.

- Elementary starts with a guided introduction. Scored missions offer a no-penalty first round, hints, or trusted clues.
- High School Hallucination Hunt offers optional verification clues. AI vs Human and Prompt Builder alternate round sets on completed replays. Writing cues are discussion prompts, not proof of authorship.
- The Review Hub offers up to three practice rounds from completed lessons, prioritizing missed concepts. Finishing practice updates skill evidence without changing level scores, stars, or unlocks.

## Progress and accounts

Guest progress is stored in `localStorage` under `ai-learning-progress`, separately for each focus. Completed lessons and finished practice sessions survive reloads; unfinished rounds do not resume. **Reset Progress** affects the selected focus. Clearing browser storage removes all guest progress for that origin.

Accounts are behind a feature flag and shown as coming soon by default. For an account-enabled environment, follow the [Supabase setup guide](supabase/SETUP.md), including email configuration, age policy, and sync limitations. Do not commit local credentials.

## Working on the app

- [Screens](src/screens/) handle navigation views. [Game modes](src/gameModes/) render lessons using [authored round content](src/data/content/).
- [Progress and scoring utilities](src/utils/) handle guest saves, unlocks, replay selection, and review. [Account code](src/account/) handles optional sign-in and cloud sync.
- [App styles](src/index.css) define shared surfaces; [path themes](src/pathThemes.css) and [landing styles](src/screens/landing.css) handle their respective views.
- [Public assets](public/) contain the app icons, web manifest, and service worker.

See the [content guide](CONTENT_GUIDE.md) when authoring lessons and the [roadmap](ROADMAP.md) for upcoming work.
