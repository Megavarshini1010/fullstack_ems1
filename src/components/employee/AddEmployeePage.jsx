// ─────────────────────────────────────────────
//  components/employee/AddEmployeePage.jsx
//  Full-page Add/Edit form — matches EmployeeRequest exactly
// ─────────────────────────────────────────────
import React from "react";
import {
  Box, Button, TextField, MenuItem, Typography,
  InputAdornment, LinearProgress, Divider, CircularProgress, Chip,
} from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import PersonRoundedIcon          from "@mui/icons-material/PersonRounded";
import CurrencyRupeeRoundedIcon   from "@mui/icons-material/CurrencyRupeeRounded";
import BusinessRoundedIcon        from "@mui/icons-material/BusinessRounded";
import WorkRoundedIcon            from "@mui/icons-material/WorkRounded";
import ArrowBackRoundedIcon       from "@mui/icons-material/ArrowBackRounded";
import SaveRoundedIcon            from "@mui/icons-material/SaveRounded";
import PersonAddAlt1RoundedIcon   from "@mui/icons-material/PersonAddAlt1Rounded";
import EditNoteRoundedIcon        from "@mui/icons-material/EditNoteRounded";
import PhoneRoundedIcon           from "@mui/icons-material/PhoneRounded";
import HomeRoundedIcon            from "@mui/icons-material/HomeRounded";
import CalendarMonthRoundedIcon   from "@mui/icons-material/CalendarMonthRounded";
import PropTypes from "prop-types";
import { orangeTheme }    from "../shared/orangeTheme";
import { useAddEmployee } from "../../hooks/useAddEmployee";
import { GENDER_OPTIONS } from "../../utils/employeeUtils";
import {
  empFormOverlaySx, empFormTopNavSx, empFormCardSx,
  empSectionTitleSx, empDividerSx,
} from "../../styles/employeeStyles";

function FieldLabel({ icon: Icon, label, required }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, mb: 0.75 }}>
      <Icon sx={{ fontSize: 16, color: "#ea580c" }} />
      <Typography sx={{ fontSize: "0.8rem", fontWeight: 700, color: "#431407", letterSpacing: "0.03em" }}>
        {label}{required && <Box component="span" sx={{ color: "#ea580c" }}> *</Box>}
      </Typography>
    </Box>
  );
}

