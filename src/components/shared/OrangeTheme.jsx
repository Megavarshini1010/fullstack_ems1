// ─────────────────────────────────────────────
//  components/shared/orangeTheme.js
//  Shared MUI orange theme — used by Departments, Roles, etc.
// ─────────────────────────────────────────────
import { createTheme } from "@mui/material/styles";

export const orangeTheme = createTheme({
  palette: {
    primary: { main: "#ea580c", light: "#f97316", dark: "#c2410c", contrastText: "#fff" },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        containedPrimary: {
          background: "linear-gradient(90deg,#ea580c,#f97316)",
          boxShadow: "0 4px 14px rgba(234,88,12,0.4)",
          borderRadius: 8,
          fontWeight: 700,
          "&:hover": { background: "linear-gradient(90deg,#c2410c,#ea580c)" },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 8,
            backgroundColor: "#fff",
            "& fieldset": { borderColor: "#fed7aa" },
            "&:hover fieldset": { borderColor: "#f97316" },
            "&.Mui-focused fieldset": { borderColor: "#ea580c", borderWidth: 2 },
          },
          "& label.Mui-focused": { color: "#ea580c" },
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 16,
          overflow: "hidden",
          background: "rgba(255,255,255,0.97)",
          backdropFilter: "blur(12px)",
          boxShadow: "0 8px 32px rgba(234,88,12,0.18)",
        },
      },
    },
  },
});