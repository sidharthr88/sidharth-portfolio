import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  IconButton,
  Menu,
  MenuItem,
  useMediaQuery,
  useTheme,
  Tooltip,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";

function Navbar({ mode, toggleTheme }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [anchorEl, setAnchorEl] = useState(null);

  const isDark = mode === "dark";

  const closeMenu = () => setAnchorEl(null);

  const links = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Education", href: "#education" },
  ];

  const themeButton = (
    <Tooltip title={isDark ? "Switch to light mode" : "Switch to dark mode"}>
      <IconButton
        onClick={toggleTheme}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        sx={{
          ml: 1,
          color: "text.primary",
          border: "1px solid",
          borderColor: "divider",
          width: 34,
          height: 34,
          transition: "all 0.25s ease",
          "&:hover": {
            backgroundColor: "action.hover",
            transform: "rotate(15deg)",
          },
        }}
      >
        {isDark ? (
          <LightModeOutlinedIcon sx={{ fontSize: 19 }} />
        ) : (
          <DarkModeOutlinedIcon sx={{ fontSize: 19 }} />
        )}
      </IconButton>
    </Tooltip>
  );

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: isDark
          ? "rgba(21,21,24,0.88)"
          : "rgba(255,255,255,0.88)",
        backdropFilter: "saturate(180%) blur(20px)",
        color: "text.primary",
        borderBottom: "1px solid",
        borderColor: "divider",
        transition: "background-color 0.35s ease, border-color 0.35s ease",
      }}
    >
      <Toolbar
        sx={{
          maxWidth: "1200px",
          width: "100%",
          mx: "auto",
          minHeight: "58px !important",
          px: { xs: 2, md: 3 },
        }}
      >
        <Typography
          component="a"
          href="#home"
          sx={{
            fontSize: "19px",
            fontWeight: 700,
            letterSpacing: "-0.8px",
            color: "text.primary",
            textDecoration: "none",
            flexGrow: 1,
          }}
        >
          Sidharth R
        </Typography>

        {isMobile ? (
          <>
            {themeButton}

            <IconButton
              onClick={(e) => setAnchorEl(e.currentTarget)}
              aria-label="Open navigation menu"
              sx={{ color: "text.primary", ml: 0.5 }}
            >
              <MenuIcon />
            </IconButton>

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={closeMenu}
              PaperProps={{
                sx: {
                  mt: 1,
                  borderRadius: 2,
                  minWidth: 180,
                  backgroundColor: "background.paper",
                  color: "text.primary",
                },
              }}
            >
              {links.map((link) => (
                <MenuItem
                  key={link.label}
                  component="a"
                  href={link.href}
                  onClick={closeMenu}
                >
                  {link.label}
                </MenuItem>
              ))}

              <MenuItem
                component="a"
                href="#contact"
                onClick={closeMenu}
                sx={{ color: "primary.main" }}
              >
                Contact
              </MenuItem>
            </Menu>
          </>
        ) : (
          <Box sx={{ display: "flex", alignItems: "center", gap: 2.5 }}>
            {links.map((link) => (
              <Button
                key={link.label}
                href={link.href}
                sx={{
                  color: "text.secondary",
                  textTransform: "none",
                  fontSize: "12px",
                  fontWeight: 800,
                  minWidth: "auto",
                  "&:hover": {
                    color: "primary.main",
                    backgroundColor: "transparent",
                  },
                }}
              >
                {link.label}
              </Button>
            ))}

            <Button
              href="#contact"
              sx={{
                color: "primary.main",
                textTransform: "none",
                fontSize: "12px",
                fontWeight: 500,
                minWidth: "auto",
                "&:hover": {
                  backgroundColor: "transparent",
                  color: "primary.dark",
                },
              }}
            >
              Contact ↗
            </Button>

            {themeButton}
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
