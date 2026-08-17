/**
 * ================================================================
 * FILE: capacitor.config.ts
 * ================================================================
 *
 * PURPOSE:
 * Configuration file for Capacitor cross-platform mobile runtime.
 *
 * FEATURES CONFIGURED:
 * - App Bundle ID (`com.example.jobseeker`)
 * - Native App Name (`Job Seeker`)
 * - Web Assets Directory (`dist`)
 * - Android HTTPS scheme handler
 *
 * HOW IT WORKS:
 * 1. Capacitor CLI (`@capacitor/cli`) reads this configuration.
 * 2. Copies built web assets from `./dist` to native Android/iOS shell projects.
 * 3. Bridges web application JS/CSS to native mobile WebView.
 *
 * IMPLEMENTATION STATUS:
 * Configured & Ready for Native Mobile Build (`npx cap sync`).
 * ================================================================
 */

import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  // Unique package identifier for mobile app stores
  appId: 'com.example.jobseeker',
  // Display name on mobile launcher screen
  appName: 'Job Seeker',
  // Production Web build directory compiled by Vite
  webDir: 'dist',
  server: {
    // Enforces secure HTTPS scheme for Android WebViews
    androidScheme: 'https',
  },
};

export default config;

