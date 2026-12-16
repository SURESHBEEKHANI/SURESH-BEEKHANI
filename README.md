# Vite React ShadCN TypeScript

A modern, full-featured React application built with Vite, TypeScript, and ShadCN UI components. This project showcases AI-powered solutions across various industries including HealthTech, EdTech, FinTech, and more.

## Tech Stack

- **Framework:** React 18 with TypeScript
- **Build Tool:** Vite 5
- **Styling:** Tailwind CSS with ShadCN UI components
- **Routing:** React Router DOM v6
- **State Management:** TanStack Query (React Query)
- **Animations:** Framer Motion
- **Backend:** Vercel serverless API functions and Supabase
- **AI Integration:** Groq SDK, Pinecone Vector Database
- **Analytics:** Google Analytics 4
- **Form Handling:** React Hook Form with Zod validation

## Features

- 🚀 Lightning-fast development with Vite and SWC
- 🎨 Beautiful UI components from ShadCN
- 📱 Fully responsive design
- 🌙 Dark mode support with next-themes
- 🤖 AI-powered chatbot integration
- 📊 Google Analytics tracking
- 🔍 SEO optimized
- ⚡ Code splitting and lazy loading
- 🎯 TypeScript for type safety
- 🔄 Optimized build with manual chunking

## Getting Started

### Prerequisites

- Node.js 22.x
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd vite_react_shadcn_ts
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
VITE_GA_MEASUREMENT_ID=your_google_analytics_id
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_key
SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
VITE_DEV_PORT=5173
```

`SUPABASE_SERVICE_ROLE_KEY` is used only by server-side Vercel functions, including newsletter and contact submissions. Never prefix it with `VITE_` or expose it in the browser bundle.

### Development

Start the development server, including the API routes:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Blog admin password recovery

The `/blog-admin` sign-in page can send a Supabase password recovery email. In Supabase **Authentication → URL Configuration**, add the exact recovery redirect URLs you use, such as `http://localhost:3000/blog-admin?recovery=1` (or port `5173` if configured) and `https://your-domain.example/blog-admin?recovery=1`. Replace the production example with your deployed domain. Supabase's built-in email sender is for testing and currently allows about two Auth emails per hour project-wide; configure custom SMTP for production or when this limit is reached.

### Build

Build for production:
```bash
npm run build:prod
```

Build for development:
```bash
npm run build:dev
```

Preview production build:
```bash
npm run preview
```

## Project Structure

```
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable UI components
│   ├── hooks/          # Custom React hooks
│   ├── lib/            # Utility functions and configurations
│   ├── Pages-Portfolio/   # Portfolio showcase pages
│   ├── pages-Services/    # Service offering pages
│   ├── App.tsx         # Main app component with routing
│   ├── Index.tsx       # Landing page
│   └── main.tsx        # App entry point
├── api/                # Vercel serverless API functions
├── server/             # Server-only Supabase client
├── vercel.json         # Vercel build and SPA routing configuration
└── vite.config.ts      # Vite configuration
```

## Available Scripts

- `npm run dev` - Start Vite and local API routes
- `npm run build` - Build for production
- `npm run build:dev` - Build for development
- `npm run build:prod` - Build for production
- `npm run typecheck` - Run the TypeScript check
- `npm test` - Run automated API validation tests
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build
- `npm run deploy:frontend` - Build frontend for deployment
- `npm run serve` - Build and serve locally

## Services Offered

- AI Strategy
- Agentic AI Systems
- Intelligent Automation
- Custom AI Engineering
- Conversational AI Solutions
- AI Product Engineering
- Data Intelligence & Engineering
- Custom Software Engineering
- Cloud & Platform Engineering
- Digital Product Development
- Product Design & Experience
- Software Transformation & Modernization

## Key Dependencies

- **UI Components:** Radix UI primitives with ShadCN
- **Icons:** Lucide React, React Icons
- **Forms:** React Hook Form with Zod validation
- **Animations:** Framer Motion
- **Database:** Supabase for newsletter, blog, and contact data
- **Vector DB:** Pinecone
- **AI:** Groq SDK
- **Analytics:** React GA4

## Deployment

Vercel Git integration deploys production from `main` and creates preview deployments for pull requests. GitHub Actions runs build, TypeScript, lint, and test checks; it does not duplicate Vercel deployments.

See [Deployment and DevOps](docs/07-DEPLOYMENT-AND-DEVOPS/DEPLOYMENT_AND_DEVOPS_DOCUMENT.md) for Supabase and Vercel environment setup and deployment verification.

## Performance Optimizations

- Code splitting with React lazy loading
- Manual chunk splitting for vendor, router, query, and UI libraries
- Optimized scroll reveal animations
- Image optimization
- Tree shaking and minification in production

## Browser Support

Modern browsers with ES6+ support:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is private and proprietary.

## Support

For support, please contact the development team.
