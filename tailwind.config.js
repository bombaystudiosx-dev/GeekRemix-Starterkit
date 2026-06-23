module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './src/**/*.{native,web}.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        'graphite': '#1a1a1a',
        'metal-dark': '#0d0d0d',
        'surface': '#262626',
        'surface-light': '#333333',
        'border': '#404040',
        'primary': '#00ff66',
        'primary-dark': '#00cc52',
        'accent': '#cc9966',
        'danger': '#ff4444',
        'success': '#00ff66',
        'warning': '#ffaa00',
        'text-primary': '#ffffff',
        'text-secondary': '#b3b3b3',
        'text-muted': '#808080'
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        '2xl': '32px',
        '3xl': '48px'
      },
      fontSize: {
        'xs': '12px',
        'sm': '14px',
        'base': '16px',
        'lg': '18px',
        'xl': '20px',
        '2xl': '24px',
        '3xl': '32px',
        'display': '48px'
      },
      borderRadius: {
        'none': '0px',
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
        'full': '9999px'
      },
      shadows: {
        'sm': '0 1px 2px rgba(0, 0, 0, 0.5)',
        'md': '0 4px 8px rgba(0, 0, 0, 0.6)',
        'lg': '0 8px 16px rgba(0, 0, 0, 0.7)',
        'xl': '0 12px 24px rgba(0, 0, 0, 0.8)',
        'glow': '0 0 8px rgba(0, 255, 102, 0.3)'
      }
    }
  },
  plugins: []
};
