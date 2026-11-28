import { resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";

// Der Editor bleibt im HA-Panel: in der Karte wird er durch einen leeren Baustein ersetzt.
const ohneEditor = (): Plugin => ({
  name: "karte-ohne-editor",
  enforce: "pre",
  resolveId(source, importer) {
    if (source === "./editor" && importer?.replace(/\\/g, "/").endsWith("/ef/floorplan-card.ts"))
      return resolve(__dirname, "src/core/editor-stub.ts");
    return null;
  },
});

export default defineConfig({
  plugins: [ohneEditor()],
  build: {
    lib: { entry: "src/card-entry.ts", formats: ["es"], fileName: () => "floorplan-card.js" },
    outDir: "../custom_components/floorplan_panel/frontend",
    // Das Panel-Bundle liegt im selben Ordner und darf nicht gelöscht werden
    emptyOutDir: false,
    minify: "esbuild",
    target: "es2021",
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
});
