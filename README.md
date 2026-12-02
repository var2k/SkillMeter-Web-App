# SkillMeter — Intelligent Skill Assessment, Performance Analysis & Learning Recommendation Platform

**SkillMeter** is a modern, responsive web application engineered to evaluate candidates across technical and professional skills, accurately classifying proficiency into **Beginner**, **Intermediate**, **Advanced**, and **Expert** tiers.

Unlike ordinary MCQ quiz websites, SkillMeter implements multi-dimensional assessments (scenario evaluation, code output prediction, architectural debugging, and practical problem solving) coupled with an anti-cheat server-side scoring engine and minimum competency practical gates.

---

## 🛠 Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router, React 18, TypeScript)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with subtle shadows and rounded cards
- **Design System**: Modern SaaS aesthetic with navy (`#0f172a`), blue (`#2563eb`), and purple (`#7c3aed`) accents
- **UI Components**: Headless primitives, Lucide React icons
- **Database & Auth**: [Supabase](https://supabase.com/) PostgreSQL + Supabase Auth
- **Charts & Visualizations**: Recharts
- **Validation**: Zod

---

## 📁 Project Architecture

```
SkillMeter/
├── public/                 # Static assets, logos, and icons
├── src/
│   ├── app/
│   │   ├── (public)/       # Landing page, /about, /skills catalog
│   │   ├── (auth)/         # /login, /register, /forgot-password
│   │   ├── dashboard/      # Candidate dashboard, /my-skills, /history, /profile
│   │   ├── assessment/     # [skillId] active assessment runner & /result
│   │   ├── analysis/       # [attemptId] granular performance & mistake diagnostics
│   │   ├── roadmap/        # [skillId] tailored learning improvement roadmaps
│   │   ├── admin/          # Admin portal (skills, questions, users, analytics)
│   │   └── api/            # Server-side assessment, submission, and report APIs
│   ├── components/         # Modular layout, home, skills, assessment, and UI elements
│   ├── services/           # Scoring, assessment, analysis, recommendation, and report services
│   ├── lib/                # Supabase clients, auth utilities, and constants
│   ├── types/              # TypeScript domain models (user, skill, question, assessment)
│   └── utils/              # Calculation, formatting, and helper utilities
├── supabase/
│   ├── migrations/         # Normalized PostgreSQL schema and RLS security rules
│   └── seed/               # Initial seed data for questions, categories, and skills
└── ...config files
```

---

## 🚀 Development Roadmap

- [x] **Phase 1: Foundation & Public Discovery**
  - Next.js 14 + TypeScript setup
  - Design system configuration (Tailwind, color palette, custom shadows)
  - Navigation bar and responsive mobile drawer
  - Homepage: Hero section, quick search, popular skills, categories showcase, methodology pipeline, benefits, sample testimonials
  - Full Skill Catalog with search, category filtering, and skill cards
  - Methodology & Evaluation standards page (`/about`)
  - Verified static compilation with zero build errors

- [ ] **Phase 2: Supabase Integration & Authentication**
  - Supabase client & server-side SSR helper
  - Normalized database migrations (`profiles`, `categories`, `skills`, `questions`, `attempts`, `scores`, `recommendations`)
  - Row Level Security (RLS) policies
  - Authentication flow: Sign In, Sign Up, Forgot Password, Protected routes

- [ ] **Phase 3: Assessment Engine & 60-Question Bank**
  - 20 reviewed, categorized questions for Excel
  - 20 reviewed, categorized questions for Python
  - 20 reviewed, categorized questions for SQL
  - Interactive exam runner with question drawer, timer, review mode, and answer selection

- [ ] **Phase 4: Performance Analysis & Mistake Categorization**
  - Server-side scoring engine with practical competency gating
  - 4-Tier proficiency classifier (Beginner, Intermediate, Advanced, Expert)
  - Mistake breakdown: Conceptual, Logical, Syntax, Application, Calculation
  - Radar & bar charts of strengths vs weaknesses

- [ ] **Phase 5: Personalized Learning Roadmaps & Candidate Dashboard**
  - Dynamic roadmap generator based on identified knowledge gaps
  - Candidate profile, skill history, and downloadable PDF report summaries

- [ ] **Phase 6: Admin Dashboard & Platform Security**
  - Admin CRUD for skills, topics, questions, and answer keys
  - Candidate analytics and system monitoring

---

## 💻 Getting Started Locally

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables (.env.local)
cp .env.example .env.local

# 3. Start development server
npm run dev

# 4. Run production build
npm run build
```

