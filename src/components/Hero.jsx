
import React, { useEffect, useRef, useState } from "react";
import { Box, Typography, Button, Stack } from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

function Hero() {
  const heroRef = useRef(null);
  const [playAnimation, setPlayAnimation] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlayAnimation(true);
        } else {
          setPlayAnimation(false);
        }
      },
      { threshold: 0.35 }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <Box
      id="home"
      ref={heroRef}
      className={playAnimation ? "hero-lightning-active" : ""}
      sx={{
        minHeight: { xs: "85vh", md: "calc(100vh - 58px)" },
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        backgroundColor: "#F5F5F7",
        px: { xs: 3, md: 5 },
        py: { xs: 8, md: 10 },
        textAlign: "center",
        overflow: "hidden",
      }}
    >
      {/* Lightning effect */}
      <Box className="hero-lightning" aria-hidden="true">
        <span className="lightning-bolt">⚡</span>
        <span className="lightning-flash" />
      </Box>

      <Box
        sx={{
          maxWidth: "1000px",
          width: "100%",
          mx: "auto",
          position: "relative",
          zIndex: 2,
        }}
      >
        <Typography
          className="hero-intro"
          sx={{
            color: "#6E6E73",
            fontSize: "12px",
            fontWeight: 600,
            letterSpacing: "3px",
            mb: 3,
          }}
        >
          HELLO, WORLD. I'M
        </Typography>

        <Typography
          component="h1"
          className="hero-glitch-name hero-name-reveal"
          sx={{
            fontSize: {
              xs: "3.2rem",
              sm: "4.5rem",
              md: "6.5rem",
            },
            fontWeight: 700,
            letterSpacing: {
              xs: "-2px",
              md: "-5px",
            },
            lineHeight: 1.05,
            color: "#1D1D1F",
          }}
        >
          <span className="hero-first-letter">S</span>idharth R.
        </Typography>

        <Typography
          component="h2"
          className="hero-glitch-role hero-role-reveal"
          sx={{
            fontSize: {
              xs: "1.3rem",
              sm: "1.8rem",
              md: "2.5rem",
            },
            fontWeight: 500,
            letterSpacing: "-1px",
            color: "#6E6E73",
            mt: 2,
          }}
        >
          I build things for the web.
        </Typography>

        <Typography
          className="hero-description-reveal"
          sx={{
            maxWidth: "620px",
            mx: "auto",
            mt: 3,
            color: "#6E6E73",
            fontSize: {
              xs: "0.95rem",
              md: "1.1rem",
            },
            lineHeight: 1.8,
          }}
        >
          Computer Science graduate and MERN Stack Developer passionate
          about building meaningful digital experiences. I enjoy
          transforming ideas into practical web applications, exploring
          new technologies, solving real-world problems, and creating
          solutions that make everyday tasks simpler. Always curious,
          constantly learning, and driven to build things that make a difference.
        </Typography>

        <Stack
          direction="row"
          spacing={2}
          sx={{
            mt: 5,
            width: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexWrap: "wrap",
            mx: "auto",
          }}
        >
          <Button
            onClick={() => scrollToSection("projects")}
            variant="contained"
            endIcon={<ArrowOutwardIcon />}
            sx={{
              backgroundColor: "#494d50",
              color: "#fff",
              px: 3.5,
              py: 1.4,
              borderRadius: "50px",
              textTransform: "none",
              fontSize: "15px",
              boxShadow: "none",
              "&:hover": {
                backgroundColor: "#0077ED",
                boxShadow: "none",
              },
            }}
          >
            Explore my work
          </Button>

          <Button
            onClick={() => scrollToSection("contact")}
            sx={{
              color: "#3b3d3f",
              textTransform: "none",
              fontSize: "15px",
              px: 2,
              "&:hover": {
                backgroundColor: "transparent",
                color: "#005BB5",
              },
            }}
          >
            Get in touch →
          </Button>
        </Stack>

        <Box sx={{ mt: { xs: 8, md: 12 } }}>
          <Typography
            sx={{
              color: "#86868B",
              fontSize: "11px",
              letterSpacing: "2px",
            }}
          >
            DESIGNING · DEVELOPING · LEARNING
          </Typography>

          <KeyboardArrowDownIcon
            sx={{
              color: "#86868B",
              mt: 1,
              fontSize: 28,
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}

export default Hero;
