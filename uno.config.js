import { defineConfig, presetWebFonts } from 'unocss'
import presetWind3 from '@unocss/preset-wind3'
import { createLocalFontProcessor } from '@unocss/preset-web-fonts/local'

export default defineConfig({
    presets: [
        presetWind3({
            dark: 'class',
        }),
        presetWebFonts({
            provider: 'google',
            fonts: {
                sans: 'Inter:400,500,600',
            },
            // Download the fonts at build time and serve them from this site,
            // so visitors never connect to Google (GDPR).
            processors: createLocalFontProcessor(),
        }),
    ],
    theme: {
        colors: {
            primary: '#1a1a1a',
            secondary: '#666666',
            accent: '#000000',
        },
    },
    shortcuts: {
        'link-hover': 'hover:opacity-70 transition-opacity duration-200',
    },
})
