# Personal Blog & Resume

A modern, responsive personal blog and resume website built with Next.js 15, TypeScript, and Tailwind CSS.

## ✨ Features

### 📝 Blog System

- **MDX Support** - Write content in Markdown with React components
- **Mathematical Expressions** - LaTeX syntax support with KaTeX
- **Syntax Highlighting** - Code blocks with light/dark themes using Shiki
- **Unified Post Collection** - Essays, references, and working notes all live under `/posts`
- **Post Metadata** - Support for tags, dates, and excerpts
- **Responsive Design** - Mobile-friendly layouts

### 🎨 Design & UI

- **Dark Mode Support** - System theme detection with manual toggle
- **shadcn/ui Components** - Modern, accessible UI components
- **Responsive Navigation** - Clean header with theme toggle
- **Typography System** - Custom MDX components with proper styling
- **Tailwind CSS** - Utility-first styling with custom configuration

### 📄 Resume System

- **YAML Configuration** - Easy resume editing with structured data
- **Print-Optimized** - A4-formatted layout for professional printing
- **Single-Page Design** - Compact layout that fits on one page
- **Screen Navigation** - Back button hidden during printing

### ⚙️ Developer Experience

- **TypeScript** - Full type safety throughout the application
- **ESLint & Prettier** - Code formatting and linting
- **Husky + lint-staged** - Pre-commit hooks for code quality
- **Hot Reload** - Fast development with Turbopack
- **Static Generation** - Optimized builds with Next.js SSG

### 🔧 Configuration

- **Centralized Config** - Easy site customization via `src/lib/site-config.ts`
- **Markdown Pipeline** - Local content ingestion via content store
- **Build-Time Content Generator** - Pre-generates JSON content artifacts before dev/build
- **Flexible Routing** - Route groups for different page types

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- pnpm

### Installation

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd blog
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Start development server**

   ```bash
   pnpm dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (main)/            # Main site routes
│   │   ├── [lang]/posts/  # Localized post pages
│   │   └── layout.tsx     # Main layout with navigation
│   ├── (resume)/          # Resume route group
│   │   └── resume/        # Resume page
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   └── ...               # Custom components
├── lib/                  # Utility functions
│   ├── site-config.ts    # Site configuration
│   ├── yaml.ts          # YAML loader
│   └── markdown/        # Markdown pipeline and content store
└── content/              # Content files
    ├── posts/           # Posts and notes (.md/.mdx)
    └── resume.yaml      # Resume data
bin/
└── content-generator/    # Build-time content generator CLI
```

## 🛠️ Common Commands

### Development

```bash
# Run content generation manually
pnpm generate:content

# Start development server with Turbopack
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

`pnpm dev` and `pnpm build` automatically run content generation first via `predev` and `prebuild`.

### Code Quality

```bash
# Run ESLint
pnpm lint

# Run ESLint with auto-fix
pnpm lint --fix

# Format code with Prettier (via pre-commit hooks)
git add . && git commit -m "message"
```

### Content Management

```bash
# Add new blog post
# Create: content/posts/your-post.mdx

# Update resume
# Edit: content/resume.yaml
```

## ⚙️ Configuration

### Site Settings

Edit `src/lib/site-config.ts` to customize:

```typescript
export const SITE_CONFIG = {
  name: "Your Name",
  title: "Your Site Title",
  description: "Your description",
  navigation: [
    { text: "Posts", url: "/posts" },
    { text: "Resume", url: "/resume" },
  ],
  // ... more settings
};
```

### Content Pipeline

Content is loaded from local markdown directories and ingested by the markdown pipeline:

- `content/posts/`
- `content/links/`

Generated artifacts are written to:

- `src/generated/content/index.json`
- `src/generated/content/{collection}/{lang}/{slug}.json`

### Saved Links and Optional Notes

Add a Markdown file to `content/links/` with `title`, `url`, `category`, and
`visible: true` in its frontmatter. Use `description` for a short reason to save
it; `date` is optional. The title on the Links page opens the original source.

Add an optional `image` (local asset path or HTTPS image URL) for a small list
thumbnail. YouTube links get video thumbnails automatically; other links remain
text-only unless an image is supplied.

Leave the Markdown body empty for a bookmark. Add your notes below the
frontmatter to automatically show a separate **My notes** link and include the
entry in **With notes**. Existing `directLink` flags do not need to change when
adding notes. HTML comments alone do not count as notes.

### Resume data

Edit `content/resume.yaml` using the resume-sdk schema. Descriptions use Markdown emphasis instead of HTML.

```yaml
schemaVersion: "1"
basics:
  name: Your Name
  email: your.email@example.com
