// ─────────────────────────────────────────────
//  components/role/RoleAddDialog.jsx
// ─────────────────────────────────────────────
import React from "react";
import {
  Dialog, DialogContent, DialogActions,
  Button, TextField, Typography, MenuItem, Box,
} from "@mui/material";
import ApartmentRoundedIcon from "@mui/icons-material/ApartmentRounded";
import PropTypes from "prop-types";
import DialogHeader from "../shared/DialogHeader";
import {
  roleBackdropSx, roleDialogContentSx, roleDialogLabelSx,
  roleDialogActionsSx, roleCancelBtnSx, rolePrimaryBtnSx,
  roleSelectHintBoxSx, roleHelperTextSx,
} from "../../styles/roleStyles";

export default function RoleAddDialog({
  open, depts, addDeptId, addRoleName, saving,
  onDeptChange, onRoleNameChange, onSave, onClose,
}) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      slotProps={{ backdrop: { sx: roleBackdropSx } }}
    >
      <DialogHeader title="Add Role" />
      <DialogContent sx={roleDialogContentSx}>

        <Typography variant="caption" sx={roleDialogLabelSx}>
          DEPARTMENT <span style={{ color: "#dc2626" }}>*</span>
        </Typography>
        <TextField
          select fullWidth autoFocus
          value={addDeptId}
          onChange={onDeptChange}
          sx={{ mb: 2 }}
        >
          <MenuItem value="" disabled>
            <Typography sx={{ color: "#9ca3af", fontSize: "0.9rem" }}>
              Select a department first
            </Typography>
          </MenuItem>
          {depts.map((d) => (
            <MenuItem key={d.id} value={d.id}>{d.departmentName}</MenuItem>
          ))}
        </TextField>

        {addDeptId ? (
          <>
            <Typography variant="caption" sx={roleDialogLabelSx}>
              ROLE NAME <span style={{ color: "#dc2626" }}>*</span>
            </Typography>
            <TextField
              fullWidth
              placeholder="e.g. Software Engineer"
              value={addRoleName}
              onChange={onRoleNameChange}
              onKeyDown={(e) => e.key === "Enter" && onSave()}
              helperText="Letters and spaces only"
              FormHelperTextProps={{ sx: roleHelperTextSx }}
            />
          </>
        ) : (
          <Box sx={roleSelectHintBoxSx}>
            <ApartmentRoundedIcon sx={{ fontSize: 16, color: "#fb923c" }} />
            <Typography sx={{ fontSize: "0.8rem", color: "#9a3412" }}>
              Select a department to continue
            </Typography>
          </Box>
        )}
      </DialogContent>

      <DialogActions sx={roleDialogActionsSx}>
        <Button onClick={onClose} sx={roleCancelBtnSx}>Cancel</Button>
        <Button
          variant="contained" color="primary"
          onClick={onSave}
          disabled={saving || !addDeptId || !addRoleName.trim()}
          sx={rolePrimaryBtnSx}
        >
          {saving ? "Saving…" : "Save"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

RoleAddDialog.propTypes = {
  open:             PropTypes.bool.isRequired,
  depts:            PropTypes.array.isRequired,
  addDeptId:        PropTypes.string.isRequired,
  addRoleName:      PropTypes.string.isRequired,
  saving:           PropTypes.bool.isRequired,
  onDeptChange:     PropTypes.func.isRequired,
  onRoleNameChange: PropTypes.func.isRequired,
  onSave:           PropTypes.func.isRequired,
  onClose:          PropTypes.func.isRequired,
};