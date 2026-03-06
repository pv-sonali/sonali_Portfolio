# P V Sonali - Personal Portfolio

A modern, professional, and fully responsive personal portfolio website built with Next.js, TypeScript, and Tailwind CSS.

## ✨ Features

- 🎨 Modern dark navy blue gradient theme
- 📱 Fully responsive mobile-first design
- ⚡ Smooth scroll navigation
- 🎭 Subtle animations and transitions
- 💎 Glass-morphism UI components
- 🚀 SEO optimized
- 📧 Contact form with validation
- 🎯 Clean component structure

## 🛠️ Tech Stack

- **Framework:** Next.js 16
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Fonts:** Geist Sans & Geist Mono

## 📂 Project Structure

```
my-next-app/
├── app/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Education.tsx
│   │   ├── Projects.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── public/
│   └── resume.pdf (Add your resume here)
└── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd my-next-app
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📝 Customization

### Update Personal Information

1. **Hero Section** (`app/components/Hero.tsx`):
   - Update name, tagline, and description

2. **About Section** (`app/components/About.tsx`):
   - Modify professional summary
   - Update skills and highlights

3. **Education Section** (`app/components/Education.tsx`):
   - Add your education details

4. **Projects Section** (`app/components/Projects.tsx`):
   - Add your projects with GitHub and demo links
   - Update tech stacks

5. **Contact Section** (`app/components/Contact.tsx`):
   - Configure form submission (currently frontend only)

6. **Footer** (`app/components/Footer.tsx`):
   - Update social media links

### Add Your Resume

Place your resume PDF file in the `public/` folder:
```
public/resume.pdf
```

### Add Profile Image

1. Add your profile image to the `public/` folder (e.g., `public/profile.jpg`)
2. Update the Hero component to use your image:

```tsx
<Image
  src="/profile.jpg"
  alt="P V Sonali"
  fill
  className="object-cover"
/>
```

## 🌐 Deployment

### Deploy on Vercel (Recommended)

1. Push your code to GitHub

2. Go to [Vercel](https://vercel.com)

3. Click "Import Project"

4. Select your repository

5. Configure:
   - Framework Preset: **Next.js**
   - Build Command: `npm run build`
   - Output Directory: `.next`

6. Click "Deploy"

Your site will be live at `https://your-project.vercel.app`

#### Using Vercel CLI:

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Deploy on Netlify

1. Push your code to GitHub

2. Go to [Netlify](https://netlify.com)

3. Click "Add new site" → "Import an existing project"

4. Select your repository

5. Configure:
   - Build command: `npm run build`
   - Publish directory: `.next`

6. Click "Deploy site"

#### Using Netlify CLI:

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build the project
npm run build

# Deploy
netlify deploy --prod
```

### Deploy on GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json`:
```json
"scripts": {
  "deploy": "next build && next export && gh-pages -d out"
}
```

3. Update `next.config.ts`:
```typescript
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
};
```

4. Deploy:
```bash
npm run deploy
```

## 📧 Contact Form Integration

To make the contact form functional, integrate with a backend service:

### Option 1: Formspree
```tsx
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

### Option 2: EmailJS
```bash
npm install @emailjs/browser
```

### Option 3: Create API Route
Create `app/api/contact/route.ts` for server-side form handling

## 🎨 Theme Customization

Modify colors in `app/globals.css`:

```css
:root {
  --background: #0a1128;    /* Dark navy blue */
  --primary: #00d4ff;       /* Cyan accent */
  --secondary: #1a2a4e;     /* Secondary blue */
  --accent: #6366f1;        /* Purple accent */
}
```

## 📱 Sections Included

1. **Navbar** - Sticky navigation with smooth scroll and active section highlighting
2. **Hero** - Full-screen introduction with CTA buttons
3. **About** - Professional summary with skills showcase
4. **Education** - Timeline-style education display
5. **Projects** - Grid layout with project cards
6. **Contact** - Contact form with validation + contact info
7. **Footer** - Social links and quick navigation

## 🔧 Build for Production

```bash
npm run build
npm start
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**P V Sonali**

- LinkedIn: [P V Sonali](https://www.linkedin.com/in/sonali-p-v-3b659533a)
- GitHub: [@sonali589](https://github.com/sonali589)
- LeetCode: [@pv_sonali23](https://leetcode.com/u/pv_sonali23)
- Email: pvsonali.official@gmail.com

## 🙏 Acknowledgments

- Built with Next.js and Tailwind CSS
- Icons from Heroicons
- Fonts from Google Fonts (Geist)

---

**Built with ❤️ by Sonali**
