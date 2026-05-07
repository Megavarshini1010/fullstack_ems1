// ─────────────────────────────────────────────
//  layouts/dashboard/DashboardLayout.jsx
// ─────────────────────────────────────────────
import React, { useState } from "react";
import { Box, Toolbar }    from "@mui/material";
import Sidebar from "./Sidebar";
import Navbar  from "./Navbar";
import {
  dashboardRootSx,
  dashboardMainSx,
  dashboardSpacerSx,
  dashboardContentSx,
} from "../../styles/dashboardStyles";

const OPEN_W  = 240;
const CLOSE_W = 72;

const DashboardLayout = ({ children }) => {
  const [open, setOpen] = useState(true);
  const sw              = open ? OPEN_W : CLOSE_W;
  const mainSx          = dashboardMainSx(sw);

  return (
    <Box sx={dashboardRootSx}>
      <Sidebar open={open} onToggle={() => setOpen((p) => !p)} />
      <Box component="main" sx={mainSx}>
        <Navbar sidebarWidth={sw} />
        <Toolbar sx={dashboardSpacerSx} />
        <Box sx={dashboardContentSx}>{children}</Box>
      </Box>
    </Box>
  );
};

export default DashboardLayout;
