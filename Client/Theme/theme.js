import { createTheme } from "@mui/material/styles";

/**
 * Design tokens
 * - Background: near-white warm gray (#FAFAFA) instead of pure white -> less glare, less eye strain
 * - Primary: softened, slightly desaturated blue (#2F6FED) instead of a saturated "web-safe" blue
 * - Text: soft black (#1A1A1A) instead of pure #000 -> lower contrast harshness
 * - Success: used for "in cart / quantity" feedback, kept vivid on purpose (small accents only)
 * - Surface: white cards with soft, low-opacity shadows instead of hard borders
 */
const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#2F6FED",
      dark: "#1E4FC4",
      light: "#6C97F2",
      contrastText: "#FFFFFF",
    },
    success: {
      main: "#1FA971",
    },
    background: {
      default: "#FAFAFA",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#1A1A1A",
      secondary: "#6B7280",
    },
    divider: "rgba(0,0,0,0.08)",
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: `'Inter', 'Roboto', 'Helvetica', 'Arial', sans-serif`,
    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 700, letterSpacing: "0.5px" },
    button: { fontWeight: 600, textTransform: "none" },
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: "0 1px 0 rgba(0,0,0,0.06)",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: "0 2px 10px rgba(16,24,40,0.06)",
        },
      },
    },
  },
});

export default theme;