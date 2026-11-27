import React from "react";
import { Box, Typography, Grid, Paper } from "@mui/material";

function Skills() {
  const skills = [
    {
      number: "01",
      category: "Frontend",
      description: "Creating clean and responsive user experiences.",
      items: ["HTML", "CSS", "JavaScript", "React"],
    },
    {
      number: "02",
      category: "Backend",
      description: "Building application logic and server-side functionality.",
      items: ["Node.js", "Express.js"],
    },
    {
      number: "03",
      category: "Database",
      description: "Working with data and database management.",
      items: ["MongoDB", "MySQL"],
    },
    {
      number: "04",
      category: "Tools",
      description: "Development tools and version control.",
      items: ["Git", "GitHub", "VS Code"],
    },
  ];

  return (
    <Box
      id="skills"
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
          WHAT I WORK WITH
        </Typography>

        <Typography
          component="h2"
          sx={{
            fontSize: { xs: "2.5rem", md: "4rem" },
            fontWeight: 700,
            letterSpacing: "-2px",
            color: "#1D1D1F",
            mb: 6,
          }}
        >
          The tools behind my work.
        </Typography>

        <Grid container spacing={3}>
          {skills.map((skill) => (
            <Grid
              key={skill.category}
              size={{ xs: 12, sm: 6, md: 3 }}
            >
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 3, md: 3.5 },
                  minHeight: "260px",
                  height: "100%",
                  boxSizing: "border-box",
                  borderRadius: "20px",
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #E8E8ED",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",

                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: "0 12px 35px rgba(0,0,0,0.06)",
                  },
                }}
              >
                <Typography
                  sx={{
                    color: "#86868B",
                    fontSize: "13px",
                    fontWeight: 600,
                    mb: 4,
                  }}
                >
                  {skill.number}
                </Typography>

                <Typography
                  sx={{
                    fontSize: "1.5rem",
                    fontWeight: 650,
                    color: "#1D1D1F",
                    letterSpacing: "-0.5px",
                  }}
                >
                  {skill.category}
                </Typography>

                <Typography
                  sx={{
                    color: "#86868B",
                    fontSize: "0.85rem",
                    lineHeight: 1.7,
                    mt: 1,
                    mb: 3,
                  }}
                >
                  {skill.description}
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 1,
                  }}
                >
                  {skill.items.map((item) => (
                    <Box
                      key={item}
                      sx={{
                        backgroundColor: "#F5F5F7",
                        borderRadius: "50px",
                        px: 1.5,
                        py: 0.8,
                      }}
                    >
                      <Typography
                        sx={{
                          color: "#424245",
                          fontSize: "12px",
                          fontWeight: 500,
                        }}
                      >
                        {item}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}

export default Skills;