work:
  - name: Company Name
    position: Your Position
    startDate: "2022-01"
    current: true
    highlights:
      - Built **reliable services**.
```

The blog uses published `@resume-sdk/core` and `@resume-sdk/cli` packages. Set up Node.js 24 or later, then run:

```sh
pnpm install --frozen-lockfile
pnpm resume:install-browser
pnpm dev
```

`pnpm build` generates HTML, scoped CSS, and `/resume.pdf` before compiling Next.js. `pnpm dev` generates them at startup. After changing the YAML during development, run `pnpm generate:resume` again. Configure template, paper, and sections in `resume.config.mjs`.

The web résumé at `/resume` uses the generated résumé data for contact details, jobs, and education. Edit `content/resume-web.json` to add a short `summary` or a `highlights` array of bullets and an optional published post slug for a role, matching its company and start date. Featured entries in `content/projects.yaml` supply project links, optional images, and code examples.

For public coverage, add a `links` array to the role in `content/resume-web.json`. Each entry has a `source` (publisher or author), `format` (for example `LinkedIn post`, `X post`, or `Report`), short `title`, and public HTTPS `url`. For an X post, use its canonical status URL and add a short `description`. Set `duration` (e.g. `0:23`) for video. Opening a preview loads X’s official widget in a dialog with personalization disabled. The original link stays available if the widget is blocked. Run `RESUME_TEST_X=1 pnpm test:resume` to check the live player. The default test blocks the widget to verify the fallback. Credit the actual author and distinguish product coverage from personal contributions.

The paper layout at `/resume/print` uses the same configured sections as the PDF. Both pages support viewing and downloading the PDF and use the paper layout when printing. `/resume-online` redirects to `/resume`. Generated files are ignored by Git. The SDK and Chromium are build-time dependencies; production requests serve static artifacts.

On Linux CI, install the browser and system libraries with `pnpm resume:install-browser --with-deps` before building. This can require elevated privileges. Browser installation is explicit and is not part of the build command.

To test a production server, run `RESUME_TEST_URL=http://127.0.0.1:3140 pnpm test:resume`. The test checks the redirect, selected resume text, PDF download, mobile width, and print controls.

## 🎨 Styling

### Dark Mode

The site automatically detects system theme preferences and includes a manual toggle in the navigation.

### Custom Components

MDX files support custom React components defined in `src/components/mdx-components.tsx`.

### Print Styles

The SDK owns resume typography and pagination. The blog hides its surrounding controls when printing and serves the SDK-generated PDF at `/resume.pdf`.

## 📝 Writing Content

### Blog Posts

Create `.mdx` files in `content/posts/`:

```mdx
---
title: "Your Post Title"
date: "2024-01-01"
description: "Brief description"
image: "/blog-covers/example-cover.png"
tags: ["tag1", "tag2"]
---

# Your Content

Write your content here with full MDX support.
```

### Mathematical Expressions

Use LaTeX syntax for math:

```mdx
Inline math: $E = mc^2$

Block math:

$$
\frac{d}{dx} \int_{a}^{x} f(t) dt = f(x)
$$
```

### Excalidraw Diagrams

Embed interactive diagrams using Excalidraw:

```mdx
// Load from .excalidraw file in public folder

<ExcalidrawEmbed src="/my-drawing.excalidraw" height={600} />
```

## 🚀 Deployment

The project is optimized for deployment on platforms like Vercel, Netlify, or any Node.js hosting service.

### Build Output

```bash
pnpm build
```

Generates a static site in the `.next` directory ready for deployment.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run linting and tests
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS.

### Development and Build Output

`pnpm dev` writes Next.js output to `.next-dev`; `pnpm build` and `pnpm start`
use `.next`. Keeping these separate prevents production builds from deleting
manifests used by a running development server. Run only one development server
per checkout, even when using different ports.
