// ─────────────────────────────────────────────
//  store/roleSlice.js
// ─────────────────────────────────────────────
import { createSlice } from "@reduxjs/toolkit";

const roleSlice = createSlice({
  name: "roles",
  initialState: {
    rows: [],
    loading: false,
  },
  reducers: {
    setRoles(state, action) {
      state.rows = action.payload;
    },
    setLoading(state, action) {
      state.loading = action.payload;
    },
  },
});

export const { setRoles, setLoading } = roleSlice.actions;
export default roleSlice.reducer;

// ── Selectors ─────────────────────────────────
export const selectRoles       = (state) => state.roles.rows;
export const selectRoleLoading = (state) => state.roles.loading;