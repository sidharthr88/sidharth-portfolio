import React from "react";
import { Box, Typography } from "@mui/material";

function LoadingScreen() {
  return (
    <Box
      sx={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        backgroundColor: "#FFFFFF",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        animation: "screenFade 0.6s ease",
        "@keyframes screenFade": {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
      }}
    >
      {/* SR Logo */}
      <Typography
        sx={{
          fontSize: { xs: "5rem", md: "6rem" },
          fontWeight: 700,
          color: "#1D1D1F",
          letterSpacing: "-0.09em",
          lineHeight: 1,
          opacity: 0,
          animation: "logoEntrance 1s ease forwards, logoGlitch 0.45s steps(1) 0.9s",
          "@keyframes logoEntrance": {
            from: {
              opacity: 0,
              transform: "translateY(12px) scale(0.96)",
              filter: "blur(6px)",
            },
            to: {
              opacity: 1,
              transform: "translateY(0) scale(1)",
              filter: "blur(0)",
            },
          },
          "@keyframes logoGlitch": {
            "0%, 100%": {
              textShadow: "none",
              transform: "translateX(0)",
            },
            "20%": {
              textShadow: "-3px 0 #0071E3, 3px 0 #FF4B4B",
              transform: "translateX(-2px)",
            },
            "40%": {
              textShadow: "3px 0 #0071E3, -3px 0 #FF4B4B",
              transform: "translateX(2px)",
            },
            "60%": {
              textShadow: "-2px 0 #0071E3, 2px 0 #FF4B4B",
              transform: "translateX(-1px)",
            },
            "80%": {
              textShadow: "none",
              transform: "translateX(0)",
            },
          },
        }}
      >
        SR
      </Typography>

      {/* Name */}
      <Typography
        sx={{
          mt: 3,
          color: "#1D1D1F",
          fontSize: "0.9rem",
          fontWeight: 600,
          letterSpacing: "0.16em",
          opacity: 0,
          animation: "nameReveal 0.8s ease 0.65s forwards",
          "@keyframes nameReveal": {
            from: {
              opacity: 0,
              transform: "translateY(8px)",
            },
            to: {
              opacity: 1,
              transform: "translateY(0)",
            },
          },
        }}
      >
        SIDHARTH R.
      </Typography>

      {/* Tagline */}
      <Typography
        sx={{
          mt: 1.5,
          color: "#86868B",
          fontSize: "0.7rem",
          letterSpacing: "0.16em",
          fontWeight: 500,
          opacity: 0,
          animation: "taglineReveal 0.8s ease 1s forwards",
          "@keyframes taglineReveal": {
            from: { opacity: 0 },
            to: { opacity: 1 },
          },
        }}
      >
        DEVELOPER · CREATOR · PROBLEM SOLVER
      </Typography>

      {/* Progress bar */}
      <Box
        sx={{
          width: 130,
          height: 2,
          mt: 5,
          backgroundColor: "#E5E5EA",
          borderRadius: 5,
          overflow: "hidden",
          opacity: 0,
          animation: "barReveal 0.5s ease 1.1s forwards",
          "@keyframes barReveal": {
            to: { opacity: 1 },
          },
        }}
      >
        <Box
          sx={{
            height: "100%",
            width: "100%",
            backgroundColor: "#0071E3",
            transformOrigin: "left",
            animation: "progress 1.8s ease-in-out forwards",
            "@keyframes progress": {
              from: { transform: "scaleX(0)" },
              to: { transform: "scaleX(1)" },
            },
          }}
        />
      </Box>
    </Box>
  );
}

export default LoadingScreen;
