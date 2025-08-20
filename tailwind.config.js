/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        primary: "rgb(12,23,47)", 
        secondary: "#4B0082", 
        // secondary: "#4169E1",
        third:"#373435",
        newcolor:"rgb(109,116,130)",
        offwhite:"#FAFAFA",
        newoffwhite:"rgb(243,243,245)",
        newtextcolor:"#45474D"

      },
      fontFamily: {
        roboto: ['Roboto', 'sans-serif'],
      },
      backgroundImage: {
        'icon-gradient': 'linear-gradient(to right, #12c2e9, #c471ed, #f64f59)',
      },
      fontFamily: {
        korolev: ['Korolev Condensed', 'sans-serif'],
    },
      plugins: [
        function ({ addUtilities }) {
          addUtilities({
            '.scrollbar-hide': {
              '::-webkit-scrollbar': {
                display: 'none',
              },
              '-ms-overflow-style': 'none', 
              'scrollbar-width': 'none',    
            },
          });
        },
        ],
      
    },
  },
 
}