export default function AddEmployeePage({ editData, onClose }) {
  const {
    form, isEdit, loading, ddLoading,
    departments, filteredRoles,
    setField,
    handleFirstNameChange,
    handleLastNameChange,
    handleDeptChange,
    handleRoleToggle,
    handleSave,
  } = useAddEmployee({ editData, onClose });

  return (
    <ThemeProvider theme={orangeTheme}>
      <Box sx={empFormOverlaySx}>
        {loading && <LinearProgress color="primary" sx={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 1400 }} />}

        {/* ── Top Nav ── */}
        <Box sx={empFormTopNavSx}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Button startIcon={<ArrowBackRoundedIcon />} onClick={() => onClose(false)}
              sx={{ color: "#9a3412", fontWeight: 700, px: 1.5, borderRadius: 2, "&:hover": { bgcolor: "#fff7ed" } }}>
              Back
            </Button>
            <Divider orientation="vertical" flexItem sx={{ borderColor: "#fed7aa" }} />
            <Typography sx={{ fontSize: "0.8rem", color: "#431407", fontWeight: 700 }}>
              {isEdit ? "Edit Employee" : "Add Employee"}
            </Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Box sx={{ width: 36, height: 36, borderRadius: 2, background: "linear-gradient(135deg,#ea580c,#f97316)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 3px 10px rgba(234,88,12,0.3)" }}>
              {isEdit ? <EditNoteRoundedIcon sx={{ color: "#fff", fontSize: 20 }} /> : <PersonAddAlt1RoundedIcon sx={{ color: "#fff", fontSize: 20 }} />}
            </Box>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 800, color: "#431407", lineHeight: 1 }}>
                {isEdit ? "Edit Employee" : "Add New Employee"}
              </Typography>
              <Typography sx={{ fontSize: "0.73rem", color: "#9a3412" }}>
                {isEdit ? `Updating: ${editData?.employeeName}` : "Fill in all the details below"}
              </Typography>
            </Box>
          </Box>

          <Button variant="contained"
            startIcon={loading ? <CircularProgress size={15} color="inherit" /> : <SaveRoundedIcon />}
            onClick={handleSave} disabled={loading}
            sx={{ borderRadius: 2, fontWeight: 700, px: 3 }}>
            {loading ? "Saving…" : isEdit ? "Update" : "Add Employee"}
          </Button>
        </Box>

        {/* ── Form Grid ── */}
        <Box sx={{ flex: 1, display: "grid", gridTemplateColumns: { xs: "1fr", lg: "1fr 1fr" }, gap: 3, maxWidth: 1100, width: "100%", mx: "auto", px: { xs: 2, md: 4 }, py: 4, alignItems: "start" }}>

          {/* ── LEFT: Personal Info ── */}
          <Box sx={empFormCardSx}>
            <Typography sx={empSectionTitleSx}>
              <PersonRoundedIcon sx={{ fontSize: 16 }} /> Personal Information
            </Typography>

            {/* First + Last name */}
            <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
              <Box>
                <FieldLabel icon={PersonRoundedIcon} label="First Name" required />
                <TextField fullWidth placeholder="First name" value={form.firstName} onChange={handleFirstNameChange} />
              </Box>
              <Box>
                <FieldLabel icon={PersonRoundedIcon} label="Last Name" required />
                <TextField fullWidth placeholder="Last name" value={form.lastName} onChange={handleLastNameChange} />
              </Box>
            </Box>

            {/* Full name (auto-combined, editable) */}
            <Box>
              <FieldLabel icon={PersonRoundedIcon} label="Full Name (as per records)" required />
              <TextField fullWidth placeholder="Full name" value={form.employeeName}
                onChange={setField("employeeName")}
                helperText="Auto-combined from first + last name" />
            </Box>

            {/* Phone */}
            <Box>
              <FieldLabel icon={PhoneRoundedIcon} label="Phone Number" required />
              <TextField fullWidth placeholder="10-digit Indian mobile number"
                value={form.phoneNumber} onChange={setField("phoneNumber")}
                inputProps={{ maxLength: 10 }}
                InputProps={{ startAdornment: <InputAdornment position="start"><PhoneRoundedIcon fontSize="small" sx={{ color: "#ea580c" }} /></InputAdornment> }} />
            </Box>

            {/* DOB + Gender */}
            <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
              <Box>
                <FieldLabel icon={CalendarMonthRoundedIcon} label="Date of Birth" required />
                <TextField fullWidth type="date" value={form.dateOfBirth} onChange={setField("dateOfBirth")}
                  InputLabelProps={{ shrink: true }}
                  inputProps={{ max: new Date().toISOString().split("T")[0] }} />
              </Box>
              <Box>
                <FieldLabel icon={PersonRoundedIcon} label="Gender" required />
                <TextField select fullWidth value={form.gender} onChange={setField("gender")}>
                  <MenuItem value="" disabled>Select gender</MenuItem>
                  {GENDER_OPTIONS.map((g) => <MenuItem key={g} value={g}>{g.charAt(0) + g.slice(1).toLowerCase()}</MenuItem>)}
                </TextField>
              </Box>
            </Box>

            <Divider sx={empDividerSx} />

            {/* Address */}
            <Box>
              <FieldLabel icon={HomeRoundedIcon} label="Address" required />
              <TextField fullWidth multiline rows={3} placeholder="Full address"
                value={form.employeeAddress} onChange={setField("employeeAddress")}
                inputProps={{ maxLength: 300 }} />
            </Box>

            {/* Pincode + Joining date */}
            <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
              <Box>
                <FieldLabel icon={HomeRoundedIcon} label="Pincode" required />
                <TextField fullWidth placeholder="6-digit pincode" value={form.pincode}
                  onChange={setField("pincode")} inputProps={{ maxLength: 6 }} />
              </Box>
              <Box>
                <FieldLabel icon={CalendarMonthRoundedIcon} label="Joining Date" required />
                <TextField fullWidth type="date" value={form.joiningDate} onChange={setField("joiningDate")}
                  InputLabelProps={{ shrink: true }} />
              </Box>
            </Box>
          </Box>

          {/* ── RIGHT: Job Info ── */}
          <Box sx={empFormCardSx}>
            <Typography sx={empSectionTitleSx}>
              <WorkRoundedIcon sx={{ fontSize: 16 }} /> Job Information
            </Typography>

            {/* Salary */}
            <Box>
              <FieldLabel icon={CurrencyRupeeRoundedIcon} label="Salary (₹)" required />
              <TextField fullWidth placeholder="Monthly salary"
                value={form.salary} onChange={(e) => setField("salary")({ target: { value: e.target.value.replace(/[^0-9.]/g, "") } })}
                InputProps={{ startAdornment: <InputAdornment position="start"><CurrencyRupeeRoundedIcon fontSize="small" sx={{ color: "#ea580c" }} /></InputAdornment> }} />
            </Box>

            {/* Department */}
            <Box>
              <FieldLabel icon={BusinessRoundedIcon} label="Department" required />
              {ddLoading ? (
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, py: 1 }}>
                  <CircularProgress size={16} sx={{ color: "#ea580c" }} />
                  <Typography sx={{ fontSize: "0.8rem", color: "#9a3412" }}>Loading…</Typography>
                </Box>
              ) : (
                <TextField select fullWidth value={form.departmentId}
                  onChange={(e) => handleDeptChange(e.target.value)}>
                  <MenuItem value="" disabled><Box sx={{ color: "#9a3412", fontStyle: "italic" }}>— Select a department —</Box></MenuItem>
                  {departments.map((d) => (
                    <MenuItem key={d.id} value={d.id}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <BusinessRoundedIcon sx={{ fontSize: 15, color: "#ea580c" }} />
                        {d.departmentName}
                      </Box>
                    </MenuItem>
                  ))}
                </TextField>
              )}
            </Box>

            {/* Roles (multi-select via chips) */}
            <Box>
              <FieldLabel icon={WorkRoundedIcon} label="Roles" required />
              {!form.departmentId ? (
                <Typography sx={{ fontSize: "0.82rem", color: "#9a3412", py: 1 }}>
                  Select a department first to see roles
                </Typography>
              ) : filteredRoles.length === 0 ? (
                <Typography sx={{ fontSize: "0.82rem", color: "#d97706", py: 1 }}>
                  No roles found in this department
                </Typography>
              ) : (
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 0.5 }}>
                  {filteredRoles.map((r) => {
                    const selected = form.roleIds.includes(r.id);
                    return (
                      <Chip
                        key={r.id}
                        label={r.roleName}
                        onClick={() => handleRoleToggle(r.id)}
                        sx={{
                          cursor: "pointer",
                          fontWeight: 600,
                          fontSize: "0.8rem",
                          bgcolor: selected ? "#ea580c" : "#fff7ed",
                          color:   selected ? "#fff" : "#9a3412",
                          border: "1px solid",
                          borderColor: selected ? "#ea580c" : "#fed7aa",
                          "&:hover": { bgcolor: selected ? "#c2410c" : "#ffedd5" },
                        }}
                      />
                    );
                  })}
                </Box>
              )}
              {form.roleIds.length > 0 && (
                <Typography sx={{ fontSize: "0.75rem", color: "#ea580c", mt: 1 }}>
                  {form.roleIds.length} role{form.roleIds.length > 1 ? "s" : ""} selected
                </Typography>
              )}
            </Box>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

AddEmployeePage.propTypes = {
  editData: PropTypes.object,
  onClose:  PropTypes.func.isRequired,
};