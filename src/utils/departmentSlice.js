import { showToast } from "./toastUtils";

export const LETTERS_ONLY = /^[a-zA-Z\s]+$/;

export const validateDeptName = (value) => {
  if (!value.trim()) {
    showToast("error", "Department name is required");
    return false;
  }
  if (!LETTERS_ONLY.test(value.trim())) {
    showToast("error", "Letters only — no numbers or symbols allowed");
    return false;
  }
  return true;
};

export const formatDateTime = (iso) => {
  if (!iso) return "—";
  const d = new Date(iso);
  return d.toLocaleString("en-IN", {
    day: "2-digit", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit", hour12: true,
  });
};

export const formatDeptId = (id) =>
  id ? `D_${id.slice(-4).toUpperCase()}` : "—";












// ─────────────────────────────────────────────
//  utils/toastUtils.jsx
//  Reusable toast helper — used by Departments, Roles, etc.
// ─────────────────────────────────────────────
import React from "react";
import { Box, Typography } from "@mui/material";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import ErrorOutlineRoundedIcon       from "@mui/icons-material/ErrorOutlineRounded";
import InfoOutlinedIcon              from "@mui/icons-material/InfoOutlined";
import WarningAmberOutlinedIcon      from "@mui/icons-material/WarningAmberOutlined";
import { toast } from "react-toastify";

const TOAST_STYLES = {
  success: {
    border: "1px solid #bbf7d0",
    borderLeft: "4px solid #16a34a",
    background: "#f0fdf4",
    color: "#166534",
    icon: <CheckCircleOutlineRoundedIcon sx={{ color: "#16a34a", fontSize: 20 }} />,
  },
  error: {
    border: "1px solid #fecaca",
    borderLeft: "4px solid #dc2626",
    background: "#fef2f2",
    color: "#991b1b",
    icon: <ErrorOutlineRoundedIcon sx={{ color: "#dc2626", fontSize: 20 }} />,
  },
  warning: {
    border: "1px solid #fde68a",
    borderLeft: "4px solid #d97706",
    background: "#fffbeb",
    color: "#92400e",
    icon: <WarningAmberOutlinedIcon sx={{ color: "#d97706", fontSize: 20 }} />,
  },
  info: {
    border: "1px solid #bae6fd",
    borderLeft: "4px solid #0284c7",
    background: "#f0f9ff",
    color: "#075985",
    icon: <InfoOutlinedIcon sx={{ color: "#0284c7", fontSize: 20 }} />,
  },
};

export const showToast = (type, message) => {
  const s = TOAST_STYLES[type];
  toast(
    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
      {s.icon}
      <Typography sx={{ fontSize: "0.85rem", fontWeight: 600, color: s.color }}>
        {message}
      </Typography>
    </Box>,
    {
      style: {
        background: s.background,
        border: s.border,
        borderLeft: s.borderLeft,
        borderRadius: "10px",
        padding: "10px 14px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        minWidth: 260,
      },
      progressStyle: { background: s.color },
      icon: false,
    }
  );
};