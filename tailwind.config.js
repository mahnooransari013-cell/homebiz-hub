export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { cream: '#F6F1E7', beige: '#E8DFCC', forest: { DEFAULT: '#1F3D2B', 700: '#2A5039', 50: '#EAF0EB' }, clay: '#8F4E12' },
    fontFamily: { display: ['Fraunces', 'Georgia', 'serif'], sans: ['Inter', 'system-ui', 'sans-serif'] }
  } },
  plugins: []
}
