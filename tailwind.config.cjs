/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./frontend/app/**/*.{ts,tsx}", "./frontend/src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1f2933",
        muted: "#65727e",
        brand: "#246b55"
      }
    }
  },
  plugins: []
};
