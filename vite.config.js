import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { resolve, relative, extname, dirname, join } from "path";
import { globSync } from "glob";

// --- CONFIGURATION ---
const DEBUG = true; // Set to false to disable logging
const IGNORE_PATTERNS = ["node_modules/**", "dist/**", "temp/**"];

const getHtmlEntries = () => {
    const entries = Object.fromEntries(
        globSync("**/*.html", { ignore: IGNORE_PATTERNS }).map((file) => {
            const name = relative("", join(dirname(file), file.replace(extname(file), "")))
                .replace(/\\/g, "/")
                .replace(/\/index$/, "") || "main";

            return [name, resolve(__dirname, file)];
        })
    );

    if (DEBUG) {
        console.log("\n🚀 [Vite/Rolldown] Detected HTML Entries:");
        console.table(entries);
    }

    return entries;
};

const htmlEntries = getHtmlEntries();

export default defineConfig({
    base: "./", // ← all asset paths become relative
    plugins: [tailwindcss()],
    build: {
        rolldownOptions: {
            input: htmlEntries,
            output: {
                // JS chunks
                entryFileNames: "assets/js/[name].js",
                chunkFileNames: "assets/js/[name].js",
                // CSS, images, fonts, etc.
                assetFileNames: (assetInfo) => {
                    const ext = assetInfo.names[0].split(".").pop();

                    if (/css/.test(ext)) return "assets/css/[name][extname]";
                    if (/png|jpe?g|svg|gif|webp|ico/.test(ext)) return "assets/images/[name][extname]";
                    if (/woff2?|eot|ttf|otf/.test(ext)) return "assets/fonts/[name][extname]";

                    return "assets/[name][extname]";
                },
            },
        },
    },
    server: {
        open: true,
        port: 3000,
    },
});
