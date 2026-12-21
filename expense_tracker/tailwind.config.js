/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: [
    "./app/**/*.{js,jsx,ts,tsx}", 
    "./components/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}", // Key: ensure this path covers the files where you wrote the classes
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        "poppins-light": ['Poppins-Light'],
        "poppins-regular": ['Poppins-Regular'],
        "poppins-medium": ['Poppins-Medium'],
        "poppins-semibold": ['Poppins-SemiBold'],
        "poppins-bold": ['Poppins-Bold'],
        "poppins-black": ['Poppins-Black'],
      },
      colors: {
        // 'background': '#f1f5f9',
        // 'primary': '#3b82f6',
        // 'secondary': '#2563eb',
        // 'accent': '#93c5fd',
        // 'text': '#1e3a8a',

        'blue': '#1253ed',
        'darkBlue': '#03369D',
        'lightBlue': '#DFE9FF',
        'light': '#f2f4f7',
        'white': '#ffffff',
        'grayLight': '#DBE1E8',
        'gray': '#767ABC',
        'grayDark': '#4B5666',
        'dark': '#131415'

      }
    },
  },
  plugins: [],
}