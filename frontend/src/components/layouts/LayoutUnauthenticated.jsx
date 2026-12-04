import { Box } from "@mui/material";

import PropTypes from 'prop-types';
import NavbarVitrine from "../navbar/NavbarVitrine";
import { sixte, fonts } from "../../themes/sixte";

function LayoutUnauthenticated({ children }) {

    return (
        <Box sx={{ width: '100%', overflowX: 'hidden', backgroundColor: sixte.cream, color: sixte.ink, fontFamily: fonts.body }}>
            <NavbarVitrine></NavbarVitrine>
            {children}
        </Box>

    );
}

LayoutUnauthenticated.propTypes = {
    isDarkMode: PropTypes.bool,
    children: PropTypes.node.isRequired,
};

export default LayoutUnauthenticated;
