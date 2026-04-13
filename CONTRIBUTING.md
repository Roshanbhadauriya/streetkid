# Contributing to Mankar

Welcome to the Mankar project! Below you'll find information on our project structure and general contribution guidelines to help you get started.

## Project Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Motion](https://motion.dev/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Package Manager**: [Bun](https://bun.sh/)

## Project Structure

We follow a structured directory pattern primarily split between standard Next.js App Router conventions and our `src` directory containing reusable application logic.

### Routing (`/app`)
- **`app/`**: This is the root directory for Next.js App Router. All of our page layouts (`layout.tsx`), route segments (`page.tsx`), and global styles (`globals.css`) belong here. 

### Source (`/src`)
To keep our application organized and scalable, the majority of our application code is maintained inside the `src` directory:

- **`src/assets/`**: Static assets like images, fonts, icons or SVGs that are directly imported into components.
- **`src/components/`**: Reusable generic, UI, or shared React components (e.g., buttons, inputs, modals).
- **`src/constants/`**: Application-wide static values, configuration objects, and 'magic numbers'.
- **`src/context/`**: React Context providers and consumers for global state management.
- **`src/data/`**: Static content data, mock data, or pre-defined datasets. 
- **`src/hooks/`**: Custom React hooks to reuse stateful logic across multiple components.
- **`src/lib/`**: Centralized setup for third-party libraries, utility functions that wrap logic for specific packages, and database clients.
- **`src/sections/`**: Macro-components representing distinct layout areas or larger chunks of pages (e.g., HeroSection, FooterSection, FeatureList). 
- **`src/services/`**: API handlers, data fetching logic, or external integrations.
- **`src/styles/`**: Additional global or modular CSS/SCSS files if necessary. 
- **`src/types/`**: Global TypeScript definitions, interfaces, and shared types.
- **`src/utils/`**: Helper functions and pure utility logic used throughout the application.

## Development Workflow

1. **Prerequisites**: Make sure you have [Bun](https://bun.sh/) installed.
2. **Install dependencies**: Run `bun install`.
3. **Start the dev server**: Run `bun run dev` to start the application.
4. **Linting**: Run `bun run lint` to ensure code style compliance (ESLint).

## Guidelines for Branching & Committing

1. Create a descriptive branch for any work (e.g., `feature/login-modal`, `fix/header-alignment`).
2. Write clear and concise commit messages.
3. Update `types` whenever you add or modify a data structure.
4. Ensure components in `src/components/` are highly reusable. For page-specific aggregates, use `src/sections/`.
5. Run the dev server locally and verify that everything looks and acts correctly before submitting a pull request.
