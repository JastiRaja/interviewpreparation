# Interactive Learning Platform

Interview-focused learning app with **25 topics** across frontend, backend, platform, and interview prep. Core tracks load from data-driven JSON (`fullstackTracks`) with theory, key points, interview Q&A, and code examples; React also includes live demos (counter, todo list, practical drills).

## 🚀 Features

**Primary tech tracks (concept counts)**

- **React.js** — 70 concepts (hooks, performance, patterns) + interactive demos
- **TypeScript** — 66 concepts
- **Node.js** — 88 concepts
- **Git & GitHub** — 48 concepts
- **Next.js** — 30 concepts
- **Tailwind CSS** — 54 concepts
- **Java** — 54 concepts
- **Java Full Stack (2+ YOE)** — dedicated interview Q&A track (React, Spring, SQL, scenarios, HR)

**Additional modules** (registry): SQL, HTTP, auth, containers, caching, security, NoSQL, observability, system design, DSA, frontend engineering, cloud, behavioral, AI engineering, Golang, Python, CS fundamentals, and more.

Each concept typically includes:

- 📚 Theory (what / why / how)
- 💡 Key points and best practices
- 🎯 Interview questions and answers
- 💻 Code examples (and React live demos where wired)

**App capabilities:** grouped home by category, global concept search, progress saved in `localStorage`, interview drill mode, lazy-loaded modules.

## 🛠️ Tech Stack

- **React 19** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Framer Motion** for animations

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🚀 Deployment to Vercel

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with your GitHub account
   - Click "Add New Project"
   - Import your repository
   - Vercel will auto-detect Vite settings
   - Click "Deploy"

3. **That's it!** Your app will be live in minutes.

### Option 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Login to Vercel
vercel login

# Deploy (from project root)
vercel

# For production deployment
vercel --prod
```

## 📝 Vercel Configuration

The project includes a `vercel.json` file with:

- Build command: `npm run build`
- Output directory: `dist`
- Framework: Vite
- SPA routing configuration (all routes redirect to index.html)

## 🌐 Environment Variables

If you need environment variables:

1. Go to your Vercel project settings
2. Navigate to "Environment Variables"
3. Add your variables
4. Redeploy

## 📁 Project Structure

```
├── src/
│   ├── config/moduleRegistry.ts   # All 25 topics + lazy loaders
│   ├── components/
│   │   ├── ModuleLoader.tsx
│   │   ├── FullStackTrackView.tsx
│   │   ├── *Module.tsx            # Thin shells for legacy JSON tracks
│   │   └── react/ReactDemos.tsx   # Interactive React demos
│   ├── data/fullstackTracks/      # JSON sections per topic
│   ├── search/conceptIndex.ts
│   ├── App.tsx
│   └── main.tsx
├── scripts/                       # extract / audit / patch track data
├── vercel.json
├── vite.config.ts
└── package.json
```

## 🎓 Learning Modules

- **React.js** — Components, hooks, state, performance, practical patterns
- **TypeScript** — Types, generics, utility types, TS in React
- **Node.js** — Runtime, Express, databases, auth, deployment
- **Git & GitHub** — Version control, branching, collaboration
- **Next.js** — App Router, RSC, data fetching, SEO, deployment
- **Tailwind / Java / Interview tracks** — See registry and `src/data/fullstackTracks/`

## 📄 License

MIT

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.