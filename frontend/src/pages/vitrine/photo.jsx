import { Box, Typography } from "@mui/material";
import LayoutUnauthenticated from "../../components/layouts/LayoutUnauthenticated";
import Footer from "../../components/footer/footer";
import { sixte, fonts, rule } from "../../themes/sixte";
import SectionHeading, { Accent } from "../../components/vitrine/SectionHeading";

const Photo = () => {
    const isDarkMode = false;

    const photos = [
        { src: "/images/Background.jpg", alt: "Photo Sixte Background" },
        { src: "/images/compressed-20250308-100934-3374-Maxime-Monel.jpg", alt: "Photo Sixte 1" },
        { src: "/images/compressed-20250308-171323-4842-Maxime-Monel.jpg", alt: "Photo Sixte 6" },

        // { src: "/images/compressed-20250308-111737-3631-Maxime-Monel.jpg", alt: "Photo Sixte 2" },
        { src: "/images/compressed-20250308-130523-3739-Maxime-Monel.jpg", alt: "Photo Sixte 3" },
        { src: "/images/compressed-20250308-165013-4687-Maxime-Monel.jpg", alt: "Photo Sixte 5" },
        { src: "/images/compressed-20250308-131838-3864-Maxime-Monel.jpg", alt: "Photo Sixte 4" },

    ];

    return (
        <LayoutUnauthenticated isDarkMode={isDarkMode}>
            <Box sx={{ backgroundColor: sixte.cream, minHeight: '100vh' }}>
                <Box sx={{ maxWidth: '1400px', margin: '0 auto', padding: { xs: '9rem 1.25rem 4rem', md: '11rem 3rem 5rem' } }}>
                    <SectionHeading align="left" kicker="Galerie" title={<>Photos du <Accent>SIXTE</Accent></>} />

                    {/* Photos Grid : la première photo prend toute la largeur (et la dernière aussi s'il en reste une seule sur sa ligne) */}
                    <Box
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
                            gap: { xs: '0.75rem', md: '1rem' },
                        }}
                    >
                        {photos.map((photo, index) => {
                            const wide = index === 0 || (index === photos.length - 1 && photos.length % 2 === 0);
                            return (
                            <Box
                                key={index}
                                sx={{
                                    overflow: 'hidden',
                                    border: rule,
                                    gridColumn: { sm: wide ? 'span 2' : 'auto' },
                                    aspectRatio: { xs: '4/3', sm: wide ? '21/9' : '4/3' },
                                    backgroundColor: sixte.sand,
                                    '&:hover img': {
                                        transform: 'scale(1.04)',
                                    },
                                }}
                            >
                                <Box
                                    component="img"
                                    src={photo.src}
                                    alt={photo.alt}
                                    sx={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                        display: 'block',
                                        transition: 'transform 0.5s ease',
                                    }}
                                />
                            </Box>
                            );
                        })}
                    </Box>

                    {/* Pics Section */}
                    <Box
                        sx={{
                            mt: { xs: '3rem', md: '5rem' },
                            display: 'flex',
                            flexDirection: { xs: 'column', md: 'row' },
                            alignItems: { xs: 'flex-start', md: 'center' },
                            justifyContent: 'space-between',
                            gap: '2rem',
                            borderTop: rule,
                            paddingTop: '2.5rem',
                        }}
                    >
                        <Box>
                            <Typography
                                sx={{
                                    color: sixte.ink,
                                    fontSize: { xs: '1rem', md: '1.2rem' },
                                    lineHeight: 1.7,
                                }}
                            >
                                Merci à{' '}
                                <Box component="span" sx={{ color: sixte.pink, fontWeight: 800 }}>
                                    Pics
                                </Box>
                                {' '}pour les magnifiques photos !
                            </Typography>
                            <Typography
                                sx={{
                                    fontFamily: fonts.display,
                                    color: sixte.ink,
                                    fontSize: { xs: '1.6rem', md: '2.2rem' },
                                    fontWeight: 900,
                                    textTransform: 'uppercase',
                                    lineHeight: 1,
                                    mt: '0.5rem',
                                }}
                            >
                                Retrouvez la galerie complète sur leur site :
                            </Typography>
                        </Box>

                        <Box
                            component="a"
                            href="https://galerie.pics/galerie/sixte-2026"
                            target="_blank"
                            rel="noopener noreferrer"
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '1.25rem',
                                padding: '1rem 1.5rem',
                                backgroundColor: sixte.white,
                                border: rule,
                                textDecoration: 'none',
                                flexShrink: 0,
                                transition: 'background-color 0.2s ease',
                                '&:hover': { backgroundColor: sixte.sand },
                                '&:hover .pics-cta': { color: sixte.pink },
                            }}
                        >
                            <Box
                                component="img"
                                src="/images/Logopics.png"
                                alt="Pics Logo"
                                sx={{
                                    width: { xs: '5rem', md: '6rem' },
                                    height: 'auto',
                                    objectFit: 'contain',
                                }}
                            />
                            <Typography
                                className="pics-cta"
                                sx={{
                                    color: sixte.blue,
                                    fontWeight: 700,
                                    fontSize: { xs: '0.9rem', md: '1rem' },
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.1em',
                                    transition: 'color 0.2s ease',
                                }}
                            >
                                Cliquez pour voir toutes les photos →
                            </Typography>
                        </Box>
                    </Box>
                </Box>

                <Footer/>

            </Box>
        </LayoutUnauthenticated>
    );
};

export default Photo;
