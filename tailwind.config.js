/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./pages/sales.html" , "./pages/contact.html" , "./node_modules/flowbite/**/*.js","./pages/**/*.{js,ts,jsx,tsx, html}", "./pages/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
    container: {
      center: true,       
      padding: '1rem',
  } ,
  width: {
        '3/5': '60%',
      } ,
      fontFamily:{
        myfont: ["main-font", "sans-serif"] ,
        sego: ['sego']
      } ,

      colors: {
      customGreen: '#205359',
    } ,

    },
  },
  plugins: [],
}

