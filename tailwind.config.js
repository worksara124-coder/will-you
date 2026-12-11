/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivoire: '#F8F5EF',
        poudre: '#E8C5C1',
        champagne: '#C6A66B',
        noir: '#22201E',
        taupe: '#9C8D80',
        // Taupe assombri pour les petits textes (contraste AA sur ivoire)
        'taupe-fonce': '#6F6358',
        // Identité WILL YOU? (or relevé sur le logo)
        'or-clair': '#F1E3BE',
        or: '#C9A766',
        'or-fonce': '#A07D3C',
        'rose-or': '#A07D3C', // accents (alias conservé)
      },
      fontFamily: {
        logo: ['Jost', 'Futura', 'Poppins', 'sans-serif'],
        // Script du « You » du logo
        'logo-script': ['Allura', 'cursive'],
        // Script fin et élancé, proche de « Enough » sur la photo de référence
        manuscrite: ['Allison', 'cursive'],
        sans: ['Poppins', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        luxe: '0.32em',
      },
      transitionTimingFunction: {
        douce: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
