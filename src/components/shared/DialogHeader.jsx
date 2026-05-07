// ─────────────────────────────────────────────
//  components/shared/DialogHeader.jsx
//  Orange gradient dialog title — reusable for all pages
// ─────────────────────────────────────────────
import React from "react";
import { DialogTitle } from "@mui/material";
import PropTypes from "prop-types";

export default function DialogHeader({ title }) {
  return (
    <DialogTitle
      sx={{
        background: "linear-gradient(90deg,#ea580c,#f97316)",
        color: "#fff",
        fontWeight: 700,
        fontSize: "1rem",
        py: 1.8,
        px: 3,
      }}
    >
      {title}
    </DialogTitle>
  );
}

DialogHeader.propTypes = {
  title: PropTypes.string.isRequired,
};