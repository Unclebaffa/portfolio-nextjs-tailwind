# Alhassan's Professional Portfolio

A premium, high-performance portfolio website built using Next.js 16 (App Router), React 19, and Tailwind CSS v4. Designed with rich dark aesthetics, glassmorphism, responsive navigation, and interactive form handling to present projects and skills in a modern, elegant web experience.

---

## 🚀 Tech Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Fonts**: [Geist](https://vercel.com/font) (Sans & Mono)
- **Deployment**: [Vercel](https://vercel.com/)

---

## ✨ Features

- **Responsive Navigation**: Adaptive desktop-to-mobile navigation bar with smooth scroll anchors.
- **Hero Landing Area**: Eye-catching main introduction utilizing dark colors and subtle gradients.
- **Detailed About Me**: Dedicated section outlining backgrounds, career goals, and capabilities.
- **Interactive Skills Matrix**: Categorized and styled skill levels mapping out core proficiencies.
- **Projects Grid**: Mapping over static project constants rendering interactive, clean glassmorphic cards.
- **Interactive Contact Form**: Custom form with validation states, loader animations, simulated submit, and client-side success panel responses.
- **Full SEO & Social Optimization**: Comprehensive meta headers, keywords, and OpenGraph/Twitter previews.

---

## 🌿 Git Branching Workflow & Feature Implementation

The project implementation followed a structured Git workflow, implementing features in isolated branches and merging them via Pull Requests to ensure code quality and stability.

### Feature Branches Used:
- **`feature/layout-and-design`**: Established the dark-mode layout design system, typography foundations, custom scrollbars, global layouts, and navigation components.
- **`feature/projects-and-contact`**: Created the core interactive elements including the projects grid layout, custom `ProjectCard` badges, and the interactive `ContactSection` form with client-side state handling.

---

## 🛠️ Local Setup Instructions

Follow these step-by-step instructions to clone the repository and run the application locally on your machine.

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18.x or later recommended) and `npm` installed.

### Step-by-Step Guide
1. **Clone the Repository**
   ```bash
   git clone <your-repository-url>
   cd alhassans-portfolio
   ```

2. **Install Dependencies**
   Install the required packages using npm:
   ```bash
   npm install
   ```

3. **Run the Development Server**
   Start the Next.js development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

4. **Run Production Build & Verification**
   Verify the codebase builds cleanly for production:
   ```bash
   npm run build
   npm run start
   ```
