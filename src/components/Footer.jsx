
import React from "react";
import { Box, Typography, Stack, Link, Divider } from "@mui/material";

function Footer() {
  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "#FFFFFF",
        px: 3,
        py: 4,
      }}
    >
      <Box sx={{ maxWidth: "1100px", mx: "auto" }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems="center"
          spacing={2}
          sx={{ mb: 3 }}
        >
          <Typography
            sx={{
              color: "#1D1D1F",
              fontSize: "1.1rem",
              fontWeight: 650,
              letterSpacing: "-0.04em",
            }}
          >
            Sidharth R.
          </Typography>

          <Stack
            direction="row"
            flexWrap="wrap"
            sx={{
              gap: { xs: 2, sm: 3.5 },
              alignItems: "center",
            }}
          >
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                underline="none"
                sx={{
                  color: "#6E6E73",
                  fontSize: "0.82rem",
                  "&:hover": { color: "#0071E3" },
                }}
              >
                {item.label}
              </Link>
            ))}
          </Stack>
        </Stack>

        <Divider sx={{ borderColor: "#E5E5EA", mb: 2.5 }} />

        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems="center"
          spacing={1.5}
        >
          <Typography sx={{ color: "#86868B", fontSize: "0.78rem", textAlign: "center", width: "100%"}}>
            © {new Date().getFullYear()} Sidharth R.
          </Typography>
        </Stack>

        <Typography
          sx={{
            color: "#86868B",
            fontSize: "0.75rem",
            textAlign: "center",
            mt: 3,
            letterSpacing: "0.02em",
          }}
        >
          <Box component="span" sx={{ color: "#34A853", fontWeight: 700 }}>
            ●
          </Box>
          {" "}Status: 200 OK
          {"  ·  "}
          Powered by good Playlists ♫
        </Typography>
      </Box>
    </Box>
  );
}

export default Footer;
