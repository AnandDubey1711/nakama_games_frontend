export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0d0d0f",
        snow: "#f5f7ff",
        neon: "#00f5d4",
        slate: "#1d1f2a",
        haze: "#6a6f85",
      },
      fontFamily: {
        sans: ["Outfit", "sans-serif"],
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        glow: {
          "0%, 100%": { boxShadow: "0 0 18px rgba(0,245,212,0.15)" },
          "50%": { boxShadow: "0 0 32px rgba(0,245,212,0.4)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0px)" },
        },
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        glow: "glow 3s ease-in-out infinite",
        slideUp: "slideUp 0.6s ease-out",
      },
    },
  },
  plugins: [],
}
