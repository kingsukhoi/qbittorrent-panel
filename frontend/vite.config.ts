import {defineConfig} from 'vite'
import {devtools} from '@tanstack/devtools-vite'
import viteReact, {reactCompilerPreset} from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import babel from '@rolldown/plugin-babel'

import {fileURLToPath, URL} from 'node:url'

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        devtools(),
        viteReact(),
        babel({presets: [reactCompilerPreset()]}),
        tailwindcss(),
    ],
    server: {
        // Same-origin API in dev, as in production (Go serves the build): the
        // Go server sends no CORS headers, so a cross-origin call from :3000
        // to :8080 fails its preflight.
        proxy: {
            '/query': 'http://localhost:8080',
            '/uploadTorrent': 'http://localhost:8080',
        },
    },
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url)),
        },
    },
    build: {
        rollupOptions: {
            output: {
                manualChunks(id) {
                    if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/')) {
                        return 'vendor-react';
                    }
                    if (id.includes('@tanstack/react-router') || id.includes('@tanstack/react-query') || id.includes('@tanstack/react-table')) {
                        return 'vendor-tanstack';
                    }
                    if (id.includes('@headlessui/react') || id.includes('node_modules/lucide-react/')) {
                        return 'vendor-ui';
                    }
                },
            },
        },
    },
})
