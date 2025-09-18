React + TypeScript + Vite

This project is a minimal setup for running React with TypeScript using Vite. It includes Hot Module Replacement (HMR) and some ESLint rules for better development practices.

Currently, it supports two official plugins:

@vitejs/plugin-react → Uses Babel for Fast Refresh.

@vitejs/plugin-react-swc → Uses SWC for Fast Refresh.

How to Run the Project

Clone the repository
Download the project to your local machine using git clone and navigate into the project folder.

Install dependencies
Run npm install (or yarn install / pnpm install) to install all required packages.

Start the development server
Use npm run dev (or yarn dev / pnpm dev) to start the local server.
The project will run at http://localhost:5173
.

Build for production
Run npm run build to generate an optimized build in the dist folder.

Preview the build
Use npm run preview to serve and test the production build locally.

 ESLint Configuration

This template includes a recommended ESLint setup for TypeScript projects. You can enhance it further by enabling type-aware lint rules for stricter code checking.

For React-specific linting, you can also install:

eslint-plugin-react-x → Recommended rules for React + TypeScript.

eslint-plugin-react-dom → Linting rules for React DOM.