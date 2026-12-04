import { Box, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { sixte, fonts } from '../../themes/sixte';

// Titre de section des pages vitrines : un petit sur-titre précédé d'un trait rose,
// puis un grand titre en police condensée.
// - tone="light" : textes foncés (sur fond clair) ; tone="dark" : textes clairs (sur fond foncé)
// - align : 'center' ou 'left'
const SectionHeading = ({ kicker, title, align = 'center', tone = 'light', sx = {} }) => {
    const titleColor = tone === 'dark' ? sixte.cream : sixte.ink;

    return (
        <Box sx={{ textAlign: align, mb: { xs: '2.5rem', md: '3.5rem' }, ...sx }}>
            {kicker && (
                <Box
                    sx={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        mb: '0.75rem',
                    }}
                >
                    <Box sx={{ width: '2rem', height: '3px', backgroundColor: sixte.pink }} />
                    <Typography
                        component="span"
                        sx={{
                            fontFamily: fonts.body,
                            fontWeight: 700,
                            fontSize: { xs: '0.8rem', sm: '0.9rem' },
                            textTransform: 'uppercase',
                            letterSpacing: '0.18em',
                            color: tone === 'dark' ? sixte.cream : sixte.blue,
                        }}
                    >
                        {kicker}
                    </Typography>
                </Box>
            )}
            <Typography
                variant="h2"
                sx={{
                    fontFamily: fonts.display,
                    fontWeight: 900,
                    fontSize: { xs: '2.6rem', sm: '3.6rem', md: '4.4rem' },
                    lineHeight: 0.95,
                    textTransform: 'uppercase',
                    color: titleColor,
                }}
            >
                {title}
            </Typography>
        </Box>
    );
};

SectionHeading.propTypes = {
    kicker: PropTypes.node,
    title: PropTypes.node.isRequired,
    align: PropTypes.oneOf(['center', 'left']),
    tone: PropTypes.oneOf(['light', 'dark']),
    sx: PropTypes.object,
};

// Mot mis en avant en rose dans un titre (ex. « SIXTE »)
export const Accent = ({ children }) => (
    <Box component="span" sx={{ color: sixte.pink }}>
        {children}
    </Box>
);

Accent.propTypes = { children: PropTypes.node };

export default SectionHeading;
