import { defineConfig, presetWebFonts } from 'unocss'
import presetWind3 from '@unocss/preset-wind3'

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
