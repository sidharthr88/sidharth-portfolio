import React, { useState } from "react";
import {
  Box,
  Typography,
  Stack,
} from "@mui/material";

function DeveloperTerminal() {
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState([
    {
      type: "system",
      text: "Welcome to Sidharth's developer terminal.",
    },
    {
      type: "system",
      text: 'Type "help" to explore available commands.',
    },
  ]);

  const commands = {
    help: [
      "Available commands:",
      "about     - Learn about me",
      "skills    - Explore my technical skills",
      "projects  - View my projects",
      "contact   - Get in touch",
      "clear     - Clear the terminal",
    ],
    about: [
      "I'm Sidharth R., a Computer Science graduate.",
      "I enjoy building web applications and solving practical problems.",
      "Currently exploring opportunities in software development.",
    ],
    skills: [
      "Frontend: HTML, CSS, JavaScript, React",
      "Backend: Node.js, Express.js",
      "Database: MongoDB, MySQL",
      "Tools: Git, GitHub, VS Code",
    ],
    projects: [
      "01. BRIKRO",
      "    Construction Material Reuse & Exchange Platform",
      "    Built using MongoDB, Express, React and Node.js.",
      "",
      "02. DMS Report Automation",
      "    Automated report collection and processing system.",
      "    Built using Playwright, PostgreSQL and React.",
    ],
    contact: [
      "Email: sidharthrajesh8@gmail.com",
      "GitHub: github.com/sidharthr88",
    ],
  };

  const handleCommand = (event) => {
    if (event.key !== "Enter") return;

    const value = command.trim().toLowerCase();
    if (!value) return;

    if (value === "clear") {
      setHistory([]);
      setCommand("");
      return;
    }

    const output = commands[value] || [
      `Command not found: ${value}`,
      'Type "help" to see available commands.',
    ];

    setHistory((previous) => [
      ...previous,
      { type: "command", text: `visitor@portfolio:~$ ${value}` },
      ...output.map((line) => ({
        type: "output",
        text: line,
      })),
    ]);

    setCommand("");
  };

  return (
    <Box
      sx={{
        backgroundColor: "#1D1D1F",
        color: "#F5F5F7",
        borderRadius: "18px",
        overflow: "hidden",
        maxWidth: "850px",
        mx: "auto",
        mt: 2,
        boxShadow: "10 20px 60px rgba(0,0,0,0.12)",
      }}
    >
      {/* Terminal header */}
      <Box
        sx={{
          px: 2.5,
          py: 1.8,
          backgroundColor: "#2C2C2E",
          borderBottom: "1px solid #3A3A3C",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        {/* Window buttons */}
        <Stack
          direction="row"
          spacing={1}
          sx={{
            position: "absolute",
            left: 20,
          }}
        >
          {["#FF5F57", "#FEBC2E", "#28C840"].map((color) => (
            <Box
              key={color}
              sx={{
                width: 11,
                height: 11,
                borderRadius: "50%",
                backgroundColor: color,
              }}
            />
          ))}
        </Stack>

        {/* Centered terminal title */}
        <Typography
          sx={{
            fontSize: 12,
            color: "#A1A1A6",
            fontFamily: "monospace",
            textAlign: "center",
          }}
        >
          sidharth@portfolio ~
        </Typography>
      </Box>

      {/* Terminal content */}
      <Box
        sx={{
          p: { xs: 2, sm: 3 },
          minHeight: 310,
          maxHeight: 420,
          overflowY: "auto",
          fontFamily: "monospace",
        }}
      >
        <Stack spacing={1}>
          {history.map((item, index) => (
            <Typography
              key={index}
              sx={{
                fontFamily: "monospace",
                fontSize: { xs: 11, sm: 13 },
                lineHeight: 1.8,
                color:
                  item.type === "system"
                    ? "#8E8E93"
                    : item.type === "command"
                    ? "#89E900"
                    : "#F5F5F7",
                whiteSpace: "pre-wrap",
                overflowWrap: "anywhere",
              }}
            >
              {item.text}
            </Typography>
          ))}
        </Stack>

        {/* Command input */}
        <Stack
          direction="row"
          alignItems="center"
          spacing={1}
          sx={{ mt: 2 }}
        >
          <Typography
            sx={{
              color: "#89E900",
              fontFamily: "monospace",
              fontSize: { xs: 11, sm: 13 },
              whiteSpace: "nowrap",
            }}
          >
            visitor@portfolio:~$
          </Typography>

          <input
            type="text"
            value={command}
            onChange={(event) => setCommand(event.target.value)}
            onKeyDown={handleCommand}
            placeholder="Type a command..."
            autoComplete="off"
            spellCheck="false"
            style={{
              flex: 1,
              width: "100%",
              background: "transparent",
              border: "none",
              outline: "none",
              color: "#FFFFFF",
              caretColor: "#89E900",
              fontFamily: "monospace",
              fontSize: "13px",
              padding: "8px 0",
            }}
          />
        </Stack>
      </Box>
    </Box>
  );
}

export default DeveloperTerminal;
