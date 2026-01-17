import '@unocss/reset/tailwind.css'
import 'virtual:uno.css'
import './style.css'

// Dark mode toggle functionality
const initTheme = () => {
    const themeToggle = document.getElementById('theme-toggle')
    const html = document.documentElement

    // Get stored theme or default to system preference
    const getTheme = () => {
        const stored = localStorage.getItem('theme')
        if (stored) return stored
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    }

    // Apply theme to document
    const applyTheme = (theme) => {
        if (theme === 'dark') {
            html.classList.add('dark')
        } else {
            html.classList.remove('dark')
        }
    }

    // Initialize with system preference or stored value
    applyTheme(getTheme())

    // Toggle theme on button click
    themeToggle?.addEventListener('click', () => {
        const currentTheme = html.classList.contains('dark') ? 'dark' : 'light'
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark'
        
        localStorage.setItem('theme', newTheme)
        applyTheme(newTheme)
    })

    // Listen for system theme changes (only if no stored preference)
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            applyTheme(e.matches ? 'dark' : 'light')
        }
    })
}

// Run on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTheme)
} else {
    initTheme()
}
