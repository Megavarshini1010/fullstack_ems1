// ─────────────────────────────────────────────
//  components/department/DeptEditDialog.jsx
// ─────────────────────────────────────────────
import React from "react";
import {
  Dialog, DialogContent, DialogActions,
  Button, TextField, Typography,
} from "@mui/material";
import PropTypes from "prop-types";
import DialogHeader from "../shared/DialogHeader";
import {
  deptBackdropSx,
  deptDialogContentSx,
  deptDialogLabelSx,
  deptDialogActionsSx,
  deptCancelBtnSx,
  deptPrimaryBtnSx,
} from "../../styles/departmentStyles";

export default function DeptEditDialog({ editRow, saving, onChange, onUpdate, onClose }) {
  return (
    <Dialog
      open={!!editRow}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      slotProps={{ backdrop: { sx: deptBackdropSx } }}
    >
      <DialogHeader title="Edit Department" />
      <DialogContent sx={deptDialogContentSx}>
        <Typography variant="caption" sx={deptDialogLabelSx}>
          DEPARTMENT NAME
        </Typography>
        <TextField
          autoFocus
          fullWidth
          value={editRow?.departmentName || ""}
          onChange={onChange}
          onKeyDown={(e) => e.key === "Enter" && onUpdate()}
        />
      </DialogContent>
      <DialogActions sx={deptDialogActionsSx}>
        <Button onClick={onClose} sx={deptCancelBtnSx}>Cancel</Button>
        <Button variant="contained" color="primary" onClick={onUpdate} disabled={saving} sx={deptPrimaryBtnSx}>
          {saving ? "Checking…" : "Update"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

DeptEditDialog.propTypes = {
  editRow:  PropTypes.object,
  saving:   PropTypes.bool.isRequired,
  onChange: PropTypes.func.isRequired,
  onUpdate: PropTypes.func.isRequired,
  onClose:  PropTypes.func.isRequired,
};