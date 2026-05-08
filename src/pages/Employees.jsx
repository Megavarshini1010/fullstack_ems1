// ─────────────────────────────────────────────
//  pages/Employees.jsx
//  Pure UI — all logic in useEmployees hook
//  Matches EmployeeListResponse fields exactly
// ─────────────────────────────────────────────
import React from "react";
import {
  Box, Button, Typography, Paper, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, IconButton, Skeleton,
  TextField, InputAdornment, Tooltip, Chip, Stack,
  CircularProgress, Menu, MenuItem, Badge, Divider,
  FormControl, Select,
} from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import AddRoundedIcon            from "@mui/icons-material/AddRounded";
import EditRoundedIcon           from "@mui/icons-material/EditRounded";
import VisibilityRoundedIcon     from "@mui/icons-material/VisibilityRounded";
import FileUploadRoundedIcon     from "@mui/icons-material/FileUploadRounded";
import SearchRoundedIcon         from "@mui/icons-material/SearchRounded";
import ClearRoundedIcon          from "@mui/icons-material/ClearRounded";
import FilterListRoundedIcon     from "@mui/icons-material/FilterListRounded";
import SwapVertRoundedIcon       from "@mui/icons-material/SwapVertRounded";
import ArrowUpwardRoundedIcon    from "@mui/icons-material/ArrowUpwardRounded";
import ArrowDownwardRoundedIcon  from "@mui/icons-material/ArrowDownwardRounded";
import PeopleRoundedIcon         from "@mui/icons-material/PeopleRounded";
import BlockRoundedIcon          from "@mui/icons-material/BlockRounded";

import { orangeTheme }    from "../components/shared/orangeTheme";
import { ConfirmDialog }  from "../components";
import AddEmployeePage    from "../components/employee/AddEmployeePage";
import DocUploadForm      from "../components/employee/DocUploadForm";
import { useEmployees }   from "../hooks/useEmployees";
import { formatEmpId, formatSalary } from "../utils/employeeUtils";
import {
  empPageWrapperSx, empAddBtnSx, empSearchSx,
  empStatusSelectSx, empFilterBtnSx, empTablePaperSx,
  empTableHeadCellSx, empRowSx, empIdChipSx, empNameCellSx,
  empDeptChipSx, empRoleChipSx, empActiveChipSx, empInactiveChipSx,
  empEditBtnSx, empDeactivateBtnSx, empViewBtnSx, empDocBtnSx,
  empFilterMenuPaperSx,
} from "../styles/employeeStyles";

const EMPTY_FILTER = { departmentId: "", roleId: "" };

// ── Sort button ───────────────────────────────
function SortBtn({ dir, onClick }) {
  const Icon = dir === "asc" ? ArrowUpwardRoundedIcon : dir === "desc" ? ArrowDownwardRoundedIcon : SwapVertRoundedIcon;
  return (
    <IconButton size="small" onClick={onClick} sx={{ ml: 0.5, color: dir ? "#fff" : "rgba(255,255,255,0.6)", p: "2px" }}>
      <Icon sx={{ fontSize: 15 }} />
    </IconButton>
  );
}

// ── Filter Menu ───────────────────────────────
function FilterMenu({ anchorEl, onClose, departments, roles, filters, onApply }) {
  const [local, setLocal] = React.useState({ ...filters });
  const filteredRoles = local.departmentId
    ? roles.filter((r) => String(r.departmentId) === String(local.departmentId))
    : roles;
  const apply = () => { onApply(local); onClose(); };
  const reset = () => { setLocal(EMPTY_FILTER); onApply(EMPTY_FILTER); onClose(); };

  return (
    <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={onClose}
      PaperProps={{ sx: empFilterMenuPaperSx }}>
      <Typography variant="caption" sx={{ display: "block", fontWeight: 700, color: "#9A3412", mb: 1.5, px: 0.5, textTransform: "uppercase", letterSpacing: "0.06em" }}>
        Filter Employees
      </Typography>
      <TextField select fullWidth label="Department" size="small" sx={{ mb: 1.5 }}
        value={local.departmentId}
        onChange={(e) => setLocal({ departmentId: e.target.value, roleId: "" })}>
        <MenuItem value="">All Departments</MenuItem>
        {departments.map((d) => <MenuItem key={d.id} value={d.id}>{d.departmentName}</MenuItem>)}
      </TextField>
      <TextField select fullWidth label="Role" size="small" sx={{ mb: 2 }}
        value={local.roleId} disabled={!local.departmentId}
        onChange={(e) => setLocal((p) => ({ ...p, roleId: e.target.value }))}>
        <MenuItem value="">All Roles</MenuItem>
        {filteredRoles.map((r) => <MenuItem key={r.id} value={r.id}>{r.roleName}</MenuItem>)}
      </TextField>
      <Divider sx={{ mb: 1.5, borderColor: "#fed7aa" }} />
      <Stack direction="row" spacing={1} justifyContent="flex-end">
        <Button size="small" onClick={reset} sx={{ color: "#9A3412", fontWeight: 600 }}>Reset</Button>
        <Button size="small" variant="contained" onClick={apply}
          sx={{ background: "linear-gradient(90deg,#ea580c,#f97316)", borderRadius: 2, fontWeight: 700 }}>
          Apply
        </Button>
      </Stack>
    </Menu>
  );
}

