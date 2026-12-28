import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          fontSize: "0.85rem",

          textTransform: "none",

          minHeight: 36,

          borderRadius: 8,
        },
      },
    },

    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiInputBase-input": {
            fontSize: "0.9rem",
          },

          "& .MuiInputLabel-root": {
            fontSize: "0.9rem",
          },
        },
      },
    },
  },
});

export default theme;
