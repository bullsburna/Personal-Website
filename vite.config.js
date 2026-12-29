import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
import { rmSync } from "node:fs";
import { join } from "node:path";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "omit-legacy-resume",
      apply: "build",
      writeBundle({ dir }) {
        // Vite copies public/ verbatim. Only publish the printable résumé view.
        if (dir === fileURLToPath(new URL("./dist", import.meta.url)))
          rmSync(join(dir, "images/Jett_Brian_Resume.pdf"), { force: true });
      },
    },
  ],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
});
