/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      colors: {
        primary: "var(--color-primary)",
        secondary: "var(--color-secondary)",
        accent: "var(--color-accent)",
        
        background: {
          DEFAULT: "var(--color-background)",
          secondary: "var(--color-background-secondary)",
          tertiary: "var(--color-background-tertiary)",
          quaternary: "var(--color-background-quaternary)",
        },
        
        foreground: {
          DEFAULT: "var(--color-foreground)",
          secondary: "var(--color-foreground-secondary)",
          muted: "var(--color-foreground-muted)",
          disabled: "var(--color-foreground-disabled)",
        },
        
        border: {
          DEFAULT: "var(--color-border)",
          light: "var(--color-border-light)",
          lighter: "var(--color-border-lighter)",
        },
        
        success: "var(--color-success)",
        warning: "var(--color-warning)",
        danger: "var(--color-danger)",
        info: "var(--color-info)",
        
        hover: "var(--color-hover)",
        active: "var(--color-active)",
        focus: "var(--color-focus)",
        disabled: "var(--color-disabled)",
        
        glass: {
          bg: "var(--glass-bg)",
          border: "var(--glass-border)",
          dark: "var(--glass-bg-dark)",
        },
        
        shadow: {
          primary: "var(--shadow-primary)",
          accent: "var(--shadow-accent)",
          dark: "var(--shadow-dark)",
          light: "var(--shadow-light)",
        },
      },
      backgroundImage: {
        'gradient-primary': 'var(--gradient-primary)',
        'gradient-secondary': 'var(--gradient-secondary)',
        'gradient-accent': 'var(--gradient-accent)',
        'gradient-hover': 'var(--gradient-hover)',
      },
    },
  },
  plugins: [],
};