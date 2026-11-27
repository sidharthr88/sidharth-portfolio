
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
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";

function Navbar() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [anchorEl, setAnchorEl] = useState(null);

  const closeMenu = () => setAnchorEl(null);

  const links = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Education", href: "#education" },
  ];

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: "rgba(255,255,255,0.88)",
        backdropFilter: "saturate(180%) blur(20px)",
        color: "text.primary",
        borderBottom: "1px solid",
        borderColor: "divider",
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
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
