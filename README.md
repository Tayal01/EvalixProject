# Evalix — Programming Assessment Platform

A web-based programming assessment platform built with React. Students can take timed MCQ and coding assessments, 
and admins can manage questions and view the leaderboard.

---

## Features

- Student login and timed assessment (MCQ + Coding)
- Random question selection per attempt
- Auto score calculation and result display
- Leaderboard with rankings
- Admin panel to add, edit, and delete questions
- Protected admin routes
- Responsive design (mobile + desktop)
- Data persisted via localStorage

---

## Tech Stack

| Tech | Purpose |
|------|---------|
| React 19 | UI Framework |
| React Router v7 | Routing |
| Redux Toolkit | State Management |
| Monaco Editor | Code Editor in assessments |
| React Icons | Icons |
| React Toastify | Notifications |
| Vite | Build Tool |
| CSS | Styling (no UI library) |

---

## Project Structure

src/

├── components/

│   ├── AdminNavbar/        # Admin-only navbar

│   ├── Navbar/             # Public navbar

│   ├── Hero/               # Landing page hero

│   ├── Features/           # Features section

│   ├── Footer/             # Footer

│   └── LeaderboardPreview/

├── pages/

│   ├── Home.jsx            # Landing page

│   ├── Login.jsx           # Student login

│   ├── Instruction.jsx     # Pre-assessment instructions

│   ├── Assesment.jsx       # Assessment page

│   ├── Result.jsx          # Score result

│   ├── Leaderboard.jsx     # Rankings

│   ├── AdminDashboard.jsx  # Admin overview

│   └── ManageQuestion.jsx  # Add, edit, delete questions

├── redux/                  # Redux slices and store

├── utils/                  # Storage, scoring, shuffle helpers

├── data/                   # Default question bank

└── styles/                 # Global CSS

---

## Getting Started

```bash
# Clone the repo
git clone https://github.com/Tayal01/evalix.git

# Go into the folder
cd evalix

# Install dependencies
npm install

# Start dev server
npm run dev
```
## Available Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run preview   # Preview production build
npm run lint      # Run ESLint
```
