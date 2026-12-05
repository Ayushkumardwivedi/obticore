// @lovable.dev/vite-tanstack-config provides TanStack Start, React, Tailwind,
// TypeScript path aliases, and Nitro integration.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  // Force a normal Node.js production server so this app can run on a Hostinger VPS.
  nitro: {
    preset: "node-server",
  },
  tanstackStart: {
    server: { entry: "server" },
  },
});
