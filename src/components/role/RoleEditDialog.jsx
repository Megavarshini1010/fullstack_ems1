// ─────────────────────────────────────────────
//  components/role/RoleEditDialog.jsx
// ─────────────────────────────────────────────
import React from "react";
import {
  Dialog, DialogContent, DialogActions,
  Button, TextField, Typography, MenuItem,
} from "@mui/material";
import PropTypes from "prop-types";
import DialogHeader from "../shared/DialogHeader";
import {
  roleBackdropSx, roleDialogContentSx, roleDialogLabelSx,
  roleDialogActionsSx, roleCancelBtnSx, rolePrimaryBtnSx,
  roleHelperTextSx,
} from "../../styles/roleStyles";

export default function RoleEditDialog({
  editRow, depts, saving, isEditChanged,
  onDeptChange, onRoleNameChange, onUpdate, onClose,
}) {
  return (
    <Dialog
      open={!!editRow}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      slotProps={{ backdrop: { sx: roleBackdropSx } }}
    >
      <DialogHeader title="Edit Role" />
      <DialogContent sx={roleDialogContentSx}>
        <Typography variant="caption" sx={roleDialogLabelSx}>
          DEPARTMENT <span style={{ color: "#dc2626" }}>*</span>
        </Typography>
        <TextField
          select fullWidth
          value={editRow?.departmentId || ""}
          onChange={onDeptChange}
          sx={{ mb: 2 }}
        >
          {depts.map((d) => (
            <MenuItem key={d.id} value={d.id}>{d.departmentName}</MenuItem>
          ))}
        </TextField>

        <Typography variant="caption" sx={roleDialogLabelSx}>
          ROLE NAME <span style={{ color: "#dc2626" }}>*</span>
        </Typography>
        <TextField
          autoFocus fullWidth
          value={editRow?.roleName || ""}
          onChange={onRoleNameChange}
          onKeyDown={(e) => e.key === "Enter" && onUpdate()}
          helperText="Letters and spaces only"
          FormHelperTextProps={{ sx: roleHelperTextSx }}
        />
      </DialogContent>

      <DialogActions sx={roleDialogActionsSx}>
        <Button onClick={onClose} sx={roleCancelBtnSx}>Cancel</Button>
        <Button
          variant="contained" color="primary"
          onClick={onUpdate}
          disabled={saving || !isEditChanged()}
          sx={{ ...rolePrimaryBtnSx, opacity: !isEditChanged() ? 0.6 : 1 }}
        >
          {saving ? "Checking…" : "Update"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

RoleEditDialog.propTypes = {
  editRow:          PropTypes.object,
  depts:            PropTypes.array.isRequired,
  saving:           PropTypes.bool.isRequired,
  isEditChanged:    PropTypes.func.isRequired,
  onDeptChange:     PropTypes.func.isRequired,
  onRoleNameChange: PropTypes.func.isRequired,
  onUpdate:         PropTypes.func.isRequired,
  onClose:          PropTypes.func.isRequired,
};