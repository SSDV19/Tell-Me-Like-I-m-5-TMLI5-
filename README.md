# 🧠 ELI5 — Explain Like I'm 5

An AI-powered topic simplifier built with React + Vite + Claude API.
Paste any complex topic and get a clear explanation at 3 levels: Kid, Student, or Engineer.

---

## Features

- **3 explanation levels** — Kid, Student, Engineer with color-coded themes
- **Concept diagram** — auto-generated SVG showing how key ideas connect
- **Key takeaways + fun facts** — structured output for every explanation
- **All 3 levels at once** — parallel API calls, side-by-side comparison view
- **History sidebar** — browser localStorage with timestamps
- **Copy to clipboard** — export any explanation instantly
- **Responsive** — works on mobile and desktop

---

## Quick Start

### 1. Clone & install

```bash
git clone <your-repo>
cd eli5-app
npm install
```

### 2. Add your API key

```bash
cp .env.example .env.local
```

Edit `.env.local`:
```
VITE_ANTHROPIC_API_KEY=sk-ant-your-key-here
```

> Or just enter your key in the Settings modal when the app opens.

### 3. Run dev server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## Build for production

```bash
npm run build
npm run preview
```

---

## Project Structure

```
eli5-app/
├── index.html
├── vite.config.js
├── package.json
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx              # Entry point
    ├── App.jsx               # Root component + state wiring
    ├── App.module.css
    ├── components/
    │   ├── Header             # Top bar with history + settings buttons
    │   ├── LevelPicker        # Kid / Student / Engineer selector
    │   ├── SearchBar          # Input + Explain button + Explain All
    │   ├── TopicPills         # Quick-pick suggested topics
    │   ├── OutputPanel        # Single-level result display
    │   ├── AllLevelsView      # Side-by-side 3-level comparison
    │   ├── ConceptDiagram     # SVG concept map renderer
    │   ├── HistorySidebar     # localStorage history panel
    │   └── SettingsModal      # API key entry modal
    ├── hooks/
    │   └── useExplain.js      # Central state machine + API orchestration
    ├── lib/
    │   ├── api.js             # Anthropic API client + prompt builder
    │   ├── constants.js       # Level configs, suggested topics, model
    │   └── history.js         # localStorage history CRUD
    └── styles/
        └── global.css         # Design tokens + reset + base styles
```

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite | Build tool + dev server |
| CSS Modules | Scoped component styles |
| Lucide React | Icons |
| Anthropic API | Claude claude-sonnet-4-20250514 |

---

## API Key Security

Your API key is stored in `localStorage` in your browser. It is only ever sent to `api.anthropic.com` directly from your browser. It is never sent to any other server.

For a production deployment, consider routing API calls through your own backend to keep the key server-side.

---

## License

MIT
