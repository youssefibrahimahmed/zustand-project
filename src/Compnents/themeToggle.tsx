import { IconButton } from "@mui/material";
import { useColorScheme } from "@mui/material/styles";

import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";

const ThemeToggle = () => {
  const { mode, setMode } = useColorScheme();

  if (!mode) return null;

  const isDark = mode === "dark";

  return (
    <IconButton
      onClick={() => setMode(isDark ? "light" : "dark")}
      color="inherit"
      aria-label="Toggle theme"
    >
      {isDark ? <LightModeIcon /> : <DarkModeIcon />}
    </IconButton>
  );
};

export default ThemeToggle;