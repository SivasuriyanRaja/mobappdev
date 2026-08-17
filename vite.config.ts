/**
 * ================================================================
 * FILE: vite.config.ts
 * ================================================================
 *
 * PURPOSE:
 * Core configuration file for Vite build tool and development server.
 *
 * FEATURES CONFIGURED:
 * - React 19 JSX plugin (@vitejs/plugin-react)
 * - TanStack Router auto-route tree generator (@tanstack/router-plugin/vite)
 * - Module path aliasing (`@` -> `./src`)
 *
 * HOW IT WORKS:
 * 1. TanStack Router plugin monitors `./src/router/routes` directory.
 * 2. Automatically generates type-safe route tree in `./src/router/routeTree.gen.ts`.
 * 3. Vite React plugin compiles TSX/JSX using fast HMR.
 * 4. Resolves `@/` path imports to `./src/` directory.
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { TanStackRouterVite } from '@tanstack/router-plugin/vite';
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    // Automatically generates type-safe routes from src/router/routes
    TanStackRouterVite({
      routesDirectory: './src/router/routes',
      generatedRouteTree: './src/router/routeTree.gen.ts',
    }),
    // Enables React 19 fast refresh and JSX transformation
    react(),
  ],
  resolve: {
    // Configures `@` alias to resolve directly to the `src` directory
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
});

