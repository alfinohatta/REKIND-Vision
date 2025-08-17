# REKIND Vision - Next.js Landing Page

This is a modern and visually appealing landing page for REKIND Vision, an industrial engineering company. The project is built with Next.js and showcases the company's services, projects, and values in an engaging and interactive way.

## Project Structure

The project is organized with a clear and scalable structure to facilitate development and maintenance.

```
/
├── public/                  # Static assets (images, fonts, etc.)
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── globals.css      # Global styles
│   │   ├── layout.tsx       # Root layout
│   │   └── page.tsx         # Main landing page component
│   ├── components/          # Reusable React components
│   │   ├── ui/              # ShadCN UI components
│   │   ├── footer.tsx       # Site footer
│   │   └── header.tsx       # Site header
│   ├── hooks/               # Custom React hooks
│   └── lib/                 # Utility functions
├── .env                     # Environment variables
├── next.config.ts           # Next.js configuration
├── package.json             # Project dependencies and scripts
├── tailwind.config.ts       # Tailwind CSS configuration
└── tsconfig.json            # TypeScript configuration
```

## Tools and Frameworks

This project leverages a modern tech stack to deliver a high-quality, performant, and maintainable application.

-   **Framework**: [Next.js](https://nextjs.org/) (v15) with App Router
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/) for utility-first styling
-   **UI Components**: [ShadCN UI](https://ui.shadcn.com/) for accessible and customizable components
-   **Icons**: [Lucide React](https://lucide.dev/guide/packages/lucide-react) for a comprehensive and consistent icon set
-   **Animations**: [Framer Motion](https://www.framer.com/motion/) (via Tailwind CSS animations) for smooth and interactive animations
-   **Deployment**: Ready for deployment on [Firebase App Hosting](https://firebase.google.com/docs/app-hosting)

## Getting Started

To run the project locally, you'll need to have Node.js and npm (or yarn/pnpm) installed.

### 1. Clone the Repository

```bash
git clone <repository_url>
cd <repository_directory>
```

### 2. Install Dependencies

Install all the necessary packages for the project to run.

```bash
npm install
```

### 3. Run the Development Server

Start the Next.js development server to view the application in your browser.

```bash
npm run dev
```

The application will be available at [http://localhost:9002](http://localhost:9002).

## Available Scripts

-   `npm run dev`: Starts the development server with Turbopack for faster performance.
-   `npm run build`: Creates a production-ready build of the application.
-   `npm run start`: Starts the production server.
-   `npm run lint`: Runs ESLint to check for code quality issues.
-   `npm run typecheck`: Runs the TypeScript compiler to check for type errors.
