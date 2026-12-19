# Personal Developer Portfolio

Full-Stack Web Development internship project built with **React**, **Vite**, and **Tailwind CSS**, structured to later connect to a **Node.js / Express / MongoDB** contact backend.

## Features

- Responsive dark-mode UI with navigation, hero section, projects grid, skills breakdown, and contact form.
- Centralized content in `src/data/portfolioData.js` (projects, skills, and profile links).
- Conditional rendering for project source/demo links (`github` and `live` fields).
- Contact form pre-configured to `POST` JSON to `${VITE_API_URL}/api/contact`.

## Project Structure

```text
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── App.jsx
    ├── index.css
    ├── data/
    │   └── portfolioData.js
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── Projects.jsx
        ├── Skills.jsx
        └── Contact.jsx
```

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables (optional, for contact API)**
   Create a `.env` file in the project root:
   ```env
   VITE_API_URL=http://localhost:5000
   ```

3. **Run the dev server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## Deployment

- **Frontend:** Deploy the repository to Vercel or Netlify (`npm run build`, output directory `dist`).
- **Backend (planned):** Host the Express + MongoDB contact service (e.g., on Render) and set `VITE_API_URL` in your frontend host's environment variables.
