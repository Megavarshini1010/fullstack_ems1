// ─────────────────────────────────────────────
//  components/employee/DocUploadForm.jsx
//  Upload document — uses employeeService.uploadDocument
//  Matches: POST /api/documents (multipart: employeeId, documentType, file)
// ─────────────────────────────────────────────
import React, { useRef, useState } from "react";
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, MenuItem, TextField, Box, Typography,
  LinearProgress, IconButton,
} from "@mui/material";
import CloudUploadRoundedIcon      from "@mui/icons-material/CloudUploadRounded";
import InsertDriveFileRoundedIcon  from "@mui/icons-material/InsertDriveFileRounded";
import CloseRoundedIcon            from "@mui/icons-material/CloseRounded";
import PropTypes from "prop-types";
import { uploadDocument } from "../../service/employeeService";
import { showToast }      from "../../utils/toastUtils";
import { DOC_TYPES }      from "../../utils/employeeUtils";
import {
  empDocDialogContentSx, empDocDropZoneSx,
} from "../../styles/employeeStyles";

const ALLOWED_MIME = ["application/pdf", "image/jpeg", "image/jpg", "image/png"];
const MAX_SIZE_MB  = 5;

export default function DocUploadForm({ employee, onClose }) {
  const [docType, setDocType] = useState("");
  const [file,    setFile]    = useState(null);
  const [loading, setLoading] = useState(false);
  const fileRef = useRef();

  const handleFilePick = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    if (!ALLOWED_MIME.includes(f.type)) {
      showToast("error", "Only PDF, JPG, JPEG, PNG allowed");
      e.target.value = ""; return;
    }
    if (f.size / (1024 * 1024) > MAX_SIZE_MB) {
      showToast("error", `File size must be ≤ ${MAX_SIZE_MB} MB`);
      e.target.value = ""; return;
    }
    setFile(f);
  };

  const handleSubmit = async () => {
    if (!docType) { showToast("error", "Select a document type"); return; }
    if (!file)    { showToast("error", "Please select a file");   return; }
    try {
      setLoading(true);
      await uploadDocument({ employeeId: employee.id, documentType: docType, file });
      showToast("success", "Document uploaded successfully");
      onClose();
    } catch (err) {
      showToast("error", err?.response?.data?.message || err.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open onClose={onClose} maxWidth="xs" fullWidth
      slotProps={{ backdrop: { sx: { backdropFilter: "blur(6px)", bgcolor: "rgba(0,0,0,0.35)" } } }}>
      <DialogTitle sx={{ background: "linear-gradient(90deg,#ea580c,#f97316)", color: "#fff", fontWeight: 700, fontSize: "1rem", py: 1.8, px: 3 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <CloudUploadRoundedIcon />
          Upload Document
        </Box>
      </DialogTitle>

      {loading && <LinearProgress color="primary" />}

      <DialogContent sx={empDocDialogContentSx}>
        {/* Employee info */}
        <Box sx={{ p: 1.5, bgcolor: "#FFF7ED", borderRadius: 2, border: "1px solid #FED7AA" }}>
          <Typography variant="caption" sx={{ color: "#92400E", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.04em" }}>
            Employee
          </Typography>
          <Typography variant="body2" sx={{ fontWeight: 600, color: "#1C1917", mt: 0.3, fontSize: "0.85rem" }}>
            {employee.employeeId} — {employee.employeeName}
          </Typography>
        </Box>

        {/* Document type */}
        <TextField select fullWidth label="Document Type" value={docType} onChange={(e) => setDocType(e.target.value)}>
          {DOC_TYPES.map((o) => (
            <MenuItem key={o.value} value={o.value}>{o.label}</MenuItem>
          ))}
        </TextField>

        {/* File drop zone */}
        <Box>
          <Typography variant="caption" sx={{ color: "text.secondary", fontWeight: 600, mb: 0.5, display: "block" }}>
            File *
          </Typography>
          <Box onClick={() => fileRef.current.click()} sx={empDocDropZoneSx(!!file)}>
            {file ? (
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1 }}>
                <InsertDriveFileRoundedIcon sx={{ color: "#C2410C" }} />
                <Typography variant="body2" sx={{ fontWeight: 600, color: "#9A3412", flex: 1, textAlign: "left", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {file.name}
                </Typography>
                <IconButton size="small" onClick={(e) => { e.stopPropagation(); setFile(null); fileRef.current.value = ""; }} sx={{ color: "#DC2626" }}>
                  <CloseRoundedIcon fontSize="small" />
                </IconButton>
              </Box>
            ) : (
              <>
                <CloudUploadRoundedIcon sx={{ fontSize: 36, color: "#A8A29E", mb: 0.5 }} />
                <Typography variant="body2" sx={{ color: "text.secondary" }}>Click to browse</Typography>
                <Typography variant="caption" sx={{ color: "#A8A29E" }}>PDF, JPG, JPEG, PNG · max 5 MB</Typography>
              </>
            )}
            <input ref={fileRef} type="file" accept=".pdf,.jpg,.jpeg,.png" style={{ display: "none" }} onChange={handleFilePick} />
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
        <Button onClick={onClose} disabled={loading} sx={{ color: "#6b7280", fontWeight: 600 }}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit} disabled={loading} startIcon={<CloudUploadRoundedIcon />}
          sx={{ borderRadius: 2, fontWeight: 700 }}>
          {loading ? "Uploading…" : "Upload"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

DocUploadForm.propTypes = {
  employee: PropTypes.shape({
    id:           PropTypes.string.isRequired,
    employeeId:   PropTypes.string,
    employeeName: PropTypes.string,
  }).isRequired,
  onClose: PropTypes.func.isRequired,
};