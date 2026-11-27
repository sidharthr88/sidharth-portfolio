
import React, { useState, useEffect } from "react";
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  Box,
} from "@mui/material";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import DeveloperTerminal from "./components/DeveloperTerminal";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import LoadingScreen from "./components/LoadingScreen";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  const [mode, setMode] = useState(() => {
    return localStorage.getItem("portfolio-theme") || "light";
  });

  const isDark = mode === "dark";

  const toggleTheme = () => {
    setMode((prevMode) => {
      const newMode = prevMode === "light" ? "dark" : "light";
      localStorage.setItem("portfolio-theme", newMode);
      return newMode;
    });
  };

  const theme = createTheme({
    palette: {
      mode,
      primary: {
        main: "#0071E3",
      },
      background: {
        default: isDark ? "#151518" : "#FFFFFF",
        paper: isDark ? "#202024" : "#FFFFFF",
      },
      text: {
        primary: isDark ? "#F5F5F7" : "#1D1D1F",
        secondary: isDark ? "#A1A1AA" : "#6E6E73",
      },
    },
    typography: {
      fontFamily: [
        "-apple-system",
        "BlinkMacSystemFont",
        "Segoe UI",
        "Roboto",
        "Helvetica Neue",
        "Arial",
        "sans-serif",
      ].join(","),
    },
    shape: {
      borderRadius: 12,
    },
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      {isLoading ? (
        <LoadingScreen />
      ) : (
        <Box
          sx={{
            overflowX: "hidden",
            minHeight: "100vh",
            bgcolor: "background.default",
            color: "text.primary",
            transition: "background-color 0.35s ease, color 0.35s ease",
          }}
        >
          <Navbar
            mode={mode}
            toggleTheme={toggleTheme}
          />

          <Hero />
          <About />

          <Box sx={{ py: 2 }}>
            <DeveloperTerminal />
          </Box>

          <Skills />
          <Projects />
          <Education />
          <Experience />
          <Achievements />
          <Contact />
          <Footer />
        </Box>
      )}
    </ThemeProvider>
  );
}

export default App;
