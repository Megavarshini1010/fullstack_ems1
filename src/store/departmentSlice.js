// ─────────────────────────────────────────────
//  store/departmentSlice.js
// ─────────────────────────────────────────────
import { createSlice } from "@reduxjs/toolkit";

const departmentSlice = createSlice({
  name: "departments",
  initialState: {
    rows: [],
    loading: false,
  },
  reducers: {
    setDepartments(state, action) {
      state.rows = action.payload;
    },
    setLoading(state, action) {
      state.loading = action.payload;
    },
  },
});

export const { setDepartments, setLoading } = departmentSlice.actions;
export default departmentSlice.reducer;

// ── Selectors ─────────────────────────────────
export const selectDepartments = (state) => state.departments.rows;
export const selectDeptLoading = (state) => state.departments.loading;