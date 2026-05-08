import React from "react";
import { Box, Button } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import {
  orangeTheme, DeptTable, DeptAddDialog, DeptEditDialog,
  DeptEditConfirmDialog, ConfirmDialog,
} from "../components";

import { useDepartments }        from "../hooks/useDepartments";
import {
  deptPageWrapperSx,
  deptAddBtnRowSx,
  deptAddBtnSx,
} from "../styles/departmentStyles";

export default function Departments() {
  const {
    rows, visibleRows, loading,
    visibleCount, sentinelRef,
    addOpen, addName, addSaving,
    openAddDialog, closeAddDialog, handleAdd, onAddNameChange,
    editRow, editSaving, editConfirmOpen, pendingEdit,
    openEditDialog, closeEditDialog, handleEditClick,
    handleUpdateConfirmed, onEditNameChange,
    setEditConfirmOpen,
    delId, delLoading,
    openDeleteDialog, closeDeleteDialog, handleDelete,
  } = useDepartments();

  return (
    <ThemeProvider theme={orangeTheme}>
      <Box sx={deptPageWrapperSx}>

        {/* ── Add Button ── */}
        <Box sx={deptAddBtnRowSx}>
          <Button variant="contained" onClick={openAddDialog} sx={deptAddBtnSx}>
            Add Department
          </Button>
        </Box>

        {/* ── Table ── */}
        <DeptTable
          loading={loading}
          visibleRows={visibleRows}
          rows={rows}
          visibleCount={visibleCount}
          sentinelRef={sentinelRef}
          onEdit={openEditDialog}
          onDelete={openDeleteDialog}
        />
      </Box>

      <DeptAddDialog
        open={addOpen}
        name={addName}
        saving={addSaving}
        onChange={onAddNameChange}
        onSave={handleAdd}
        onClose={closeAddDialog}
      />

      <DeptEditDialog
        editRow={editRow}
        saving={editSaving}
        onChange={onEditNameChange}
        onUpdate={handleEditClick}
        onClose={closeEditDialog}
      />

      <DeptEditConfirmDialog
        open={editConfirmOpen}
        pendingEdit={pendingEdit}
        saving={editSaving}
        onConfirm={handleUpdateConfirmed}
        onClose={() => setEditConfirmOpen(false)}
      />

      <ConfirmDialog
        open={!!delId}
        title="Delete Department"
        message="Are you sure you want to permanently delete this department? This action cannot be undone."
        confirmLabel="Delete"
        loading={delLoading}
        onConfirm={handleDelete}
        onCancel={closeDeleteDialog}
      />
    </ThemeProvider>
  );
}