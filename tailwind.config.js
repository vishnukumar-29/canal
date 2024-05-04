// tailwind.config.js
module.exports = {
  purge: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  darkMode: false, // or 'media' or 'class'
  theme: {
    extend: {
      colors: {
        green: "#127780",
        lightBlack: "#161616",
        darkDray: "#424242",
        greyscale: "#81848A",
        yellow: "#FFD300",
        lightBlue: "#F6FAFD",
        darkPink: "#F75555",
      },
      screens: {
        xs: "375px",
      },
    },
  },
  variants: {
    extend: {},
  },
  plugins: [],
};
