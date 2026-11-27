
import React from "react";
import {
  Box,
  Typography,
  Button,
  Chip,
  Grid,
  Paper,
} from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import GitHubIcon from "@mui/icons-material/GitHub";

function Projects() {
  const projects = [
    {
      number: "01",
      title: "BRIKRO",
      subtitle: "Smart Supplies. Smart Savings. Smarter Sites.",
      category: "FULL STACK DEVELOPMENT",
      description:
        "A Construction Material Reuse & Exchange Platform designed to connect buyers, sellers and transporters. The platform brings material exchange and transportation management together in one application.",
      highlights: [
        "Buyer and seller workflows",
        "OTP authentication",
        "Seller and transporter approval",
        "GPS-based location features",
        "Separate transportation fee management",
      ],
      technologies: [
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Material UI",
      ],
      background: "#F5F5F7",
      dark: false,
      github: null,
      liveDemo: null,
    },
    {
      number: "02",
      title: "DMS Report Automation",
      subtitle: "Automate. Validate. Visualize.",
      category: "INTERNSHIP PROJECT",
      description:
        "A web-based report automation system developed during my ICT Academy of Kerala internship. It automates report collection, validation and processing, with a dashboard for monitoring execution and results.",
      highlights: [
        "Playwright-based report automation",
        "Automated report validation",
        "PostgreSQL data management",
        "Execution logs and monitoring",
        "Scheduled automation using node-cron",
      ],
      technologies: [
        "React",
        "Node.js",
        "PostgreSQL",
        "Playwright",
        "Node-cron",
      ],
      background: "#1D1D1F",
      dark: true,
      github: null,
      liveDemo: null,
      role: "Team Lead · 4-member team",
    },
  ];

  return (
    <Box
      id="projects"
      sx={{
        backgroundColor: "#FFFFFF",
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
          SELECTED WORK
        </Typography>

        <Typography
          component="h2"
          sx={{
            fontSize: { xs: "2.8rem", md: "4.5rem" },
            fontWeight: 700,
            letterSpacing: "-2.5px",
            lineHeight: 1.1,
            color: "#1D1D1F",
          }}
        >
          Ideas, built into reality.
        </Typography>

        <Typography
          sx={{
            color: "#6E6E73",
            fontSize: "1.05rem",
            mt: 2,
            mb: 7,
          }}
        >
          A closer look at what I've been building.
        </Typography>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {projects.map((project) => (
            <Paper
              key={project.number}
              elevation={0}
              sx={{
                backgroundColor: project.background,
                color: project.dark ? "#FFFFFF" : "#1D1D1F",
                borderRadius: { xs: "20px", md: "28px" },
                overflow: "hidden",
                p: { xs: 3, md: 6 },
              }}
            >
              <Grid container spacing={4}>
                <Grid size={{ xs: 12, md: 7 }}>
                  <Typography
                    sx={{
                      color: project.dark ? "#A1A1A6" : "#86868B",
                      fontSize: "12px",
                      fontWeight: 600,
                      letterSpacing: "2px",
                      mb: 3,
                    }}
                  >
                    {project.category} · {project.number}
                  </Typography>

                  <Typography
                    component="h3"
                    sx={{
                      fontSize: { xs: "2.3rem", md: "3.5rem" },
                      fontWeight: 700,
                      letterSpacing: "-2px",
                      lineHeight: 1.1,
                    }}
                  >
                    {project.title}
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: { xs: "1.1rem", md: "1.5rem" },
                      fontWeight: 500,
                      mt: 2,
                      color: project.dark ? "#D1D1D6" : "#424245",
                    }}
                  >
                    {project.subtitle}
                  </Typography>

                  <Typography
                    sx={{
                      color: project.dark ? "#A1A1A6" : "#6E6E73",
                      fontSize: "0.95rem",
                      lineHeight: 1.9,
                      mt: 3,
                      maxWidth: "620px",
                    }}
                  >
                    {project.description}
                  </Typography>

                  {project.role && (
                    <Typography
                      sx={{
                        mt: 2,
                        fontSize: "0.85rem",
                        fontWeight: 600,
                        color: "#FFFFFF",
                      }}
                    >
                      {project.role}
                    </Typography>
                  )}
                </Grid>

                <Grid size={{ xs: 12, md: 5 }}>
                  <Box
                    sx={{
                      backgroundColor: project.dark
                        ? "#2C2C2E"
                        : "#FFFFFF",
                      borderRadius: "18px",
                      p: { xs: 2.5, md: 3 },
                      height: "100%",
                      boxSizing: "border-box",
                    }}
                  >
                    <Typography
                      sx={{
                        color: project.dark ? "#A1A1A6" : "#86868B",
                        fontSize: "12px",
                        fontWeight: 600,
                        letterSpacing: "1.5px",
                        mb: 3,
                      }}
                    >
                      KEY HIGHLIGHTS
                    </Typography>

                    {project.highlights.map((item, index) => (
                      <Box
                        key={item}
                        sx={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: 1.5,
                          mb: 2,
                        }}
                      >
                        <Typography
                          sx={{
                            color: project.dark ? "#FFFFFF" : "#0071E3",
                            fontSize: "13px",
                            fontWeight: 600,
                          }}
                        >
                          0{index + 1}
                        </Typography>

                        <Typography
                          sx={{
                            color: project.dark ? "#E5E5EA" : "#424245",
                            fontSize: "0.88rem",
                            lineHeight: 1.6,
                          }}
                        >
                          {item}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Grid>
              </Grid>

              <Box
                sx={{
                  mt: 5,
                  pt: 3,
                  borderTop: project.dark
                    ? "1px solid #424245"
                    : "1px solid #E5E5E7",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 2,
                }}
              >
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                  {project.technologies.map((technology) => (
                    <Chip
                      key={technology}
                      label={technology}
                      size="small"
                      sx={{
                        backgroundColor: project.dark
                          ? "#424245"
                          : "#E8E8ED",
                        color: project.dark ? "#FFFFFF" : "#424245",
                        fontSize: "11px",
                      }}
                    />
                  ))}
                </Box>

                <Box sx={{ display: "flex", gap: 1 }}>
                  {project.github && (
                    <Button
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      startIcon={<GitHubIcon />}
                      sx={{
                        color: project.dark ? "#FFFFFF" : "#1D1D1F",
                        textTransform: "none",
                      }}
                    >
                      GitHub
                    </Button>
                  )}

                  {project.liveDemo && (
                    <Button
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      endIcon={<ArrowOutwardIcon />}
                      sx={{
                        color: project.dark ? "#FFFFFF" : "#0071E3",
                        textTransform: "none",
                      }}
                    >
                      Live Demo
                    </Button>
                  )}
                </Box>
              </Box>
            </Paper>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

export default Projects;
