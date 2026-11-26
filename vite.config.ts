import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

/**
 * O Vite põe o <link> do CSS no <head>, e CSS no <head> trava a pintura da página inteira até baixar,
 * inclusive a abertura (que nem usa esse CSS: o estilo dela está inline no index.html).
 * Este plugin move o <link> para o marcador <!-- app-css --> no <body>, logo depois da abertura:
 * o navegador pinta a abertura assim que o HTML chega e só o que vem depois do link (o #root) espera o CSS.
 * O JavaScript do site também espera esse CSS antes de rodar, então o site nunca aparece sem estilo.
 */
const cssAfterIntro = (): Plugin => ({
  name: "kelmor-css-after-intro",
  apply: "build",
  transformIndexHtml: {
    order: "post",
    handler(html) {
      const marker = "<!-- app-css -->";
      if (!html.includes(marker)) return html;
      const links: string[] = [];
      const out = html.replace(/[ \t]*<link rel="stylesheet"[^>]*href="[^"]*\/assets\/[^"]+\.css"[^>]*>\n?/g, (tag) => {
        links.push(tag.trim());
        return "";
      });
      if (!links.length) throw new Error("cssAfterIntro: nenhum <link> de CSS encontrado no index.html gerado");
      return out.replace(marker, links.join("\n  "));
    },
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), cssAfterIntro(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime", "@tanstack/react-query", "@tanstack/query-core"],
  },
}));
