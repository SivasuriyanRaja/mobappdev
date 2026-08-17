/**
 * ================================================================
 * FILE: src/main.tsx
 * ================================================================
 *
 * PURPOSE:
 * Application entry point for React 19 application mounting.
 *
 * FEATURES IMPLEMENTED:
 * - React 19 `createRoot` initialization
 * - TanStack `RouterProvider` integration
 * - Global CSS stylesheet loading (`styles/index.css`)
 * - React `StrictMode` development checks
 *
 * HOW IT WORKS:
 * 1. Finds DOM node with ID `root`.
 * 2. Creates React 19 root instance.
 * 3. Mounts `<RouterProvider>` providing type-safe routing.
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from '@tanstack/react-router';
import { router } from './router';
import './styles/index.css';

// Locate HTML element `#root` defined in index.html
const rootElement = document.getElementById('root');

// Safely initialize React root if not already mounted
if (rootElement && !rootElement.innerHTML) {
  const root = createRoot(rootElement);
  root.render(
    <StrictMode>
      {/* Mount TanStack Router instance handling route views */}
      <RouterProvider router={router} />
    </StrictMode>
  );
}

