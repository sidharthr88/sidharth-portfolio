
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

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#0071E3",
    },
    background: {
      default: "#FFFFFF",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#1D1D1F",
      secondary: "#6E6E73",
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

function App() {
  const [isLoading, setIsLoading] = useState(true);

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
          }}
        >
          <Navbar />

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
