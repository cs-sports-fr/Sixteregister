import { Box, Typography, Link } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import { sixte, fonts } from '../../themes/sixte';

// Fait défiler doucement jusqu'à une section de l'accueil ; depuis une autre page, y renvoie.
const scrollToSection = (id) => (e) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
        window.location.href = `/#${id}`;
    }
};

const headingSx = {
    fontFamily: fonts.display,
    fontWeight: 900,
    fontSize: '1.6rem',
    color: sixte.cream,
    mb: '1rem',
    textTransform: 'uppercase',
};

const linkSx = {
    display: 'block',
    width: 'fit-content',
    mb: '0.5rem',
    fontSize: '1rem',
    color: 'rgba(243, 240, 233, 0.75)',
    textDecoration: 'none',
    cursor: 'pointer',
    transition: 'color 0.2s ease',
    '&:hover': { color: sixte.pink },
};

const socialSx = {
    width: '2.75rem',
    height: '2.75rem',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    border: `2px solid ${sixte.cream}`,
    color: sixte.cream,
    transition: 'background-color 0.2s ease, border-color 0.2s ease',
    '&:hover': { backgroundColor: sixte.pink, borderColor: sixte.pink },
};

const Footer = () => {
    return (
        <Box component="footer" sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, backgroundColor: sixte.ink, color: sixte.cream }}>
            <Box
                sx={{
                    flex: 3,
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
                    gap: { xs: '2rem', md: '3rem' },
                    padding: { xs: '3rem 1.25rem', md: '4rem 3rem' },
                }}
            >
                <Box>
                    <Typography sx={headingSx}>NOUS CONTACTER</Typography>
                    <Typography sx={{ color: 'rgba(243, 240, 233, 0.75)', mb: '0.75rem', lineHeight: 1.6 }}>
                        3, rue Joliot-Curie,<br/>
                        Gif-sur-Yvette, 91190
                    </Typography>
                    <Link href="mailto:felicie.tripard@student-cs.fr" sx={{ ...linkSx, wordBreak: 'break-all' }}>felicie.tripard@student-cs.fr</Link>
                    <Link href="mailto:octave.desurmont@student-cs.fr" sx={{ ...linkSx, wordBreak: 'break-all' }}>octave.desurmont@student-cs.fr</Link>
                    <Box sx={{ display: 'flex', gap: '0.75rem', mt: '1.25rem' }}>
                        <Link href="https://www.instagram.com/bds_centralesupelec/?hl=fr" sx={socialSx} aria-label="Instagram du BDS">
                            <InstagramIcon />
                        </Link>
                        <Link href="https://www.facebook.com/CentraleSupelecSports/?locale=fr_FR" sx={socialSx} aria-label="Facebook du BDS">
                            <FacebookIcon />
                        </Link>
                    </Box>
                </Box>

                <Box>
                    <Typography sx={headingSx}>LIENS</Typography>
                    <Link href="/resultats" sx={linkSx}>Résultats</Link>
                    <Link href="/galerie" sx={linkSx}>Galerie photo</Link>
                    <Link href="/partenaires" sx={linkSx}>Nos partenaires</Link>
                    <Link href="/infos" sx={linkSx}>Infos</Link>
                </Box>

                <Box>
                    <Typography sx={headingSx}>NAVIGATION RAPIDE</Typography>
                    <Link href="/#deroulement" onClick={scrollToSection('deroulement')} sx={linkSx}>Planning</Link>
                    <Link href="/#sixtemen" onClick={scrollToSection('sixtemen')} sx={linkSx}>L&apos;équipe</Link>
                    <Link href="/#video" onClick={scrollToSection('video')} sx={linkSx}>Le récap 2025</Link>
                </Box>
            </Box>

            {/* Logo du BDS sur fond rose */}
            <Box
                sx={{
                    flex: 1,
                    backgroundColor: sixte.pink,
                    display: { xs: 'none', md: 'flex' },
                    justifyContent: 'center',
                    alignItems: 'center',
                    padding: '2rem',
                }}
            >
                <img src="/images/Logo_BDS_Blanc.png" alt="logo bds" style={{ width: '55%', maxWidth: '100%' }} />
            </Box>
        </Box>
    )
};


export default Footer
