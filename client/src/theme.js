import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: { main: "#2563eb" },
    secondary: { main: "#16a34a" },
    background: { default: "#f6f7fb" }
  },
  shape: { borderRadius: 8 },
  typography: { fontFamily: "Inter, Arial, sans-serif" }
});

export default theme;
