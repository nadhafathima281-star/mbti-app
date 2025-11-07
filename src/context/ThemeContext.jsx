



// import React, { createContext, useState, useMemo, useContext, useEffect } from "react";
// import { ThemeProvider as MuiThemeProvider, createTheme } from "@mui/material/styles";

// const ThemeContext = createContext();

// export const ThemeProvider = ({ children }) => {
//   // Initial theme setup with system preference fallback
//   const getInitialMode = () => {
//     const savedTheme = localStorage.getItem("theme");
//     if (savedTheme) return savedTheme;
//     const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
//     return prefersDark ? "dark" : "light";
//   };

//   const [mode, setMode] = useState(getInitialMode);

//   const toggleTheme = () => {
//     const newMode = mode === "light" ? "dark" : "light";
//     setMode(newMode);
//     localStorage.setItem("theme", newMode);
//   };

//   // MUI theme configuration
//   const theme = useMemo(
//     () =>
//       createTheme({
//         palette: {
//           mode,
//           ...(mode === "dark"
//             ? {
//                 background: {
//                   default: "#0f172a", // Deep navy background
//                   paper: "#1e293b",   // Card / container background
//                 },
//                 text: {
//                   primary: "#f8fafc", // Bright white text
//                   secondary: "#cbd5e1", // Muted gray text
//                 },
//                 primary: {
//                   main: "#a78bfa", // Lavender purple accent
//                 },
//                 secondary: {
//                   main: "#7c3aed", // Deeper purple for hover/focus
//                 },
//               }
//             : {
//                 background: {
//                   default: "#f9fafb", // Subtle gray background
//                   paper: "#ffffff",   // White for cards/containers
//                 },
//                 text: {
//                   primary: "#1e293b", // Deep slate text
//                   secondary: "#475569", // Muted gray text
//                 },
//                 primary: {
//                   main: "#7c3aed", // Main purple accent
//                 },
//                 secondary: {
//                   main: "#a78bfa", // Softer lavender
//                 },
//               }),
//         },
//         typography: {
//           fontFamily: "'Poppins', 'Roboto', sans-serif",
//           h1: { fontWeight: 600 },
//           h2: { fontWeight: 500 },
//           body1: { lineHeight: 1.6 },
//         },
//         shape: {
//           borderRadius: 12,
//         },
//       }),
//     [mode]
//   );

//   // Update HTML class for global CSS usage (dark/light themes)
//   useEffect(() => {
//     document.documentElement.classList.remove("light", "dark");
//     document.documentElement.classList.add(mode);
//   }, [mode]);

//   return (
//     <ThemeContext.Provider value={{ mode, toggleTheme }}>
//       <MuiThemeProvider theme={theme}>{children}</MuiThemeProvider>
//     </ThemeContext.Provider>
//   );
// };

// // Custom hook for accessing theme context
// export const useThemeContext = () => useContext(ThemeContext);


import React, { createContext, useState, useMemo, useContext, useEffect } from "react";
import { ThemeProvider as MuiThemeProvider, createTheme } from "@mui/material/styles";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  // Detect initial theme (saved or system)
  const getInitialMode = () => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) return savedTheme;
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    return prefersDark ? "dark" : "light";
  };

  const [mode, setMode] = useState(getInitialMode);

  const toggleTheme = () => {
    const newMode = mode === "light" ? "dark" : "light";
    setMode(newMode);
    localStorage.setItem("theme", newMode);
  };

  // 🎨 Refined MBTI-style palette
  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          ...(mode === "dark"
            ? {
                background: {
                  default: "#0b1120", // deep navy-blue background
                  paper: "#1c2536",   // darker card
                },
                text: {
                  primary: "#f1f5f9", // soft white
                  secondary: "#94a3b8", // cool gray-blue
                },
                primary: {
                  main: "#a78bfa", // lavender-purple accent
                },
                secondary: {
                  main: "#6366f1", // indigo accent for buttons/links
                },
              }
            : {
                background: {
                  default: "#f9fafb", // off-white background
                  paper: "#ffffff",   // white cards
                },
                text: {
                  primary: "#1e293b", // deep slate text
                  secondary: "#475569", // muted gray-blue text
                },
                primary: {
                  main: "#6366f1", // calm indigo
                },
                secondary: {
                  main: "#a78bfa", // lavender highlight
                },
              }),
        },
        typography: {
          fontFamily: "'Poppins', 'Roboto', sans-serif",
          h1: { fontWeight: 600 },
          h2: { fontWeight: 500 },
          body1: { lineHeight: 1.6 },
        },
        shape: {
          borderRadius: 10,
        },
      }),
    [mode]
  );

  // Add light/dark class to <html>
  useEffect(() => {
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(mode);
  }, [mode]);

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme }}>
      <MuiThemeProvider theme={theme}>{children}</MuiThemeProvider>
    </ThemeContext.Provider>
  );
};

// Custom hook
export const useThemeContext = () => useContext(ThemeContext);