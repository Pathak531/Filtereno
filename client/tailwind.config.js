/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0F3D5E', // Deep Pharma Blue
          light: '#1F6AE1',   // Sky Blue
        },
        secondary: {
          DEFAULT: '#00BFA6', // Teal Green
        },
        accent: '#F8FAFC',    // Soft White
        dark: '#1E293B',      // Dark Grey
      },
      fontFamily: {
        heading: ['Poppins', 'Montserrat', 'sans-serif'],
        body: ['Inter', 'Open Sans', 'sans-serif'],
      },
      animation: {
        'glow': 'glow 2s infinite alternate',
        'marquee': 'marquee 40s linear infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px #25D366, 0 0 10px #25D366' },
          '100%': { boxShadow: '0 0 15px #25D366, 0 0 30px #25D366' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      }
    },
  },
  plugins: [],
}
