import type {Config} from 'tailwindcss';

export default {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './app/routes/**/*.{js,jsx,ts,tsx}', './app/components/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#3b82f6',
          secondary: '#2563eb',
        },
        // Danger/error colors used in button variants
        red: {
          600: '#dc2626',
          700: '#b91c1c',
        },
      },
      // Spacing values used in button variants
      spacing: {
        // Button padding values
        3: '0.75rem', // px-3
        4: '1rem', // px-4
        6: '1.5rem', // px-6
        // Button height values
        8: '2rem', // h-8
        10: '2.5rem', // h-10
        12: '3rem', // h-12
      },
      // Font sizes used in button variants
      fontSize: {
        sm: ['0.875rem', {lineHeight: '1.25rem'}], // text-sm
        base: ['1rem', {lineHeight: '1.5rem'}], // text-base
        lg: ['1.125rem', {lineHeight: '1.75rem'}], // text-lg
      },
      // Border radius used in buttons
      borderRadius: {
        md: '0.375rem', // rounded-md
      },
      // Ring offset used in button focus states
      ringOffsetWidth: {
        2: '2px', // ring-offset-2
      },
      // Ring width used in button focus states
      ringWidth: {
        2: '2px', // ring-2
      },
    },
  },
} satisfies Config;
