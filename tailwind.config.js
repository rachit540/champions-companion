/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Custom Pokémon-inspired color palette
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        // Pokémon-type specific colors
        pokemon: {
          normal: 'hsl(var(--pokemon-normal))',
          fire: 'hsl(var(--pokemon-fire))',
          water: 'hsl(var(--pokemon-water))',
          electric: 'hsl(var(--pokemon-electric))',
          grass: 'hsl(var(--pokemon-grass))',
          ice: 'hsl(var(--pokemon-ice))',
          fighting: 'hsl(var(--pokemon-fighting))',
          poison: 'hsl(var(--pokemon-poison))',
          ground: 'hsl(var(--pokemon-ground))',
          flying: 'hsl(var(--pokemon-flying))',
          psychic: 'hsl(var(--pokemon-psychic))',
          bug: 'hsl(var(--pokemon-bug))',
          rock: 'hsl(var(--pokemon-rock))',
          ghost: 'hsl(var(--pokemon-ghost))',
          dragon: 'hsl(var(--pokemon-dragon))',
          dark: 'hsl(var(--pokemon-dark))',
          steel: 'hsl(var(--pokemon-steel))',
          fairy: 'hsl(var(--pokemon-fairy))',
        },
        // Custom palette values
        darknavy: '#0a0f2a',
        charcoal: '#1a1f36',
        sunburst: '#ff6b35',
        midnight: '#151c31',
        electric: '#7c3aed',
        ivory: '#e8e6e3',
        faded: '#a0a4a8',
        lush: '#38bdf8',
        vermilion: '#f87171',
        gold: '#fbbf24',
      },
      borderRadius: {
        lg: 'var(--radius-lg)',
        md: 'var(--radius-md)',
        sm: 'var(--radius-sm)',
      },
      keyframes: {
        accordion-down: {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-height)' },
        },
        accordion-up: {
          from: { height: 'var(--radix-accordion-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        accordion-down: 'accordion-down 0.2s ease-out',
        accordion-up: 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}