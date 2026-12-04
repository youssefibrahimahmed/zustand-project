import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  colorSchemes: {
    light: {
      palette: {
        primary: {
          main: "#29221D",
        },
        background: {
          default: "#FAF9F7",
          paper: "#FFFFFF",
        },
        text: {
          primary: "#29221D",
          secondary: "#81766D",
        },
        divider: "#E8E3DD",
      },
    },

    dark: {
      palette: {
        primary: {
          main: "#F5C75E",
        },
        background: {
          default: "#100E0C",
          paper: "#000000",
        },
        text: {
          primary: "#F5F1EB",
          secondary: "#A99D8D",
        },
        divider: "#302A24",
      },
    },
  },

  cssVariables: {
    colorSchemeSelector: "class",
  },
});