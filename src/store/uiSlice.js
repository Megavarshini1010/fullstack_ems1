// ─────────────────────────────────────────────
//  store/uiSlice.js
//  Global UI state: sidebar width, theme, etc.
// ─────────────────────────────────────────────
import { createSlice } from "@reduxjs/toolkit";

const uiSlice = createSlice({
  name: "ui",
  initialState: {
    sidebarOpen: true,
  },
  reducers: {
    toggleSidebar(state) {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen(state, action) {
      state.sidebarOpen = action.payload;
    },
  },
});

export const { toggleSidebar, setSidebarOpen } = uiSlice.actions;
export default uiSlice.reducer;

// ── Selectors ─────────────────────────────────
export const selectSidebarOpen = (state) => state.ui.sidebarOpen;
