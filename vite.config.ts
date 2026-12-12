import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const FONT_PRELOADS = [
  "assets/fonts/inter-latin-wght-normal.woff2",
  "assets/fonts/barlow-condensed-latin-600-normal.woff2",
];

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "b1x-preload-fonts",
      apply: "build",
      transformIndexHtml(html) {
        const tags = FONT_PRELOADS.map(
          (href) =>
            `<link rel="preload" href="/${href}" as="font" type="font/woff2" crossorigin />`,
        ).join("\n    ");

        return html.replace("</head>", `    ${tags}\n  </head>`);
      },
    },
  ],
  build: {
    target: "es2020",
    cssMinify: true,
    rollupOptions: {
      output: {
        assetFileNames: (asset) => {
          const name = asset.names[0] ?? "";
          if (/\.(woff2?|ttf|otf)$/i.test(name)) {
            return "assets/fonts/[name][extname]";
          }
          return "assets/[name]-[hash][extname]";
        },
      },
    },
  },
});