// ── Main Page ─────────────────────────────────
export default function Employees() {
  const {
    employees, hasMore, loading, initLoad, sentinelRef,
    searchInput, sortDir, filters, filterAnchor, statusFilter, activeFilterCount,
    setFilterAnchor, setFilters, setStatusFilter,
    handleSearchChange, clearSearch, cycleSortDir,
    departments, roles,
    showAddPage, editData, viewEmp, docEmp, deleteTarget, delLoading,
    openAddPage, openEditPage, closeAddPage,
    setViewEmp, setDocEmp, setDeleteTarget,
    handleDeactivate,
  } = useEmployees();

  return (
    <ThemeProvider theme={orangeTheme}>
      <Box sx={empPageWrapperSx}>

        {/* ── Header ── */}
        <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 1.5 }}>
          <Button variant="contained" onClick={openAddPage} startIcon={<AddRoundedIcon />} sx={empAddBtnSx}>
            Add Employee
          </Button>
        </Box>

        {/* ── Search + Filter Bar ── */}
        <Stack direction="row" spacing={1.5} sx={{ mb: 1.5, alignItems: "center" }}>
          <TextField
            placeholder="Search by name, role, department…"
            value={searchInput} onChange={handleSearchChange}
            size="small" sx={empSearchSx}
            slotProps={{
              input: {
                startAdornment: <InputAdornment position="start"><SearchRoundedIcon fontSize="small" sx={{ color: "#ea580c" }} /></InputAdornment>,
                endAdornment: searchInput ? (
                  <InputAdornment position="end">
                    <IconButton size="small" onClick={clearSearch}><ClearRoundedIcon fontSize="small" /></IconButton>
                  </InputAdornment>
                ) : null,
                sx: { borderRadius: 2 },
              },
            }}
          />

          <FormControl size="small" sx={{ minWidth: 148 }}>
            <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} displayEmpty
              sx={{ ...empStatusSelectSx, borderColor: statusFilter ? "#ea580c" : "#fed7aa", color: statusFilter === "ACTIVE" ? "#15803d" : statusFilter === "INACTIVE" ? "#dc2626" : "#9a3412" }}>
              <MenuItem value=""><Box sx={{ display: "flex", alignItems: "center", gap: 1, color: "#9a3412", fontWeight: 600 }}><Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: "#9a3412" }} />All Status</Box></MenuItem>
              <MenuItem value="ACTIVE"><Box sx={{ display: "flex", alignItems: "center", gap: 1, color: "#15803d", fontWeight: 600 }}><Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: "#16a34a" }} />Active</Box></MenuItem>
              <MenuItem value="INACTIVE"><Box sx={{ display: "flex", alignItems: "center", gap: 1, color: "#dc2626", fontWeight: 600 }}><Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: "#dc2626" }} />Inactive</Box></MenuItem>
            </Select>
          </FormControl>

          <Tooltip title="Filter by Department / Role" arrow>
            <IconButton onClick={(e) => setFilterAnchor(e.currentTarget)} sx={empFilterBtnSx(activeFilterCount > 0)}>
              <Badge badgeContent={activeFilterCount} color="primary" sx={{ "& .MuiBadge-badge": { fontSize: "0.65rem", height: 16, minWidth: 16 } }}>
                <FilterListRoundedIcon />
              </Badge>
            </IconButton>
          </Tooltip>
        </Stack>

        {/* ── Active Filter Chips ── */}
        {(activeFilterCount > 0 || statusFilter) && (
          <Stack direction="row" spacing={1} sx={{ mb: 1 }} flexWrap="wrap">
            {statusFilter && (
              <Chip label={`Status: ${statusFilter === "ACTIVE" ? "Active" : "Inactive"}`} size="small" onDelete={() => setStatusFilter("")}
                sx={{ bgcolor: statusFilter === "ACTIVE" ? "#f0fdf4" : "#fef2f2", color: statusFilter === "ACTIVE" ? "#15803d" : "#dc2626", border: "1px solid", borderColor: statusFilter === "ACTIVE" ? "#bbf7d0" : "#fecaca", fontWeight: 600 }} />
            )}
            {filters.departmentId && (
              <Chip label={`Dept: ${departments.find((d) => String(d.id) === String(filters.departmentId))?.departmentName}`}
                size="small" onDelete={() => setFilters(EMPTY_FILTER)}
                sx={{ bgcolor: "#FFF7ED", color: "#9A3412", borderColor: "#FED7AA", border: "1px solid", fontWeight: 600 }} />
            )}
            {filters.roleId && (
              <Chip label={`Role: ${roles.find((r) => String(r.id) === String(filters.roleId))?.roleName}`}
                size="small" onDelete={() => setFilters((p) => ({ ...p, roleId: "" }))}
                sx={{ bgcolor: "#FFF7ED", color: "#9A3412", borderColor: "#FED7AA", border: "1px solid", fontWeight: 600 }} />
            )}
            <Chip label="Clear all" size="small" onClick={() => { setFilters(EMPTY_FILTER); setStatusFilter(""); }}
              sx={{ cursor: "pointer", color: "#9a3412", "&:hover": { bgcolor: "#FFF7ED" } }} />
          </Stack>
        )}

        {/* ── Table ── */}
        <Paper elevation={0} sx={empTablePaperSx}>
          <TableContainer sx={{ maxHeight: "calc(100vh - 230px)", overflowY: "auto" }}>
            <Table stickyHeader size="small">
              <TableHead>
                <TableRow>
                  {[
                    { label: "Emp ID",     width: 110 },
                    { label: "Name",       sort: true },
                    { label: "Phone" },
                    { label: "Salary" },
                    { label: "Department" },
                    { label: "Role" },
                    { label: "Status" },
                    { label: "Actions",   width: 160, center: true },
                  ].map(({ label, width, sort, center }) => (
                    <TableCell key={label} sx={{ ...empTableHeadCellSx, width, textAlign: center ? "center" : undefined }}>
                      {sort
                        ? <Box sx={{ display: "flex", alignItems: "center" }}>{label}<SortBtn dir={sortDir} onClick={cycleSortDir} /></Box>
                        : label}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>

              <TableBody>
                {initLoad
                  ? Array.from({ length: 8 }).map((_, i) => (
                      <TableRow key={i}>
                        {Array.from({ length: 8 }).map((__, j) => (
                          <TableCell key={j}><Skeleton sx={{ bgcolor: "#fed7aa40" }} /></TableCell>
                        ))}
                      </TableRow>
                    ))
                  : employees.length === 0
                    ? (
                      <TableRow>
                        <TableCell colSpan={8} sx={{ textAlign: "center", py: 6 }}>
                          <PeopleRoundedIcon sx={{ fontSize: 48, color: "#fed7aa", mb: 1, display: "block", mx: "auto" }} />
                          <Typography variant="body1" sx={{ fontWeight: 600, color: "#9a3412" }}>No employees found</Typography>
                        </TableCell>
                      </TableRow>
                    )
                    : employees.map((emp, idx) => {
                        const isInactive = emp.status === "INACTIVE";
                        return (
                          <TableRow key={`${emp.id}-${idx}`} sx={empRowSx(isInactive, idx)}>
                            <TableCell><Chip label={formatEmpId(emp.employeeId)} size="small" sx={empIdChipSx(isInactive)} /></TableCell>
                            {/* employeeName from EmployeeListResponse */}
                            <TableCell sx={empNameCellSx(isInactive)}>{emp.employeeName}</TableCell>
                            {/* phoneNumber — new field */}
                            <TableCell sx={{ fontSize: "0.82rem", color: isInactive ? "#9ca3af" : "#57534e" }}>{emp.phoneNumber || "—"}</TableCell>
                            <TableCell sx={{ color: isInactive ? "#9ca3af" : "#7c2d12", fontWeight: 500 }}>{formatSalary(emp.salary)}</TableCell>
                            <TableCell>
                              {emp.departmentName
                                ? <Chip label={emp.departmentName} size="small" variant="outlined" sx={empDeptChipSx(isInactive)} />
                                : <Typography variant="caption" sx={{ color: "#d97706" }}>—</Typography>}
                            </TableCell>
                            {/* roleNames is List<String> */}
                            <TableCell>
                              {emp.roleNames?.length > 0
                                ? <Stack direction="row" spacing={0.5} flexWrap="wrap">
                                    {emp.roleNames.map((rn, i) => (
                                      <Chip key={i} label={rn} size="small" sx={empRoleChipSx(isInactive)} />
                                    ))}
                                  </Stack>
                                : <Typography variant="caption" sx={{ color: "#d97706" }}>N/A</Typography>}
                            </TableCell>
                            <TableCell>
                              {emp.status === "ACTIVE"
                                ? <Chip label="Active"   size="small" sx={empActiveChipSx} />
                                : emp.status === "INACTIVE"
                                  ? <Chip label="Inactive" size="small" sx={empInactiveChipSx} />
                                  : <Typography variant="caption" sx={{ color: "#d97706" }}>—</Typography>}
                            </TableCell>
                            <TableCell sx={{ textAlign: "center" }}>
                              <Stack direction="row" spacing={0.25} justifyContent="center">
                                <Tooltip title={isInactive ? "Cannot edit inactive employee" : "Edit"} arrow>
                                  <span>
                                    <IconButton size="small" onClick={() => !isInactive && openEditPage(emp)} disabled={isInactive} sx={empEditBtnSx(isInactive)}>
                                      <EditRoundedIcon sx={{ fontSize: 16 }} />
                                    </IconButton>
                                  </span>
                                </Tooltip>
                                {!isInactive && (
                                  <Tooltip title="Deactivate employee" arrow>
                                    <IconButton size="small" onClick={() => setDeleteTarget(emp)} sx={empDeactivateBtnSx}>
                                      <BlockRoundedIcon sx={{ fontSize: 16 }} />
                                    </IconButton>
                                  </Tooltip>
                                )}
                                <Tooltip title="View details" arrow>
                                  <IconButton size="small" onClick={() => setViewEmp(emp)} sx={empViewBtnSx}>
                                    <VisibilityRoundedIcon sx={{ fontSize: 16 }} />
                                  </IconButton>
                                </Tooltip>
                                <Tooltip title={isInactive ? "Cannot upload for inactive employee" : "Upload document"} arrow>
                                  <span>
                                    <IconButton size="small" disabled={isInactive} onClick={() => !isInactive && setDocEmp(emp)} sx={empDocBtnSx(isInactive)}>
                                      <FileUploadRoundedIcon sx={{ fontSize: 16 }} />
                                    </IconButton>
                                  </span>
                                </Tooltip>
                              </Stack>
                            </TableCell>
                          </TableRow>
                        );
                      })
                }

                {/* Infinite scroll sentinel */}
                {!initLoad && (
                  <TableRow>
                    <TableCell colSpan={8} sx={{ p: 0, border: 0 }}>
                      <Box ref={sentinelRef} sx={{ display: "flex", justifyContent: "center", py: 1.5 }}>
                        {loading && <CircularProgress size={20} sx={{ color: "#ea580c" }} />}
                        {!hasMore && employees.length > 0 && (
                          <Typography variant="caption" sx={{ color: "#9a3412" }}>
                            — All {employees.length} employees loaded —
                          </Typography>
                        )}
                      </Box>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>

        {/* ── Filter Menu ── */}
        <FilterMenu anchorEl={filterAnchor} onClose={() => setFilterAnchor(null)}
          departments={departments} roles={roles} filters={filters}
          onApply={(f) => setFilters(f)} />

        {/* ── Add / Edit Page ── */}
        {showAddPage && <AddEmployeePage editData={editData} onClose={closeAddPage} />}

        {/* ── Doc Upload ── */}
        {docEmp && <DocUploadForm employee={docEmp} onClose={() => setDocEmp(null)} />}

        {/* ── Deactivate Confirm ── */}
        <ConfirmDialog
          open={!!deleteTarget}
          title="Deactivate Employee"
          message={`Are you sure you want to deactivate "${deleteTarget?.employeeName}"? Their status will be set to Inactive.`}
          confirmLabel="Deactivate"
          loading={delLoading}
          onConfirm={handleDeactivate}
          onCancel={() => setDeleteTarget(null)}
        />
      </Box>
    </ThemeProvider>
  );
}