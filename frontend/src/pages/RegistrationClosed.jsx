import { Box, Button, Typography } from "@mui/material";
import LayoutAuthenticated from "../components/layouts/LayoutAuthenticated";
import { sixte, fonts } from "../themes/sixte";

// Page affichée à la place du formulaire d'inscription quand l'interrupteur
// « Inscription ouverte » est éteint dans le tableau de bord super-admin.
const RegistrationClosed = () => {
    const isDarkMode = false;

    return (
        <LayoutAuthenticated isDarkMode={isDarkMode}>
            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, minHeight: '100vh' }}>
                {/* Texte */}
                <Box
                    sx={{
                        flex: 1,
                        backgroundColor: sixte.ink,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        padding: { xs: '9rem 1.5rem 4rem', md: '4rem 5rem' },
                    }}
                >
                    <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', mb: '1rem' }}>
                        <Box sx={{ width: '2rem', height: '3px', backgroundColor: sixte.pink }} />
                        <Typography
                            sx={{
                                fontFamily: fonts.body,
                                fontWeight: 700,
                                fontSize: '0.9rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.18em',
                                color: sixte.cream,
                            }}
                        >
                            Inscriptions fermées !
                        </Typography>
                    </Box>
                    <Typography
                        variant="h3"
                        sx={{
                            fontFamily: fonts.display,
                            fontWeight: 900,
                            fontSize: { xs: '3rem', md: '4.5rem' },
                            lineHeight: 0.95,
                            textTransform: 'uppercase',
                            color: sixte.cream,
                            mb: '2.5rem',
                        }}
                    >
                        Les inscriptions ouvrent le{' '}
                        <Box component="span" sx={{ color: sixte.pink }}>14 décembre</Box> !
                    </Typography>
                    <Button
                        href="/"
                        sx={{
                            width: 'fit-content',
                            height: 'auto',
                            padding: '0.8rem 2rem',
                            backgroundColor: sixte.pink,
                            color: sixte.white,
                            borderRadius: '2px',
                            fontWeight: 700,
                            textTransform: 'uppercase',
                            letterSpacing: '0.12em',
                            '&:hover': { backgroundColor: sixte.pinkDeep },
                        }}
                    >
                        Retour au site
                    </Button>
                </Box>

                {/* Photo */}
                <Box
                    sx={{
                        flex: 1,
                        minHeight: { xs: '40vh', md: 'auto' },
                        backgroundImage: 'url(/images/stade.jpg)',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                    }}
                />
            </Box>
        </LayoutAuthenticated>
    );
};

export default RegistrationClosed;
