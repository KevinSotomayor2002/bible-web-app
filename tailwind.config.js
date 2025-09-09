module.exports = {
  content: ['./src/**/*.{html,ts}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'sidebar': {
          light: '#f3f4f6',
          dark: '#1f2937'
        },
        'sidebar-hover': {
          light: '#e5e7eb',
          dark: '#374151'
        },
        'main-bg': {
          light: '#ffffff',
          dark: '#111827'
        }
      }
    }
  },
  plugins: [],
};
