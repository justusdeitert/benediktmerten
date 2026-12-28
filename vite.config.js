import { defineConfig } from 'vite'
import UnoCSS from 'unocss/vite'
import { resolve } from 'node:path'

export default defineConfig({
    plugins: [
        UnoCSS(),
    ],
    build: {
        rollupOptions: {
            input: {
                main: resolve(import.meta.dirname, 'index.html'),
                impressum: resolve(import.meta.dirname, 'impressum/index.html'),
                datenschutz: resolve(import.meta.dirname, 'datenschutz/index.html'),
            },
        },
    },
})
