import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
// base must match the GitHub Pages path, which is the repository name.
// It was left as "/ce-english/" after the repo became zand-ce-course-technical-english,
// so every asset URL 404'd and the deployed page rendered blank.
export default defineConfig({ base: "/zand-ce-course-technical-english/", plugins: [tailwindcss()] });
