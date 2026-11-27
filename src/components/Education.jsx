import React from "react";
import { Box, Typography, Grid, Paper, Chip } from "@mui/material";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";

function Education() {
  const education = [
    {
      period: "2022 – 2026",
      degree: "B.Tech in Computer Science and Engineering",
      institution: "University College of Engineering Kariavattom",
      location: "Kerala, India",
      description:
        "Completed undergraduate studies in Computer Science and Engineering, developing an interest in software development and full-stack web technologies.",
    },
    {
      period: "Higher Secondary",
      degree: "Higher Secondary Education",
      institution: "NSS HSS Kesavadasapuram",
      location: "Kerala, India",
      description:
        "Completed higher secondary education under the Kerala State syllabus.",
    },
  ];

  return (
    <Box
      id="education"
      sx={{
        backgroundColor: "#F5F5F7",
        py: { xs: 9, md: 14 },
        px: { xs: 3, md: 5 },
      }}
    >
      <Box sx={{ maxWidth: "1200px", mx: "auto" }}>
        <Typography
          sx={{
            color: "#86868B",
            fontSize: "12px",
            fontWeight: 600,
            letterSpacing: "2.5px",
            mb: 3,
          }}
        >
          MY ACADEMIC JOURNEY
        </Typography>

        <Typography
          component="h2"
          sx={{
            fontSize: { xs: "2.7rem", md: "4.2rem" },
            fontWeight: 700,
            letterSpacing: "-2px",
            color: "#1D1D1F",
            mb: 6,
          }}
        >
          Where it all started.
        </Typography>

        <Grid container spacing={3}>
          {education.map((item, index) => (
            <Grid
              key={item.degree}
              size={{ xs: 12, md: 6 }}
            >
              <Paper
                elevation={0}
                sx={{
                  height: "100%",
                  boxSizing: "border-box",
                  backgroundColor: "#FFFFFF",
                  borderRadius: "22px",
                  p: { xs: 3, md: 4 },
                  border: "1px solid #E8E8ED",
                  transition: "transform 0.3s ease",

                  "&:hover": {
                    transform: "translateY(-5px)",
                  },
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 4,
                  }}
                >
                  <SchoolOutlinedIcon
                    sx={{ fontSize: 30, color: "#1D1D1F" }}
                  />

                  <Chip
                    label={item.period}
                    size="small"
                    sx={{
                      backgroundColor: "#F5F5F7",
                      color: "#424245",
                      fontWeight: 500,
                    }}
                  />
                </Box>

                <Typography
                  sx={{
                    fontSize: "1.35rem",
                    fontWeight: 650,
                    lineHeight: 1.4,
                    color: "#1D1D1F",
                  }}
                >
                  {item.degree}
                </Typography>

                <Typography
                  sx={{
                    color: "#6E6E73",
                    fontSize: "0.95rem",
                    mt: 1.5,
                  }}
                >
                  {item.institution}
                </Typography>

                <Typography
                  sx={{
                    color: "#86868B",
                    fontSize: "0.85rem",
                    mt: 0.5,
                  }}
                >
                  {item.location}
                </Typography>

                <Typography
                  sx={{
                    color: "#6E6E73",
                    fontSize: "0.9rem",
                    lineHeight: 1.8,
                    mt: 3,
                    minHeight: { md: "80px" },
                  }}
                >
                  {item.description}
                </Typography>

                <Box
                  sx={{
                    mt: 4,
                    pt: 3,
                    borderTop: "1px solid #E5E5E7",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: "2rem",
                      fontWeight: 700,
                      letterSpacing: "-1px",
                      color: "#1D1D1F",
                    }}
                  >
                    {item.score}
                  </Typography>

                  <Typography
                    sx={{
                      color: "#86868B",
                      fontSize: "12px",
                      mt: 0.5,
                    }}
                  >
                    {item.scoreLabel}
                  </Typography>
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}

export default Education;
