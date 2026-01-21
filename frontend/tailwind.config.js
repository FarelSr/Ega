/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/index.html',
    './src/**/*.{html,ts}'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Roboto', 'Arial', 'sans-serif']
      }
    }
  },
  safelist: [
    'border-blue-500',
    'text-blue-600',
    'border-transparent',
    'text-gray-500',
    'hover:text-gray-700',
    'bg-blue-500',
    'hover:bg-blue-700',
    'bg-green-500',
    'hover:bg-green-700',
    'bg-purple-500',
    'hover:bg-purple-700',
    'bg-gray-500',
    'hover:bg-gray-700',
    'bg-orange-500',
    'hover:bg-orange-700',
    'disabled:opacity-60',
    'animate-spin',
    'animate-pulse',
    'rounded-lg',
    'shadow-sm'
  ],
  plugins: []
}
