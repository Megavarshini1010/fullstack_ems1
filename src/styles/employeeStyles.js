// ─────────────────────────────────────────────
//  styles/employeeStyles.js
// ─────────────────────────────────────────────

// ── Page ─────────────────────────────────────
export const empPageWrapperSx = {
  minHeight: "100vh",
  bgcolor: "#FFF7ED",
  mx: -3, mt: -3, px: 3, pt: 3, pb: 4,
};

export const empAddBtnSx = {
  borderRadius: 2,
  fontWeight: 700,
  px: 2.5,
  background: "#ff9100 !important",
  color: "#fff",
  boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
  "&:hover": { background: "#fa8500 !important" },
};

// ── Search / Filter bar ───────────────────────
export const empSearchSx = {
  flex: 1,
  maxWidth: 380,
  "& .MuiOutlinedInput-root": { borderRadius: 2, bgcolor: "#fff" },
};

export const empStatusSelectSx = {
  borderRadius: 2,
  bgcolor: "#fff",
  border: "1px solid",
  fontWeight: 600,
  fontSize: "0.85rem",
  "& .MuiOutlinedInput-notchedOutline": { border: "none" },
};

export const empFilterBtnSx = (active) => ({
  border: "1px solid",
  borderColor: active ? "#ea580c" : "#fed7aa",
  borderRadius: 2,
  color: active ? "#ea580c" : "#9a3412",
  bgcolor: active ? "#FFF7ED" : "transparent",
  "&:hover": { bgcolor: "#fff7ed", borderColor: "#f97316" },
});

// ── Table ─────────────────────────────────────
export const empTablePaperSx = {
  border: "1px solid #fed7aa",
  borderRadius: 3,
  overflow: "hidden",
  boxShadow: "0 4px 20px rgba(234,88,12,0.08)",
};

export const empTableHeadCellSx = {
  bgcolor: "#f97316 !important",
  color: "#fff !important",
  fontWeight: 700,
  fontSize: "0.75rem",
  letterSpacing: "0.05em",
  textTransform: "uppercase",
  borderBottom: "none",
  py: "10px",
  whiteSpace: "nowrap",
};

export const empRowSx = (isInactive, idx) => ({
  bgcolor: isInactive ? "#fafafa" : idx % 2 === 0 ? "#fff" : "#fff7ed",
  opacity: isInactive ? 0.72 : 1,
  height: 44,
  "&:hover": {
    bgcolor: isInactive ? "#f5f5f5" : "#ffedd5",
    transition: "background 0.12s",
  },
});

export const empIdChipSx = (isInactive) => ({
  bgcolor: isInactive ? "#f3f4f6" : "#fff7ed",
  color:   isInactive ? "#6b7280" : "#c2410c",
  fontWeight: 700,
  fontSize: "0.72rem",
  height: 22,
  border: "1px solid",
  borderColor: isInactive ? "#e5e7eb" : "#fed7aa",
});

export const empNameCellSx = (isInactive) => ({
  fontWeight: 700,
  color: isInactive ? "#9ca3af" : "#431407",
  textDecoration: isInactive ? "line-through" : "none",
  whiteSpace: "nowrap",
});

export const empDeptChipSx = (isInactive) => ({
  borderColor: isInactive ? "#e5e7eb" : "#fed7aa",
  color:       isInactive ? "#9ca3af" : "#9A3412",
  fontWeight: 600,
  fontSize: "0.75rem",
  bgcolor: isInactive ? "#f9fafb" : "#fff7ed",
});

export const empRoleChipSx = (isInactive) => ({
  bgcolor: isInactive ? "#f9fafb" : "#fff7ed",
  color:   isInactive ? "#9ca3af" : "#c2410c",
  fontWeight: 600,
  fontSize: "0.75rem",
  border: "1px solid",
  borderColor: isInactive ? "#e5e7eb" : "#fdba74",
});

export const empActiveChipSx  = { bgcolor: "#f0fdf4", color: "#15803D", fontWeight: 700, fontSize: "0.75rem" };
export const empInactiveChipSx = { bgcolor: "#FEF2F2", color: "#DC2626", fontWeight: 700, fontSize: "0.75rem" };

// ── Action buttons ────────────────────────────
export const empEditBtnSx = (isInactive) => ({
  color: isInactive ? "#d1d5db" : "#ea580c",
  "&:hover": { bgcolor: isInactive ? "transparent" : "#FFF7ED" },
});

export const empDeactivateBtnSx = {
  color: "#DC2626",
  "&:hover": { bgcolor: "#FEF2F2" },
};

export const empViewBtnSx = {
  color: "#0369A1",
  "&:hover": { bgcolor: "#F0F9FF" },
};

export const empDocBtnSx = (isInactive) => ({
  width: 30, height: 30,
  borderRadius: "8px",
  bgcolor: isInactive ? "#f9fafb" : "#faf5ff",
  color:   isInactive ? "#d1d5db" : "#7e22ce",
  border: "1px solid",
  borderColor: isInactive ? "#e5e7eb" : "#e9d5ff",
  transition: "all 0.2s ease",
  "&:hover": {
    bgcolor: isInactive ? "#f9fafb" : "#f3e8ff",
    transform: isInactive ? "none" : "translateY(-2px)",
    boxShadow: isInactive ? "none" : "0 4px 10px rgba(124,58,237,0.2)",
  },
});

// ── Add/Edit Form (full page overlay) ─────────
export const empFormOverlaySx = {
  position: "fixed", inset: 0, zIndex: 1300,
  background: "linear-gradient(135deg, #fff7ed 0%, #ffedd5 60%, #fef3c7 100%)",
  display: "flex", flexDirection: "column",
  overflowY: "auto",
};

export const empFormTopNavSx = {
  display: "flex", alignItems: "center", justifyContent: "space-between",
  px: { xs: 2, md: 4 }, py: 2,
  borderBottom: "1px solid #fed7aa",
  background: "rgba(255,255,255,0.85)",
  backdropFilter: "blur(10px)",
  position: "sticky", top: 0, zIndex: 10,
};

export const empFormCardSx = {
  bgcolor: "#fff",
  borderRadius: 3,
  border: "1px solid #fed7aa",
  boxShadow: "0 8px 32px rgba(234,88,12,0.08)",
  overflow: "hidden",
  p: 3,
  display: "flex",
  flexDirection: "column",
  gap: 3,
};

export const empSectionTitleSx = {
  fontSize: "0.78rem",
  fontWeight: 800,
  color: "#ea580c",
  textTransform: "uppercase",
  letterSpacing: "0.08em",
  mb: 2,
  display: "flex",
  alignItems: "center",
  gap: 0.75,
};

export const empDividerSx = { borderColor: "#fed7aa", my: 1 };

// ── Doc upload dialog ─────────────────────────
export const empDocDialogContentSx = {
  display: "flex", flexDirection: "column", gap: 2.5,
  pt: "16px !important",
};

export const empDocDropZoneSx = (hasFile) => ({
  border: "2px dashed",
  borderColor: hasFile ? "#C2410C" : "#D6D3D1",
  borderRadius: 2,
  p: 3,
  textAlign: "center",
  cursor: "pointer",
  bgcolor: hasFile ? "#FFF7ED" : "#FAFAF9",
  transition: "all 0.18s",
  "&:hover": { borderColor: "#C2410C", bgcolor: "#FFF7ED" },
});

// ── Filter menu ───────────────────────────────
export const empFilterMenuPaperSx = {
  p: 1.5, minWidth: 270,
  borderRadius: 3,
  boxShadow: "0 8px 28px rgba(234,88,12,0.15)",
  border: "1px solid #fed7aa",
};