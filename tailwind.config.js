/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        base: '#070b11',
        base2: '#0a0e14',
        panel: '#0d1219',
        line: '#1c2530',
        teal: '#1d9e75',
        tealL: '#5dcaa5',
        blue: '#378add',
        blueL: '#85b7eb',
        purple: '#7f77dd',
        purpleL: '#afa9ec',
        ink: '#eaf1f8',
        sub: '#8a99ad',
        faint: '#56657a',
      },
      fontFamily: {
        sans: ['Inter', 'Pretendard', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
