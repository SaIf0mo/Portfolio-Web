// /** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
        color: {
            txt: 'var(--txt)',
            sub: 'var(--sub)',
            blue: 'var(--blue)',
            bg: 'var(--bg)',
            bg2: 'var(--bg2)',
            bgHeader: 'var(--bgHeader)',
            border: 'var(--border)',
        }
    },
  },
  plugins: [],
};
