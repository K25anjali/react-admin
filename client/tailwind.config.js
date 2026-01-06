/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'page-bg': '#f5f5f5',
        'sidebar-bg': '#33414e',
        'sidebar-text': '#ffffff',
        'sidebar-hover': '#3d4e5d',
        'sidebar-active': '#273541',
      },
    },
  },
  plugins: [],
}
