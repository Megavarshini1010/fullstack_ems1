
import React from "react";
import PersonIcon             from "@mui/icons-material/Person";
import EmailIcon              from "@mui/icons-material/Email";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";

// ── Root bar ─────────────────────────────────

export const navbarRootSx = (sidebarWidth) => ({
  position: "fixed",
  top: 0,
  left: sidebarWidth,
  right: 0,
  height: 64,
  bgcolor: "#fff",
  borderBottom: "1px solid #f1f5f9",
  boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  px: 3,
  zIndex: 1100,
  transition: "left 0.25s ease",
});

// ── Profile button ────────────────────────────

export const profileButtonSx = {
  display: "flex",
  alignItems: "center",
  gap: 1,
  bgcolor: "#f97316",
  color: "#fff",
  px: 2.5,
  py: 1,
  borderRadius: "12px",
  cursor: "pointer",
  userSelect: "none",
  transition: "background 0.15s",
  "&:hover": { bgcolor: "#ea580c" },
};

export const profileLabelTypo = {
  fontWeight: 600,
  fontSize: "0.875rem",
  color: "#fff",
};

// ── Dropdown container ────────────────────────

export const dropdownContainerSx = {
  position: "absolute",
  top: "calc(100% + 10px)",
  right: 0,
  bgcolor: "#fff",
  borderRadius: "16px",
  boxShadow: "0 12px 40px rgba(0,0,0,0.13)",
  minWidth: 260,
  overflow: "hidden",
  zIndex: 1300,
};

// ── Dropdown row ──────────────────────────────

export const dropdownRowSx = {
  display: "flex",
  alignItems: "center",
  gap: 2,
  px: 2.5,
  py: 1.6,
  bgcolor: "#fff8f3",
  mb: "2px",
};

export const dropdownIconBoxSx = {
  width: 40,
  height: 40,
  borderRadius: "10px",
  bgcolor: "#fff",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  boxShadow: "0 2px 8px rgba(249,115,22,0.1)",
  flexShrink: 0,
};

export const rowLabelTypo = {
  fontSize: "0.68rem",
  color: "#94a3b8",
  fontWeight: 600,
  letterSpacing: "0.05em",
};

export const rowValueTypo = {
  fontSize: "0.875rem",
  fontWeight: 700,
  color: "#1e293b",
};

// ── Sign out row ──────────────────────────────

export const signOutRowSx = {
  display: "flex",
  alignItems: "center",
  gap: 1.5,
  px: 2.5,
  py: 1.6,
  cursor: "pointer",
  transition: "background 0.15s",
  "&:hover": { bgcolor: "#fff7ed" },
};

export const signOutTypo = {
  fontWeight: 600,
  fontSize: "0.875rem",
  color: "#f97316",
};

// ── Profile rows data ─────────────────────────
// icon + label + value builder lives here, not in the component

export const buildProfileRows = (user) => [
  {
    icon:  <PersonIcon sx={{ color: "#f97316" }} />,
    label: "NAME",
    value: user?.name ?? "—",
  },
  {
    icon:  <EmailIcon sx={{ color: "#f97316" }} />,
    label: "EMAIL",
    value: user?.email ?? "—",
  },
  {
    icon:  <AdminPanelSettingsIcon sx={{ color: "#f97316" }} />,
    label: "ROLE",
    value: user?.role ?? "—",
  },
];
