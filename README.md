# AI Atlas

> Learn AI. In order.
https://pro-ai-ten.vercel.app/
A structured educational website for learning artificial intelligence — from complete beginner to reading research papers. Built with Next.js 14 (App Router), Tailwind CSS, and Supabase.

---

## Quick Start

### 1. Install dependencies

```bash
cd ai-atlas
npm install
```

### 2. Set up Supabase

1. Create a free project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run the contents of `supabase/schema.sql`
3. Copy your project URL and anon key from **Settings → API**
4. Create `.env.local`:

```bash
cp .env.local.example .env.local
# Edit .env.local with your Supabase credentials
```

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Project Structure

```
ai-atlas/
├── app/                          # Next.js App Router pages
│   ├── page.tsx                  # Homepage
│   ├── layout.tsx                # Root layout (Navbar + Footer)
│   ├── tracks/
│   │   ├── page.tsx              # Tracks overview
│   │   └── [track]/
│   │       ├── page.tsx          # Individual track (beginner/intermediate/advanced)
│   │       └── [module]/
│   │           └── page.tsx      # Individual module page
│   ├── math/page.tsx             # Math foundations hub
│   ├── library/
│   │   ├── page.tsx              # Paper library with filtering
│   │   └── [slug]/page.tsx       # Individual paper page
│   ├── resources/page.tsx        # Curated resources
│   ├── glossary/page.tsx         # Searchable glossary
│   ├── guides/page.tsx           # Guides hub
│   ├── dashboard/page.tsx        # Authenticated dashboard
│   └── auth/
│       ├── login/page.tsx        # Login
│       ├── signup/page.tsx       # Sign up
│       └── callback/route.ts     # OAuth/email callback
│
├── components/
│   ├── layout/                   # Navbar, Footer
│   ├── tracks/                   # TrackCard, ModuleCard, ProgressBar, MathConnectionBox
│   ├── papers/                   # PaperCard
│   └── ui/                       # DarkModeToggle, SearchDialog, FilterPills, TopicTag
│
├── data/                         # JSON data files (source of truth)
│   ├── tracks/
│   │   ├── beginner.json
│   │   ├── intermediate.json
│   │   └── advanced.json
│   ├── papers.json               # 24 landmark papers
│   ├── resources.json            # 13 curated resources
│   ├── glossary.json             # 34 terms with analogies
│   ├── math.json                 # 6 math topics with subtopics & links
│   └── guides.json               # 5 guide stubs
│
├── lib/
│   ├── types.ts                  # TypeScript interfaces
│   ├── data.ts                   # Data loading functions
│   ├── db.ts                     # Supabase database helpers
│   ├── utils.ts                  # cn() helper
│   └── supabase/
│       ├── client.ts             # Browser Supabase client
│       └── server.ts             # Server Supabase client
│
├── styles/globals.css            # CSS variables, Tailwind, component classes
├── middleware.ts                  # Auth session refresh + route protection
├── supabase/schema.sql           # Database migration (run in Supabase SQL Editor)
├── MDX_SETUP.md                  # Guide for adding MDX module content
└── .env.local.example            # Environment variables template
```

## Features

- **3 learning tracks** — Beginner (7 modules), Intermediate (9), Advanced (10)
- **Paper library** — 24 landmark papers with summaries, filtering by category/difficulty
- **Math foundations** — 6 topics with AI connections, subtopics, and external links
- **Glossary** — 34 terms with definitions and everyday analogies
- **Resources** — 13 curated courses, blogs, tools with type/level filtering
- **Global search** — Cmd+K fuzzy search across all content (Fuse.js)
- **Dark mode** — System-aware with localStorage persistence
- **Auth + Dashboard** — Supabase auth, progress tracking, paper bookmarks
- **Responsive** — Mobile-first with collapsible nav

## Auth & Dashboard

The dashboard is protected by Supabase auth via middleware. Users can:

- Track module completion (not started → in progress → complete)
- Bookmark papers and resources
- See progress bars per track
- Continue where they left off

Database tables are created by `supabase/schema.sql` with Row Level Security
so users can only access their own data.

## Adding Module Content (MDX)

See [MDX_SETUP.md](./MDX_SETUP.md) for step-by-step instructions. In short:

1. `npm install @next/mdx @mdx-js/loader @mdx-js/react`
2. Update `next.config.js` with the MDX plugin
3. Create `content/tracks/{track}/{module}.mdx` files
4. Add one dynamic import in the module page component

The project is designed so MDX slots in without touching existing routes.

## Deployment

Run the complete release check locally:

```bash
npm run check
```

The repository includes:

- `vercel.json` for reproducible Vercel installs and builds
- `.nvmrc` pinned to Node.js 20
- a GitHub Actions workflow that runs lint, type checking, tests, and build
- a generated sitemap, robots policy, web manifest, and social preview

For Vercel, import the repository and add:

```text
NEXT_PUBLIC_SITE_URL=https://your-domain.example
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

Pull requests and pushes to `main` are validated automatically before release.

---

Built with Next.js · Tailwind CSS · Supabase · TypeScript
