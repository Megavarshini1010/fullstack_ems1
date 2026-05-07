// ─────────────────────────────────────────────
//  components/department/DeptTable.jsx
// ─────────────────────────────────────────────
import React from "react";
import {
  Paper, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, IconButton, Skeleton, Chip, Box, Typography, Tooltip,
} from "@mui/material";
import EditRoundedIcon      from "@mui/icons-material/EditRounded";
import DeleteRoundedIcon    from "@mui/icons-material/DeleteRounded";
import ApartmentRoundedIcon from "@mui/icons-material/ApartmentRounded";
import PropTypes from "prop-types";
import { formatDateTime, formatDeptId } from "../../utils/departmentUtils";
import {
  deptTablePaperSx,
  deptTableContainerSx,
  deptTableSx,
  deptHeadCellIdSx,
  deptHeadCellDefaultSx,
  deptHeadCellDateSx,
  deptHeadCellActionsSx,
  deptRowSx,
  deptIdChipSx,
  deptNameCellSx,
  deptDateCellSx,
  deptActionCellSx,
  deptActionBoxSx,
  deptEditBtnSx,
  deptDeleteBtnSx,
  deptEmptyCellSx,
  deptEmptyIconSx,
  deptEmptyTextSx,
  deptSentinelCellSx,
  deptSentinelBoxSx,
  deptBounceDotSx,
} from "../../styles/departmentStyles";

export default function DeptTable({
  loading, visibleRows, rows, visibleCount, sentinelRef,
  onEdit, onDelete,
}) {
  return (
    <Paper elevation={0} sx={deptTablePaperSx}>
      <TableContainer sx={deptTableContainerSx}>
        <Table sx={deptTableSx}>
          <TableHead>
            <TableRow>
              <TableCell sx={deptHeadCellIdSx}>Dept ID</TableCell>
              <TableCell sx={deptHeadCellDefaultSx}>Department Name</TableCell>
              <TableCell sx={deptHeadCellDateSx}>Created At</TableCell>
              <TableCell sx={deptHeadCellDateSx}>Updated At</TableCell>
              <TableCell sx={deptHeadCellActionsSx}>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {loading
              ? Array.from({ length: 6 }).map((_, i) => (
                  <TableRow key={i}>
                    {Array.from({ length: 5 }).map((__, j) => (
                      <TableCell key={j} sx={{ px: 2 }}>
                        <Skeleton width={j === 4 ? 60 : 100} />
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              : visibleRows.length > 0
                ? visibleRows.map((dept, idx) => (
                    <TableRow key={dept.id} sx={deptRowSx(idx)}>
                      <TableCell sx={{ px: 2, py: "10px" }}>
                        <Chip label={formatDeptId(dept.id)} size="small" sx={deptIdChipSx} />
                      </TableCell>
                      <TableCell sx={deptNameCellSx}>{dept.departmentName}</TableCell>
                      <TableCell sx={deptDateCellSx}>{formatDateTime(dept.createdAt)}</TableCell>
                      <TableCell sx={deptDateCellSx}>{formatDateTime(dept.updatedAt)}</TableCell>
                      <TableCell sx={deptActionCellSx}>
                        <Box sx={deptActionBoxSx}>
                          <Tooltip title="Edit" arrow>
                            <IconButton size="small" onClick={() => onEdit(dept)} sx={deptEditBtnSx}>
                              <EditRoundedIcon sx={{ fontSize: 15 }} />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Delete" arrow>
                            <IconButton size="small" onClick={() => onDelete(dept.id)} sx={deptDeleteBtnSx}>
                              <DeleteRoundedIcon sx={{ fontSize: 15 }} />
                            </IconButton>
                          </Tooltip>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))
                : (
                  <TableRow>
                    <TableCell colSpan={5} sx={deptEmptyCellSx}>
                      <ApartmentRoundedIcon sx={deptEmptyIconSx} />
                      <Typography variant="body2" sx={deptEmptyTextSx}>
                        No departments found.
                      </Typography>
                    </TableCell>
                  </TableRow>
                )
            }

            {!loading && visibleCount < rows.length && (
              <TableRow ref={sentinelRef}>
                <TableCell colSpan={5} sx={deptSentinelCellSx}>
                  <Box sx={deptSentinelBoxSx}>
                    {[0, 1, 2].map((i) => (
                      <Box key={i} sx={deptBounceDotSx(i)} />
                    ))}
                  </Box>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}

DeptTable.propTypes = {
  loading:      PropTypes.bool.isRequired,
  visibleRows:  PropTypes.array.isRequired,
  rows:         PropTypes.array.isRequired,
  visibleCount: PropTypes.number.isRequired,
  sentinelRef:  PropTypes.object.isRequired,
  onEdit:       PropTypes.func.isRequired,
  onDelete:     PropTypes.func.isRequired,
};