
import React, { useState } from "react";
import { Box, Typography } from "@mui/material";

function PortfolioPuppy() {
  const [petted, setPetted] = useState(false);

  const handlePet = () => {
    setPetted(true);
    setTimeout(() => setPetted(false), 1200);
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        py: 5,
        px: 2,
      }}
    >
      <Box
        onClick={handlePet}
        sx={{
          textAlign: "center",
          cursor: "pointer",
          userSelect: "none",
          transition: "transform 0.3s ease",
          "&:hover": {
            transform: "translateY(-4px)",
          },
        }}
      >
        <style>
          {`
            @keyframes puppyWag {
              0%, 100% { transform: rotate(0deg); }
              25% { transform: rotate(-12deg); }
              75% { transform: rotate(12deg); }
            }

            @keyframes puppyBounce {
              0%, 100% { transform: translateY(0); }
              50% { transform: translateY(-5px); }
            }

            .puppy-face {
              display: inline-block;
              font-size: 48px;
              animation: puppyBounce 3s ease-in-out infinite;
            }

            .puppy-face.petted {
              animation: puppyBounce 0.5s ease-in-out infinite;
            }

            .puppy-tail {
              display: inline-block;
              transform-origin: 50% 90%;
            }

            .puppy-tail.wagging {
              animation: puppyWag 0.18s ease-in-out infinite;
            }

            @media (prefers-reduced-motion: reduce) {
              .puppy-face, .puppy-tail {
                animation: none !important;
              }
            }
          `}
        </style>

        <Box sx={{ position: "relative", display: "inline-block" }}>
          <span className={`puppy-face ${petted ? "petted" : ""}`}>
            🐶
          </span>
          <span
            className={`puppy-tail ${petted ? "wagging" : ""}`}
            style={{
              position: "absolute",
              right: -5,
              bottom: 5,
              fontSize: 19,
            }}
          >
            〰️
          </span>
        </Box>

        <Typography
          sx={{
            mt: 1,
            fontSize: "13px",
            fontWeight: 600,
            color: "#1D1D1F",
          }}
        >
          {petted ? "That feels nice! ♡" : "Meet my little coding buddy"}
        </Typography>

        <Typography
          sx={{
            mt: 0.5,
            fontSize: "11px",
            color: "#86868B",
          }}
        >
          {petted ? "Thanks for the pets!" : "A little break from debugging. Tap to say hi."}
        </Typography>
      </Box>
    </Box>
  );
}

export default PortfolioPuppy;
