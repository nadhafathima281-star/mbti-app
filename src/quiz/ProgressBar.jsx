// import React, { useContext } from "react";
// import LinearProgress, { linearProgressClasses } from "@mui/material/LinearProgress";
// import { styled, useTheme } from "@mui/material/styles";
// import { useThemeContext } from "../context/ThemeContext";

// // Soft, theme-aware progress bar
// const BorderLinearProgress = styled(LinearProgress)(({ theme }) => ({
//   height: 10,
//   borderRadius: 5,
//   [`& .${linearProgressClasses.colorPrimary}`]: {
//     backgroundColor:
//       theme.palette.mode === "dark" ? "#2d1b55" : "#e6e0f8", // soft base background
//   },
//   [`& .${linearProgressClasses.bar}`]: {
//     borderRadius: 5,
//     backgroundImage:
//       theme.palette.mode === "dark"
//         ? "linear-gradient(90deg, #7b5fe0 0%, #5c33b0 100%)" // deep muted purple
//         : "linear-gradient(90deg, #a884f5 0%, #7a5de8 100%)", // soft lavender tone
//     transition: "width 0.4s ease-in-out",
//   },
// }));

// function ProgressBar({ current, total }) {
//   const progress = (current / total) * 100;
//   const { isDarkMode } = useThemeContext();
//   const theme = useTheme();

//   return (
//     <div
//       style={{
//         width: "100%",
//         marginBottom: "1.5rem",
//         color: isDarkMode ? "#d8cfff" : "#3c2e63",
//         transition: "color 0.3s ease",
//       }}
//     >
//       <BorderLinearProgress variant="determinate" value={progress} />
//       <p
//         style={{
//           textAlign: "center",
//           marginTop: "0.5rem",
//           fontSize: "0.9rem",
//           opacity: 0.8,
//         }}
//       >
//         Question {current} of {total}
//       </p>
//     </div>
//   );
// }

// export default ProgressBar;


import React from "react";
import LinearProgress, { linearProgressClasses } from "@mui/material/LinearProgress";
import { styled } from "@mui/material/styles";
import { useThemeContext } from "../context/ThemeContext";

const BorderLinearProgress = styled(LinearProgress)(({ theme, mode }) => ({
  height: 10,
  borderRadius: 5,
  [`& .${linearProgressClasses.colorPrimary}`]: {
    backgroundColor: mode === "dark" ? "#2d1b55" : "#e6e0f8", // base background
  },
  [`& .${linearProgressClasses.bar}`]: {
    borderRadius: 5,
    backgroundImage:
      mode === "dark"
        ? "linear-gradient(90deg, #a884f5 0%, #7a5de8 100%)" // lightish purple on dark
        : "linear-gradient(90deg, #7b5fe0 0%, #5c33b0 100%)", // deep purple on light
    transition: "width 0.4s ease-in-out",
  },
}));

function ProgressBar({ current, total }) {
  const { theme } = useThemeContext();
  const progress = (current / total) * 100;

  return (
    <div style={{ width: "100%", marginBottom: "1.5rem" }}>
      <BorderLinearProgress variant="determinate" value={progress} mode={theme} />
      <p
        style={{
          textAlign: "center",
          marginTop: "0.5rem",
          fontSize: "0.9rem",
          color: theme === "dark" ? "#e0e0e0" : "#333",
        }}
      >
        {current} / {total}
      </p>
    </div>
  );
}

export default ProgressBar;