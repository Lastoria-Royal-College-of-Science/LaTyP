import { defineConfig } from "vite-plus";
import { cloudflare } from "@cloudflare/vite-plugin";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  fmt: { printWidth: 80, endOfLine: "lf", sortPackageJson: false },
  lint: {
    plugins: ["eslint", "typescript", "unicorn", "oxc", "react", "vitest"],
    categories: { correctness: "error" },
  },
  base: "/",
  plugins: [react(), tailwindcss(), cloudflare()],
});
