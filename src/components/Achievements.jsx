import React from "react";
import { Box, Typography, Grid, Paper, Stack } from "@mui/material";

function Achievements() {
  const achievements = [
    {
      number: "01",
      category: "Internship · Leadership",
      title: "ICT Academy of Kerala",
      role: "Team Lead · DMS Report Automation",
      description:
        "Led a four-member team during the internship project, coordinating tasks, distributing responsibilities, tracking progress, and contributing to the development of a DMS Report Automation system.",
    },
    {
      number: "02",
      category: "Creative Leadership",
      title: "Hult Prize UCEK",
      role: "Director · Creative Team",
      description:
        "Served as Director of the Creative Team for the Hult Prize UCEK Execom, contributing to branding, visual communication, and event promotions.",
    },
    {
      number: "03",
      category: "Community Leadership",
      title: "Legacy IEDC UCEK",
      role: "Chief Social Officer",
      description:
        "Contributed to community initiatives, communication, student engagement, and the coordination of activities within the IEDC community.",
    },
    {
      number: "04",
      category: "Creative & Cultural Leadership",
      title: "Legacy IEDC UCEK",
      role: "Executive Curator",
      description:
        "Contributed to curating initiatives and activities, supporting creative planning, coordination, and student engagement within the community.",
    },
    {
      number: "05",
      category: "Technical Development",
      title: "Academic & Personal Projects",
      role: "Project Development",
      description:
        "Developed practical software projects involving web development and modern technologies, turning ideas into functional applications.",
    },
  ];

  return (
    <Box
      id="achievements"
      sx={{
        backgroundColor: "#FFFFFF",
        py: { xs: 9, md: 13 },
        px: 3,
      }}
    >
      <Box sx={{ maxWidth: "1100px", mx: "auto" }}>
        <Typography
          sx={{
            color: "#6E6E73",
            fontSize: "0.85rem",
            fontWeight: 600,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            mb: 2,
          }}
        >
          Milestones & contributions
        </Typography>

        <Typography
          sx={{
            fontSize: { xs: "2.5rem", md: "3.8rem" },
            fontWeight: 650,
            letterSpacing: "-0.055em",
            lineHeight: 1.1,
            color: "#1D1D1F",
            mb: 2,
          }}
        >
          More than just code.
        </Typography>

        <Typography
          sx={{
            color: "#6E6E73",
            fontSize: { xs: "1rem", md: "1.1rem" },
            lineHeight: 1.8,
            maxWidth: "620px",
            mb: 7,
          }}
        >
          Leadership, collaboration, and technical experiences
          that have shaped my journey.
        </Typography>

        <Grid container spacing={2.5}>
          {achievements.map((achievement) => (
            <Grid
              key={achievement.number}
              size={{ xs: 12, sm: 6 }}
            >
              <Paper
                elevation={0}
                sx={{
                  height: "100%",
                  minHeight: { xs: "260px", md: "300px" },
                  p: { xs: 3, md: 3.5 },
                  borderRadius: "20px",
                  border: "1px solid #E5E5EA",
                  backgroundColor: "#F5F5F7",
                  display: "flex",
                  flexDirection: "column",
                  transition:
                    "transform 0.3s ease, background-color 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    backgroundColor: "#F0F0F2",
                  },
                }}
              >
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  mb={4}
                  gap={1}
                >
                  <Typography
                    sx={{
                      color: "#A1A1A6",
                      fontSize: "1rem",
                      fontWeight: 600,
                    }}
                  >
                    {achievement.number}
                  </Typography>

                  <Typography
                    sx={{
                      color: "#0071E3",
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      textAlign: "right",
                    }}
                  >
                    {achievement.category}
                  </Typography>
                </Stack>

                <Typography
                  sx={{
                    color: "#1D1D1F",
                    fontSize: { xs: "1.35rem", md: "1.5rem" },
                    fontWeight: 600,
                    letterSpacing: "-0.035em",
                    mb: 1,
                  }}
                >
                  {achievement.title}
                </Typography>

                <Typography
                  sx={{
                    color: "#424245",
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    mb: 2,
                  }}
                >
                  {achievement.role}
                </Typography>

                <Typography
                  sx={{
                    color: "#6E6E73",
                    fontSize: "0.95rem",
                    lineHeight: 1.8,
                    flexGrow: 1,
                  }}
                >
                  {achievement.description}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}

export default Achievements;
