# Babalola Emmanuel — Personal Website

A personal website bringing together my background, education, practical experience, projects, interests and ways to connect.

**Live website:** https://babalola-emmanuel-sheddykid.vercel.app/

Built with **Next.js 15**, **React 19**, **TypeScript** and **CSS**. The design is responsive, minimal and inspired by Apple's clean visual language, with subtle transitions and support for reduced-motion preferences.

## What's on the website

| Page | What you'll find |
| --- | --- |
| **Home** | Introduction, selected projects and a snapshot of what interests me |
| **About** | Background, areas of interest, practical experience and education |
| **Journey** | Education, industrial training and additional learning |
| **Projects** | Project summaries, problem statements, approaches, technology and links |
| **Beyond Technology** | Football, Fantasy Premier League, music, tech entertainment and chess |
| **Contact** | Email and links to my online profiles |

## Featured projects

### StockfishVision
A browser-based chess analysis tool with Stockfish evaluation, top-three move suggestions, an interactive board, move history, position editing, FEN/PGN support and screenshot-based position import.

- Live app: https://stockfishvision.vercel.app/
- Source: https://github.com/sheddykid/StockfishVision

### GeoLens MCP
A Python-based photo-geolocation research server. It combines image metadata, Gemini visual analysis, OpenStreetMap place data and Wikimedia Commons reference photos to return plausible, evidence-backed location candidates with uncertainty.

- Hosted MCP endpoint: https://geolens-mcp.vercel.app/api/mcp
- Source: https://github.com/sheddykid/geolens-mcp

### Smart IoT-based Household Inventory Management System
A final-year project exploring real-time household inventory monitoring through weight sensors, RFID item identification and cloud connectivity.

- Source: https://github.com/sheddykid/iot-household-inventory-management

### UNI-VERSE
A university-focused learning platform that brings course materials, lecture notes, past questions, quizzes and flashcards together, with department-based access and administrative management.

- Live platform: https://uni-verse.site/

### Gesture-based Communication Device
An assistive-technology project in development. It uses an ESP32 and motion sensors, including an accelerometer and gyroscope, to detect hand gestures and map them to corresponding outputs.

## Beyond technology

The site also reflects interests outside engineering and software:

- **Football and FPL:** Following football and playing Fantasy Premier League. The Beyond Technology page includes an expandable season-trend panel that retrieves public manager history data through the site's API route.
- **Music:** Afrobeats and rap, including artists such as Asake, Olamide, DaniLeigh, BNXN and Eminem.
- **Tech entertainment:** Keeping up with technology-related content, stories and conversations.
- **Chess:** Playing chess and following my games on Chess.com.

## Run locally

### Requirements

- Node.js (LTS recommended)
- npm

### Setup

\`\`\`bash
git clone https://github.com/sheddykid/babalola-emmanuel.git
cd babalola-emmanuel
npm install
npm run dev
\`\`\`

Open http://localhost:3000 in your browser.

### Available scripts

| Command | Description |
| --- | --- |
| \`npm run dev\` | Start the local development server |
| \`npm run build\` | Create a production build |
| \`npm run start\` | Start the production server |
| \`npm run lint\` | Run ESLint |

## Project structure

\`\`\`
app/
├── about/                 # About page
├── api/
│   └── fpl-history/       # Public FPL history data endpoint
├── contact/               # Contact details and online profiles
├── interests/             # Beyond Technology page and FPL trend component
├── journey/               # Education and experience timeline
├── projects/              # Project case studies
├── globals.css            # Global styles and responsive design
├── layout.tsx             # Root layout, metadata and site shell
├── page.tsx               # Homepage
└── site-nav.tsx            # Active-state navigation
\`\`\`

## Fantasy Premier League data

The FPL trend panel requests data from \`/api/fpl-history\`. That route reads the public Fantasy Premier League manager history and entry endpoints for entry **2451350**, then returns the manager summary and gameweek rank/points history.

The route uses Next.js response caching. FPL data availability depends on the upstream public service; if that service is unavailable, the website can show an error state and allow the visitor to retry. No FPL login credentials are stored by this project.

## Deployment

The website is configured for deployment on **Vercel**.

1. Import this GitHub repository into Vercel.
2. Keep the project root at the repository root.
3. Use the Next.js framework preset.
4. Deploy.

The site does not require Supabase or a private admin dashboard. Website content is maintained in the repository's source files.

## Accessibility and privacy

- Responsive layouts for desktop and mobile.
- Keyboard-accessible skip navigation and visible focus styles.
- Active navigation state and semantic page landmarks.
- Reduced-motion preferences are respected.
- Public-facing content avoids publishing a private street address or personal phone number.

## Maintainer

**Babalola Emmanuel**

- Website: https://babalola-emmanuel-sheddykid.vercel.app/
- GitHub: https://github.com/sheddykid
- LinkedIn: https://www.linkedin.com/in/babalola-emmanuel-89a0b330b/
- Email: e.timilehinbabalola@gmail.com
