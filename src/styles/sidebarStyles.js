// ─────────────────────────────────────────────
//  styles/sidebarStyles.js
//  sx objects + Typography props + nav items data
// ─────────────────────────────────────────────
import React from "react";
import DashboardIcon      from "@mui/icons-material/Dashboard";
import PeopleIcon         from "@mui/icons-material/People";
import ApartmentIcon      from "@mui/icons-material/Apartment";
import BadgeIcon          from "@mui/icons-material/Badge";
import AccountTreeIcon    from "@mui/icons-material/AccountTree";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";

// ── Nav item data ─────────────────────────────
// All navigation definitions live here — not in any config or component file

export const ORG_PATHS = ["/employees", "/departments", "/roles"];

export const TOP_NAV_ITEMS = [
  { path: "/dashboard",  icon: <DashboardIcon fontSize="small" />,   label: "Dashboard"  },
];

export const ORG_NAV_ITEMS = [
  { path: "/employees",   icon: <PeopleIcon fontSize="small" />,    label: "Employees"   },
  { path: "/departments", icon: <ApartmentIcon fontSize="small" />, label: "Departments" },
  { path: "/roles",       icon: <BadgeIcon fontSize="small" />,     label: "Roles"       },
];

export const BOTTOM_NAV_ITEMS = [
  { path: "/hierarchy",  icon: <AccountTreeIcon fontSize="small" />, label: "Hierarchy"  },
];

export const ORG_GROUP = {
  icon:  <BusinessCenterIcon fontSize="small" />,
  label: "Organization",
};

// ── Tooltip slot props ────────────────────────

export const tooltipSlotProps = {
  popper: {
    modifiers: [{ name: "offset", options: { offset: [0, -4] } }],
  },
  tooltip: {
    sx: {
      bgcolor: "white",
      color: "#d36013",
      fontSize: "0.75rem",
      border: "1px solid #d36013",
      fontWeight: 500,
      borderRadius: "8px",
      px: 1.2,
      py: 0.6,
      boxShadow: "0 4px 12px rgba(209, 98, 33, 0.18)",
    },
  },
};

// ── Root sidebar ──────────────────────────────

export const sidebarRootSx = (sidebarOpen) => ({
  position: "fixed",
  top: 0,
  left: 0,
  height: "100vh",
  width: sidebarOpen ? 240 : 72,
  bgcolor: "#fff",
  borderRight: "1px solid #f1f5f9",
  boxShadow: "2px 0 12px rgba(0,0,0,0.06)",
  display: "flex",
  flexDirection: "column",
  transition: "width 0.25s ease",
  zIndex: 1200,
  overflow: "hidden",
});

// ── Header ────────────────────────────────────

export const sidebarHeaderSx = (sidebarOpen) => ({
  height: 64,
  display: "flex",
  alignItems: "center",
  justifyContent: sidebarOpen ? "flex-start" : "center",
  px: sidebarOpen ? 2 : 0,
  borderBottom: "1px solid #f1f5f9",
  flexShrink: 0,
});

export const logoBoxSx = {
  width: 36,
  height: 36,
  bgcolor: "#f97316",
  borderRadius: "10px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
};

export const logoTextTypo = {
  ml: 1.5,
  fontWeight: 800,
  fontSize: "1.1rem",
  color: "#f97316",
  letterSpacing: "-0.3px",
  whiteSpace: "nowrap",
};

// ── Menu scroll area ──────────────────────────

export const menuScrollBoxSx = {
  flex: 1,
  p: "12px 10px",
  overflowY: "auto",
  overflowX: "hidden",
};

// ── Nav item ──────────────────────────────────

export const navItemSx = (active) => ({
  display: "flex",
  alignItems: "center",
  gap: 1.5,
  px: 1.2,
  py: 1,
  borderRadius: "10px",
  cursor: "pointer",
  mb: 0.4,
  bgcolor: active ? "#f97316" : "transparent",
  color: active ? "#fff" : "#291310",
  transition: "all 0.18s ease",
  whiteSpace: "nowrap",
  "& svg": { color: "inherit" },
  "&:hover": {
    bgcolor: active ? "#ea580c" : "#fff7ed",
    color: active ? "#fff" : "#f97316",
    transform: "translateX(3px)",
  },
});

export const navItemLabelTypo = (active) => ({
  fontSize: "0.875rem",
  fontWeight: active ? 600 : 500,
  color: "inherit",
});

// ── Org group header ──────────────────────────

export const orgGroupSx = (isOrgActive, orgOpen) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  px: 1.2,
  py: 1,
  borderRadius: "10px",
  mb: 0.4,
  bgcolor: isOrgActive && !orgOpen ? "#f97316" : orgOpen ? "#fff7ed" : "transparent",
  color: isOrgActive && !orgOpen ? "#fff" : orgOpen ? "#f97316" : "#64748b",
  transition: "all 0.18s ease",
  "& svg": { color: "inherit" },
  "&:hover": {
    bgcolor: isOrgActive && !orgOpen ? "#ea580c" : "#fff7ed",
    color: isOrgActive && !orgOpen ? "#fff" : "#f97316",
  },
});

export const orgLabelTypo = {
  fontSize: "0.875rem",
  fontWeight: 600,
  color: "inherit",
  whiteSpace: "nowrap",
};

export const orgChildrenBoxSx = {
  ml: 1.5,
  pl: 1.5,
  borderLeft: "2px solid #fed7aa",
  mb: 0.5,
};

// ── Footer ────────────────────────────────────

export const sidebarFooterSx = {
  height: 56,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderTop: "1px solid #f1f5f9",
  flexShrink: 0,
};

export const toggleBtnSx = {
  bgcolor: "#fff7ed",
  width: 34,
  height: 34,
  "&:hover": { bgcolor: "#fed7aa" },
};
