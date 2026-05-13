module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        nova: {
          black: "#080808",
          charcoal: "#111111",
          card: "#161616",
          border: "#242424",
          muted: "#6B6B6B",
          silver: "#A8A8A8",
          white: "#F5F5F5",
          blue: "#3B82F6",
          "blue-dim": "#1D4ED8",
          glow: "rgba(59,130,246,0.12)",
        },
      },
      fontFamily: {
        display: ["'Inter'", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(2.5rem, 8vw, 5rem)", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        "display-lg": ["clamp(2rem, 5vw, 3.5rem)", { lineHeight: "1.1", letterSpacing: "-0.025em" }],
        "display-md": ["clamp(1.5rem, 4vw, 2.25rem)", { lineHeight: "1.2", letterSpacing: "-0.02em" }],
      },
      backgroundImage: {
        "radial-glow": "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(59,130,246,0.15), transparent)",
        "card-gradient": "linear-gradient(135deg, #161616 0%, #111111 100%)",
      },
      boxShadow: {
        "card-lg": "0 0 0 1px #242424, 0 20px 40px rgba(0,0,0,0.6)",
        "glow-blue": "0 0 30px rgba(59,130,246,0.2)",
        "btn-primary": "0 4px 24px rgba(59,130,246,0.35)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4,0,0.6,1) infinite",
        "scroll-x": "scrollX 30s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        scrollX: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
