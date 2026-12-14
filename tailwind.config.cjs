module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  // Touch screens fire :hover on tap and leave it stuck; only apply hover: where a real pointer hovers.
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      // `transition` also carries `scale`, so the .press feedback eases instead of snapping.
      transitionProperty: {
        DEFAULT:
          "color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter, scale",
      },
      transitionTimingFunction: {
        DEFAULT: "cubic-bezier(0.23, 1, 0.32, 1)",
      },
      colors: {
        brand: {
          green: "#61BB46",
          orange: "#61BB46",
          purple: "#342C80",
          yellow: "#FDF49B",
          navy: "#342C80",
          page: "#FAF8F0",
          blue: "#342C80",
          cream: "#EDE2B8",
          custard: "#FDF49B",
          milk: "#DFDEEF",
          aqua: "#A3D6D9",
          brown: "#66322C",
          berry: "#CD1F4C",
          paper: "#FAF8F0",
          line: "#D3D0DC",
          muted: "#676477",
        },
      },
      fontFamily: {
        arco: ["ARCO", "sans-serif"],
        display: ["Patrick Hand", "cursive", "sans-serif"],
        hand: ["Patrick Hand", "cursive", "sans-serif"],
        sans: ["Patrick Hand", "cursive", "sans-serif"],
      },
    },
  },
};
