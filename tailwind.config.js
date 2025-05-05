

// /** @type {import('tailwindcss').Config} */
// export default {
//   content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
//   theme: {
//     extend: {
//       fontFamily: {
//         montserrat: ["Montserrat", "sans-serif"], // Add Montserrat as a custom font
//       },
//       animation: {
//         slideDown: "slideDown 1s ease-out forwards",
//         slideUp: "slideUp 1s ease-out forwards",
//         pulseRing: "pulse-ring 2s infinite", // Existing pulse-ring animation
//         ripple: "ripple 2s infinite", // Added ripple animation
//         rotate: "rotateAnimation 5s infinite linear",
//         "left-right": "leftRight 2s ease-in-out infinite",
//       },
//       keyframes: {
//         slideDown: {
//           "0%": { transform: "translateY(-100%)", opacity: 0 },
//           "100%": { transform: "translateY(0)", opacity: 1 },
//         },
//         slideUp: {
//           "0%": { transform: "translateY(100%)", opacity: 0 },
//           "100%": { transform: "translateY(0)", opacity: 1 },
//         },
//         pulseRing: {
//           // Existing keyframes for pulse-ring animation
//           "0%": { transform: "scale(0.8)", opacity: 1 },
//           "100%": { transform: "scale(1.2)", opacity: 0 },
//         },
//         ripple: {
//           // New keyframes for ripple animation
//           "0%": { transform: "scale(0.8)", opacity: 1 },
//           "100%": { transform: "scale(2.5)", opacity: 0 },
//         },
//         rotateAnimation: {
//           "0%": { transform: "rotate(0deg)" },
//           "100%": { transform: "rotate(360deg)" },
//         },
//         leftRight: {
//           "0%, 100%": { transform: "translateX(-10px)" },
//           "50%": { transform: "translateX(10px)" },
//         },
//       },
//       spacing: {
//         "delay-1000": "1000ms",
//         "delay-2000": "2000ms",
//         "delay-3000": "3000ms",
//       },
//       animationDelay: {
//         0: "0ms",
//         1000: "1000ms",
//         2000: "2000ms",
//         3000: "3000ms",
//       },
//     },
//   },
//   plugins: [],
// };

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        montserrat: ["Montserrat", "sans-serif"], // Add Montserrat as a custom font
        helvetica: ["IBM Plex Sans", "sans-serif"], // IBM Plex Sans as a custom font
        // helvetica: ["Quicksand", "sans-serif"],

      },
      animation: {
        slideDown: "slideDown 1s ease-out forwards",
        slideUp: "slideUp 1s ease-out forwards",
        pulseRing: "pulse-ring 2s infinite",
        ripple: "ripple 2s infinite",
        rotate: "rotateAnimation 5s infinite linear",
        "left-right": "leftRight 2s ease-in-out infinite",
        spin: "spinAnimation 1s linear infinite", // ✅ Added spin animation
        pageTurn: "pageTurn 2.5s infinite ease-in-out", // Define the animation
        bounceDots: "bounceDots 1.5s ease-in-out infinite",
        fadeIn: "fadeIn 0.5s ease-out",
        fadeOut: "fadeOut 0.5s ease-in forwards", // Ensure forwards keeps it hidden


      },
      keyframes: {
        slideDown: {
          "0%": { transform: "translateY(-100%)", opacity: 0 },
          "100%": { transform: "translateY(0)", opacity: 1 },
        },
        slideUp: {
          "0%": { transform: "translateY(100%)", opacity: 0 },
          "100%": { transform: "translateY(0)", opacity: 1 },
        },
        pulseRing: {
          "0%": { transform: "scale(0.8)", opacity: 1 },
          "100%": { transform: "scale(1.2)", opacity: 0 },
        },
        ripple: {
          "0%": { transform: "scale(0.8)", opacity: 1 },
          "100%": { transform: "scale(2.5)", opacity: 0 },
        },
        rotateAnimation: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        leftRight: {
          "0%, 100%": { transform: "translateX(-10px)" },
          "50%": { transform: "translateX(10px)" },
        },
        spinAnimation: { // ✅ Added spin animation keyframes
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        pageTurn: {
          "0%": { transform: "rotateY(0deg)" },
          "50%": { transform: "rotateY(-360deg)" }, // Slight tilt
          "100%": { transform: "rotateY(0deg)" },
        },
        bounceDots: {
          "0%, 100%": { transform: "translateY(0)" },
          "25%": { transform: "translateY(-10px)" },
          "50%": { transform: "translateY(0)" },
          "75%": { transform: "translateY(10px)" },
        },
        fadeIn: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
        fadeOut: {
          "0%": { opacity: 1 },
          "100%": { opacity: 0 },
        },
      },
      spacing: {
        "delay-1000": "1000ms",
        "delay-2000": "2000ms",
        "delay-3000": "3000ms",
      },
      animationDelay: {
        0: "0ms",
        500: "500ms",
        1000: "1000ms",
        1500: "1500ms",
        2000: "2000ms",
        2500: "2500ms",
        3000: "3000ms",
      },
    },
  },
  plugins: [],
};
