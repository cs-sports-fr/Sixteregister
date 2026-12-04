import { createTheme } from "@mui/material/styles";
import palette from "./palette";
import ComponentsOverrides from "./overrides";
import { fonts } from "./sixte";

// Titres (h1 à h6) en police condensée, le reste en police de texte.
const heading = { fontFamily: fonts.display, fontWeight: 800, letterSpacing: '0.01em' };

const theme = createTheme({
    palette: palette,
    typography: {
        fontFamily: fonts.body,
        h1: heading,
        h2: heading,
        h3: heading,
        h4: heading,
        h5: heading,
        h6: heading,
    }
});

theme.components = ComponentsOverrides(theme);

export default theme;
