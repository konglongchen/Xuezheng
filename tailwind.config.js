module.exports = {
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: '#4F46E5',
        accent: '#F97316',
        mint: '#10B981',
        coral: '#EF4444',
        sky: '#06B6D4',
        softBlue: '#60A5FA'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui']
      }
    }
  },
  plugins: []
}