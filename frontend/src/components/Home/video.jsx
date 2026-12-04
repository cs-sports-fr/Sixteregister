import React, { useRef, useEffect } from 'react';
import { Box, Typography } from '@mui/material';
import { sixte, rule } from '../../themes/sixte';
import SectionHeading, { Accent } from '../vitrine/SectionHeading';

const Video = () => {
    const videoRef = useRef(null);

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.currentTime = 2;
        }
    }, []);

    return (
        <Box
            id="video"
            sx={{
                backgroundColor: sixte.sand,
                padding: { xs: '4rem 1.25rem', md: '6rem 3rem' },
            }}
        >
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', md: 'row' },
                    alignItems: { xs: 'stretch', md: 'center' },
                    gap: { xs: '2.5rem', md: '4rem' },
                    maxWidth: '1300px',
                    margin: '0 auto',
                }}
            >
                {/* Texte */}
                <Box sx={{ flex: '1 1 0', minWidth: 0 }}>
                    <SectionHeading
                        align="left"
                        kicker="Récap Sixte 2025"
                        title={<>Le <Accent>SIXTE</Accent> ça ressemble à quoi ?</>}
                        sx={{ mb: '1.5rem' }}
                    />
                    <Typography
                        sx={{
                            fontSize: { xs: '1.05rem', md: '1.15rem' },
                            lineHeight: 1.7,
                            color: sixte.ink,
                            marginBottom: '1.5rem',
                            maxWidth: '520px',
                        }}
                    >
                        Toutes ces promesses, c&apos;est très bien, mais concrètement à quoi ressemble le SIXTE ?
                        Découvre en vidéo l&apos;ambiance et les moments forts de l&apos;édition précédente !
                    </Typography>
                    <Typography
                        sx={{
                            fontSize: '0.8rem',
                            textTransform: 'uppercase',
                            color: sixte.inkSoft,
                            letterSpacing: '0.12em',
                            lineHeight: 1.6,
                            fontWeight: 600,
                            paddingTop: '1rem',
                            borderTop: rule,
                            maxWidth: '520px',
                        }}
                    >
                        Récapitulatif du Sixte 2025 réalisé par l&apos;association Hyris de CentraleSupélec
                    </Typography>
                </Box>

                {/* Vidéo : cadre épais avec un bloc rose décalé derrière */}
                <Box sx={{ flex: '1.2 1 0', minWidth: 0, position: 'relative', mr: { xs: '10px', md: '14px' }, mb: { xs: '10px', md: '14px' } }}>
                    <Box
                        sx={{
                            position: 'absolute',
                            inset: 0,
                            transform: { xs: 'translate(10px, 10px)', md: 'translate(14px, 14px)' },
                            backgroundColor: sixte.pink,
                        }}
                    />
                    <Box sx={{ position: 'relative', border: rule, backgroundColor: 'black' }}>
                        <video
                            ref={videoRef}
                            style={{
                                width: '100%',
                                display: 'block',
                            }}
                            controls
                            playsInline
                            preload="metadata"
                            controlsList="nodownload"
                        >
                            <source src="/images/recap-sixte.mp4" type="video/mp4" />
                            Votre navigateur ne supporte pas la lecture vidéo.
                        </video>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
};

export default Video;
