/// <reference types="vitest" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },
  test: {
    environment: "jsdom",
    environmentOptions: { jsdom: { url: "http://localhost:5173" } },
    setupFiles: ["./src/test/setup.ts"],
    // Component tests live beside the component they cover.
    include: ["src/**/*.test.{ts,tsx}"],
    // The default 5s is too tight when the whole suite runs on a small CI
    // worker. These are integration-style component tests, so give React and
    // user-event room to settle without hiding genuine hangs.
    testTimeout: 15000,
  },
});