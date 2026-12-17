/// <reference types="vitest" />
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";
import visualizer from "rollup-plugin-visualizer";
import checker from "vite-plugin-checker";

export default defineConfig({
  plugins: [
    react(),
    svgr({
      include: "**/*.svg?react",
    }),
    visualizer({ open: true, gzipSize: true }),
    // checker plugin won't run in test executions
    !process.env.VITEST
      ? checker({
          typescript: true,
          eslint: { lintCommand: "eslint src", watchPath: "./src" },
        })
      : undefined,
  ],
  base: "./",
  resolve: {
    alias: [
      // react-apexcharts imports "apexcharts/client"; redirect it to a slim
      // bundle registering only the chart types this app uses
      {
        find: /^apexcharts\/client$/,
        replacement: fileURLToPath(
          new URL("./src/util/ApexChartsBundle.ts", import.meta.url)
        ),
      },
    ],
  },
  build: {
    outDir: "build", // CRA's default build output
    chunkSizeWarningLimit: 600,
  },
  server: {
    port: 3000,
  },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/setupTests.ts",
    coverage: {
      reporter: ["text", "html"],
      exclude: ["node_modules/", "src/setupTests.ts"],
    },
    server: {
      deps: {
        inline: ["react-stomp-hooks", "popper.js"],
      },
    },
  },
});
