
import React from "react";
import {
  Box,
  Typography,
  Button,
  Stack,
  Divider,
} from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

function Contact() {
  const email = "sidharthrajesh8@gmail.com";
  const github = "https://github.com/sidharthr88";

  return (
    <Box
      id="contact"
      sx={{
        backgroundColor: "#F5F5F7",
        py: { xs: 10, md: 15 },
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
            mb: 3,
          }}
        >
          Get in touch
        </Typography>

        <Typography
          sx={{
            color: "#1D1D1F",
            fontSize: { xs: "3rem", sm: "4rem", md: "5.5rem" },
            fontWeight: 650,
            letterSpacing: "-0.065em",
            lineHeight: 1.05,
            maxWidth: "850px",
            mb: 3,
          }}
        >
          Have an idea?
          <Box component="span" sx={{ color: "#6E6E73" }}>
            {" "}Let's build it.
          </Box>
        </Typography>

        <Typography
          sx={{
            color: "#6E6E73",
            fontSize: { xs: "1rem", md: "1.2rem" },
            lineHeight: 1.8,
            maxWidth: "600px",
            mb: 5,
          }}
        >
          I'm open to opportunities, collaborations, and conversations
          about technology. Feel free to reach out.
        </Typography>

        <Button
          component="a"
          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=Hello%20Sidharth`}
          variant="contained"
          target="_blank"
          endIcon={<ArrowOutwardIcon />}
          sx={{
            backgroundColor: "#0071E3",
            color: "#FFFFFF",
            px: 3.5,
            py: 1.6,
            borderRadius: "30px",
            fontSize: "1rem",
            fontWeight: 500,
            textTransform: "none",
            boxShadow: "none",
            "&:hover": {
              backgroundColor: "#0077ED",
              boxShadow: "none",
            },
          }}
        >
          Say hello
        </Button>

        <Divider sx={{ my: { xs: 7, md: 9 }, borderColor: "#D2D2D7" }} />

        <Stack
          direction={{ xs: "column", md: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", md: "center" }}
          spacing={4}
        >
          <Box>
            <Typography
              sx={{
                color: "#1D1D1F",
                fontSize: "1.1rem",
                fontWeight: 600,
                mb: 1,
              }}
            >
              Let's connect.
            </Typography>

            <Stack direction="row" alignItems="center" spacing={1}>
              <EmailOutlinedIcon
                sx={{ color: "#6E6E73", fontSize: 19 }}
              />
              <Typography
                component="a"
                href={`mailto:${email}`}
                sx={{
                  color: "#0071E3",
                  textDecoration: "none",
                  fontSize: "0.95rem",
                  "&:hover": { textDecoration: "underline" },
                }}
              >
                {email}
              </Typography>
            </Stack>
          </Box>

          <Stack direction="row" spacing={3}>
            <Button
              component="a"
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              startIcon={<GitHubIcon />}
              sx={{
                color: "#1D1D1F",
                textTransform: "none",
                "&:hover": { color: "#0071E3", backgroundColor: "transparent" },
              }}
            >
              GitHub
            </Button>

            <Button
              component="a"
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              startIcon={<LinkedInIcon />}
              sx={{
                color: "#1D1D1F",
                textTransform: "none",
                "&:hover": { color: "#0071E3", backgroundColor: "transparent" },
              }}
            >
              LinkedIn
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
}

export default Contact;
