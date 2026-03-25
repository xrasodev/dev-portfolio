# Professional Developer Portfolio

A modern, minimalist, and high-performance developer portfolio built with the latest 2026 web technologies. Designed to showcase software projects in an impactful and professional manner.

> **🚀 Live Demo:** [View Portfolio](https://xabi-raso.vercel.app)

![Portfolio Preview](src/assets/image.webp)

## 🚀 Core Technologies

- **[Astro 6.0](https://astro.build/)**: The web framework for content-driven websites. Features island architecture and zero-JS by default.
- **[Tailwind CSS 4.0](https://tailwindcss.com/)**: Next-generation CSS engine for fluid and fully responsive designs.
- **[TypeScript](https://www.typescriptlang.org/)**: Static typing for robust and maintainable code.
- **Astro Content Collections**: Declarative content management (projects and profile) validated with Zod schemas.

## ✨ Key Features

- 🏎️ **Extreme Performance**: 100/100 Lighthouse scores through Static Site Generation (SSG).
- 🧩 **Project Filtering**: Dynamic system to explore projects by tech stack.
- 📱 **Mobile First**: Optimized experience across all devices.
- 🎨 **Premium Aesthetics**: Dark mode design with smooth gradients and CSS micro-animations.
- 🛡️ **Type Safety**: Full TypeScript integration across components and data layers.

## 🛠️ Project Structure

```text
/
├── src/
│   ├── components/    # Reusable UI components (Header, Footer, Cards)
│   ├── content/       # JSON data validated by Zod schemas
│   ├── layouts/       # Main page structures
│   ├── pages/         # Site routes (index, etc.)
│   └── styles/        # Tailwind 4 global configuration
├── public/            # Static assets
└── astro.config.mjs   # Astro core configuration
```

## 🚥 Development Commands

From the project root:

| Command           | Description                                        |
| :---------------- | :------------------------------------------------- |
| `npm install`     | Installs project dependencies.                     |
| `npm run dev`     | Starts the development server at `localhost:4321`. |
| `npm run build`   | Generates a production-ready build in `./dist/`.   |
| `npm run check`   | Runs the Astro checker to detect type errors.      |
| `npm run preview` | Locally previews the production build.             |

## 📦 Deployment

This project is configured for optimized deployment on **Vercel** or **Netlify** with automatic branch detection and incremental builds.


## Credits & Inspiration

This portfolio project is a personal evolution inspired by the design and structure created by [Brittany Chiang](https://brittanychiang.com/). While I have significantly customized the aesthetic, typography, and layout to build my own professional identity, I want to acknowledge her contribution to the developer community and follow her request for proper attribution.

---

Designed and developed by **[Xabi Raso](https://github.com/xrasodev)**.

