
import React from "react";
import { Box, Typography, Stack, Chip } from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";

function Experience() {
  const experiences = [
    {
      number: "01",
      role: "Chief Community Officer",
      organization: "Legacy IEDC UCEK",
      period: "2025 – 2026",
      type: "Leadership",
      description:
        "Managed community communication and helped coordinate content and updates for student activities and events.",
      highlights: ["Community Management", "Communication", "Coordination"],
    },
    {
      number: "02",
      role: "Director – Creative Team",
      organization: "Hult Prize UCEK",
      period: "2025 – 2026",
      type: "Leadership",
      description:
        "Worked with the creative team on branding, visual content, event promotions, and digital media for campus activities.",
      highlights: ["Creative Direction", "Branding", "Event Promotion"],
    },  
  ];

  return (
    <Box
      id="experience"
      sx={{
        backgroundColor: "#F5F5F7",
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
          Beyond the classroom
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
          Leadership in action.
        </Typography>

        <Typography
          sx={{
            color: "#6E6E73",
            fontSize: { xs: "1rem", md: "1.1rem" },
            maxWidth: "620px",
            lineHeight: 1.8,
            mb: 7,
          }}
        >
          Experiences that helped me grow through collaboration,
          communication, creativity, and taking responsibility.
        </Typography>

        <Stack spacing={0}>
          {experiences.map((experience, index) => (
            <Box
              key={experience.role}
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  md: "100px 1fr",
                },
                gap: { xs: 2, md: 4 },
                py: { xs: 4, md: 5 },
                borderTop: "1px solid #D2D2D7",
                "&:last-child": {
                  borderBottom: "1px solid #D2D2D7",
                },
              }}
            >
              <Typography
                sx={{
                  color: "#A1A1A6",
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  letterSpacing: "0.04em",
                }}
              >
                {experience.number}
              </Typography>

              <Box>
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  justifyContent="space-between"
                  alignItems={{ xs: "flex-start", sm: "center" }}
                  gap={1}
                  mb={1}
                >
                  <Typography
                    sx={{
                      color: "#1D1D1F",
                      fontSize: { xs: "1.35rem", md: "1.7rem" },
                      fontWeight: 600,
                      letterSpacing: "-0.035em",
                    }}
                  >
                    {experience.role}
                  </Typography>

                  <Chip
                    label={experience.type}
                    size="small"
                    sx={{
                      backgroundColor: "#FFFFFF",
                      color: "#6E6E73",
                      fontWeight: 500,
                      borderRadius: "20px",
                    }}
                  />
                </Stack>

                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={{ xs: 0.5, sm: 2 }}
                  sx={{ mb: 2 }}
                >
                  <Typography
                    sx={{ color: "#0071E3", fontWeight: 500 }}
                  >
                    {experience.organization}
                  </Typography>

                  <Typography sx={{ color: "#86868B" }}>
                    {experience.period}
                  </Typography>
                </Stack>

                <Typography
                  sx={{
                    color: "#6E6E73",
                    fontSize: "1rem",
                    lineHeight: 1.8,
                    maxWidth: "700px",
                    mb: 2.5,
                  }}
                >
                  {experience.description}
                </Typography>

                <Stack direction="row" flexWrap="wrap" gap={1}>
                  {experience.highlights.map((highlight) => (
                    <Chip
                      key={highlight}
                      label={highlight}
                      variant="outlined"
                      size="small"
                      sx={{
                        borderColor: "#D2D2D7",
                        color: "#424245",
                        borderRadius: "20px",
                        backgroundColor: "transparent",
                      }}
                    />
                  ))}
                </Stack>
              </Box>
            </Box>
          ))}
        </Stack>
      </Box>
    </Box>
  );
}

export default Experience;
