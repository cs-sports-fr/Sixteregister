import { Box, Typography } from '@mui/material';
import { sixte, fonts, rule } from '../../themes/sixte';

// Bandeau des partenaires : les logos défilent en continu, comme un panneau LED de bord de terrain.
// La liste est affichée deux fois de suite pour que la boucle soit invisible.
const logos = [
    { src: '/images/logo_lydia.png', alt: 'Lydia' },
    { src: '/images/redbull_logo.png', alt: 'Red Bull' },
    { src: '/images/logo_lydia.png', alt: 'Lydia' },
    { src: '/images/redbull_logo.png', alt: 'Red Bull' },
    { src: '/images/logo_lydia.png', alt: 'Lydia' },
    { src: '/images/redbull_logo.png', alt: 'Red Bull' },
];

const LogoRow = () => (
    <Box sx={{ display: 'flex', gap: '5rem', alignItems: 'center', pr: '5rem', flexShrink: 0 }}>
        {logos.map((logo, index) => (
            <img key={index} style={{ height: '4rem' }} src={logo.src} alt={logo.alt} />
        ))}
    </Box>
);

const Sponsors = () => {
    return (
        <Box sx={{ width: '100%', overflow: 'hidden', backgroundColor: sixte.cream, borderTop: rule, borderBottom: rule }}>
            <Box sx={{ display: 'flex', alignItems: 'stretch' }}>
                {/* Étiquette fixe à gauche */}
                <Box
                    sx={{
                        flexShrink: 0,
                        display: 'flex',
                        alignItems: 'center',
                        backgroundColor: sixte.pink,
                        padding: { xs: '0 1rem', md: '0 2rem' },
                        position: 'relative',
                        zIndex: 1,
                    }}
                >
                    <Typography
                        variant="h2"
                        sx={{
                            fontFamily: fonts.body,
                            fontWeight: 700,
                            fontSize: { xs: '0.75rem', sm: '0.9rem' },
                            textTransform: 'uppercase',
                            color: sixte.white,
                            letterSpacing: '0.16em',
                            whiteSpace: 'nowrap',
                        }}
                    >
                        Nos partenaires
                    </Typography>
                </Box>

                {/* Animation de défilement des logos */}
                <Box
                    sx={{
                        display: 'flex',
                        paddingY: '1.5rem',
                        animation: 'scroll 30s linear infinite',
                        '@keyframes scroll': {
                            '0%': { transform: 'translateX(0)' },
                            '100%': { transform: 'translateX(-50%)' },
                        },
                    }}
                >
                    <LogoRow />
                    {/* Duplication pour animation infinie */}
                    <LogoRow />
                </Box>
            </Box>
        </Box>
    );
};

export default Sponsors
