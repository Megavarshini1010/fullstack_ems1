export const dashboardRootSx = {
  display: "flex",
  minHeight: "100vh",
  bgcolor: "background.default",
};

export const dashboardMainSx = (sw) => ({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  ml: `${sw}px`,
  transition: "margin-left 0.25s ease",
  minWidth: 0,
});

export const dashboardSpacerSx = {
  minHeight: "64px !important",
};

export const dashboardContentSx = {
  p: { xs: 2, md: 3 },
  flex: 1,
};
