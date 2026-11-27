
import React from "react";
import { Box, Typography, Grid } from "@mui/material";
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import LightbulbOutlinedIcon from "@mui/icons-material/LightbulbOutlined";

function About() {
  const strengths = [
    {
      icon: <CodeOutlinedIcon />,
      title: "Building things",
      description:
        "Turning ideas into practical web applications.",
    },
    {
      icon: <GroupsOutlinedIcon />,
      title: "Working with people",
      description:
        "Team coordination, communication, and collaboration.",
    },
    {
      icon: <LightbulbOutlinedIcon />,
      title: "Thinking creatively",
      description:
        "Combining design, technology, and problem-solving.",
    },
  ];

  return (
    <Box
      id="about"
      sx={{
        maxWidth: "1200px",
        mx: "auto",
        px: { xs: 3, md: 5 },
        pt: { xs: 6, md: 8 },
        pb: { xs: 2, md: 3 },
        backgroundColor: "#FFFFFF",
      }}
    >
      <Typography
        sx={{
          color: "#86868B",
          fontSize: "12px",
          fontWeight: 600,
          letterSpacing: "2.5px",
          mb: 3,
        }}
      >
        GET TO KNOW ME
      </Typography>

      <Typography
        component="h2"
        sx={{
          fontSize: { xs: "2.5rem", md: "4.5rem" },
          fontWeight: 700,
          letterSpacing: "-2px",
          lineHeight: 1.1,
          color: "#1D1D1F",
          mb: 2,
        }}
      >
        Curious by nature.
        <br />
        <Box component="span" sx={{ color: "#6E6E73" }}>
          A builder by passion.
        </Box>
      </Typography>

      <Grid container spacing={{ xs: 4, md: 6 }} sx={{ mt: 2 }}>
        <Grid size={{ xs: 12, md: 7 }}>
          <Typography
            sx={{
              fontSize: { xs: "1rem", md: "1.1rem" },
              lineHeight: 1.9,
              color: "#6E6E73",
            }}
          >
            I'm Sidharth, a Computer Science graduate who enjoys
            turning ideas into practical digital experiences.
            I work across the stack, from creating user interfaces
            to developing backend functionality.
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: "1rem", md: "1.1rem" },
              lineHeight: 1.9,
              color: "#6E6E73",
              mt: 3,
            }}
          >
            Through projects like BRIKRO and my internship
            experience in DMS Report Automation, I've explored
            application development, problem-solving, teamwork
            and project coordination.
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: "1rem", md: "1.1rem" },
              lineHeight: 1.9,
              color: "#6E6E73",
              mt: 3,
            }}
          >
            I believe good software is more than code.
            It's about solving real problems, collaborating
            with people and continuously learning.
          </Typography>
        </Grid>

         <Grid
            size={{ xs: 12, md: 5 }}
            sx={{ mt: { xs: 0, md: -3 } }}
          >
          <Box
            sx={{
              backgroundColor: "#F5F5F7",
              borderRadius: "18px",
              p: { xs: 3, md: 4 },
              height: "100%",
              boxSizing: "border-box",
            }}
          >
            <Typography
              sx={{
                fontSize: "1.35rem",
                fontWeight: 600,
                color: "#1D1D1F",
                mb: 1,
              }}
            >
              What I bring.
            </Typography>

            <Typography
              sx={{
                color: "#6E6E73",
                fontSize: "0.9rem",
                lineHeight: 1.7,
                mb: 3,
              }}
            >
              More than just code.
            </Typography>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
              {strengths.map((item) => (
                <Box
                  key={item.title}
                  sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 2,
                  }}
                >
                  <Box
                    sx={{
                      color: "#0071E3",
                      display: "flex",
                      mt: 0.3,
                      "& svg": { fontSize: 24 },
                    }}
                  >
                    {item.icon}
                  </Box>

                  <Box>
                    <Typography
                      sx={{
                        fontSize: "1rem",
                        fontWeight: 600,
                        color: "#1D1D1F",
                      }}
                    >
                      {item.title}
                    </Typography>

                    <Typography
                      sx={{
                        color: "#6E6E73",
                        fontSize: "0.85rem",
                        lineHeight: 1.6,
                        mt: 0.5,
                      }}
                    >
                      {item.description}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}

export default About;
