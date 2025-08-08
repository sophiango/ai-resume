# Developer Portfolio

A modern, responsive developer portfolio built with **Next.js**, **TypeScript**, and **Tailwind CSS**.  
This site showcases projects dynamically loaded from a JSON file, with tag-based filtering, and includes sections for About Me, Education, and Contact Information.

## ✨ Features

- **Dynamic Project Data** – Easily manage and update projects via `projects.json`
- **Tag-based Filtering** – Filter projects by keywords (e.g., AI, Networking, Automation)
- **Responsive UI** – Works seamlessly across desktop and mobile
- **About Me Section** – Short, impactful summary for hiring managers and recruiters
- **Education Section** – Academic background and achievements
- **Contact Information** – LinkedIn, email, and phone with React Icons


## 🛠️ Tech Stack

- **Frontend:** Next.js, React, TypeScript
- **Styling:** Chakra UI
- **Data:** JSON (static, easy to edit)

## 📄 Usage

### 1️⃣ Clone the repo
```
git clone https://github.com/sophiango/ai-resume
cd ai-resume
```

### 2️⃣ Install dependencies
```
npm install
# or
yarn install
```

### 3️⃣ Run the development server
```
npm run dev
# or
yarn dev
Visit http://localhost:3000 in your browser.
```

## 📝 Editing Project Data

1. Open src/data/projects.json
2. Add or modify a project entry:
```
{
  "title": "AI Assistant App",
  "description": "Built a full-stack AI-powered life assistant using Next.js and OpenAI API.",
  "tags": ["AI", "Next.js", "Full Stack"],
}
```
3. Save and refresh the site.

💡 Built with passion and continuous learning.