import React, { useState } from 'react';
import { Box, Typography, Fade, useMediaQuery } from '@mui/material';
import LayoutUnauthenticated from "../../components/layouts/LayoutUnauthenticated";
import { sixte, fonts, rule } from "../../themes/sixte";
import SectionHeading, { Accent } from "../../components/vitrine/SectionHeading";

const ResultsPage = () => {
    const [selectedYear, setSelectedYear] = useState('2025M');
    const [isFading, setIsFading] = useState(false);

    const handleYearChange = (year) => {
        if (year !== selectedYear) {
            setIsFading(true);
            setTimeout(() => {
                setSelectedYear(year);
                setIsFading(false);
            }, 300);
        }
    };

    const resultsData = {
        "2018M": [
            { rank: "1ÈRE PLACE", team: "CENTRALE NANTES" },
            { rank: "2NDE PLACE", team: "ÉCOLE POLYTECHNIQUE" },
            { rank: "3ÈME PLACE", team: "ISEP" },
        ],
        "2018F": [
            { rank: "1ÈRE PLACE", team: "PARIS SCIENCES ET LETTRES" },
            { rank: "2NDE PLACE", team: "ENTPE" },
            { rank: "3ÈME PLACE", team: "CENTRALE NANTES" },
        ],
        "2019M": [
            { rank: "1ÈRE PLACE", team: "EFREI" },
            { rank: "2NDE PLACE", team: "HEC" },
            { rank: "3ÈME PLACE", team: "CENTRALESUPÉLEC" },
        ],
        "2019F": [
            { rank: "1ÈRE PLACE", team: "ENTPE" },
            { rank: "2NDE PLACE", team: "CENTRALESUPÉLEC" },
            { rank: "3ÈME PLACE", team: "AUDENCIA" },
        ],
        "2020M": [
            { rank: "1ÈRE PLACE", team: "CENTRALESUPÉLEC" },
            { rank: "2NDE PLACE", team: "CENTRALE NANTES" },
            { rank: "3ÈME PLACE", team: "HEI" },
        ],
        "2020F": [
            { rank: "1ÈRE PLACE", team: "STAPS NANCY" },
            { rank: "2NDE PLACE", team: "UNIVERSITÉ PSL" },
            { rank: "3ÈME PLACE", team: "BORDEAUX SA" },
        ],
        "2022M": [
            { rank: "1ÈRE PLACE", team: "MINES D'ALÈS" },
            { rank: "2NDE PLACE", team: "SUPMÉCA" },
            { rank: "3ÈME PLACE", team: "CENTRALE LILLE" },
        ],
        "2022F": [
            { rank: "1ÈRE PLACE", team: "UNIVERSITÉ PSL" },
            { rank: "2NDE PLACE", team: "CENTRALESUPÉLEC" },
            { rank: "3ÈME PLACE", team: "UBM FOOT" },
        ],
        "2023M": [
            { rank: "1ÈRE PLACE", team: "ESSEC" },
            { rank: "2NDE PLACE", team: "IMT NORD EUROPE" },
            { rank: "3ÈME PLACE", team: "PARIS XI" },
        ],
        "2023F": [
            { rank: "1ÈRE PLACE", team: "CENTRALESUPÉLEC" },
            { rank: "2NDE PLACE", team: "STAPS NANCY" },
            { rank: "3ÈME PLACE", team: "BORDEAUX MONTAIGNE" },
        ],
        "2024M": [
            { rank: "1ÈRE PLACE", team: "ESSEC" },
            { rank: "2NDE PLACE", team: "CENTRALE MARSEILLE" },
            { rank: "3ÈME PLACE", team: "PARIS XI" },
        ],
        "2024F": [
            { rank: "1ÈRE PLACE", team: "ESPCI" },
            { rank: "2NDE PLACE", team: "PÔLE LEONARD DE VINCI" },
            { rank: "3ÈME PLACE", team: "BORDEAUX MONTAIGNE" },
        ],
        "2025M": [
            { rank: "1ÈRE PLACE", team: "IFMKNF" },
            { rank: "2NDE PLACE", team: "INSA ROUEN" },
            { rank: "3ÈME PLACE", team: "MINES D'ALES" },
        ],
        "2025F": [
            { rank: "1ÈRE PLACE", team: "PÔLE LEONARD DE VINCI" },
            { rank: "2NDE PLACE", team: "AMOS LILLE" },
            { rank: "3ÈME PLACE", team: "DROIT AIX" },
        ],
    };


    const years = ['2018M', '2018F', '2019M', '2019F', '2020M', '2020F', '2022M', '2022F', '2023M', '2023F', '2024M', '2024F', '2025M', '2025F'];
    const isSmallScreen = useMediaQuery((theme) => theme.breakpoints.down('sm')); // Adjust based on your theme

    // Only display the last 4 years on small screens
    const visibleYears = isSmallScreen ? years.slice(-4) : years;

    const results = resultsData[selectedYear] || [];

    // Les trois marches du podium, dans l'ordre d'affichage (2e, 1er, 3e sur grand écran)
    const steps = [
        { place: 2, label: '2ÈME', team: results[1]?.team, height: { md: '260px' }, bg: sixte.blue, fg: sixte.cream, order: { xs: 2, md: 1 }, delay: '0.1s' },
        { place: 1, label: '1ÈRE', team: results[0]?.team, height: { md: '340px' }, bg: sixte.pink, fg: sixte.white, order: { xs: 1, md: 2 }, delay: '0s' },
        { place: 3, label: '3ÈME', team: results[2]?.team, height: { md: '200px' }, bg: sixte.ink, fg: sixte.cream, order: { xs: 3, md: 3 }, delay: '0.2s' },
    ];

    return (
        <LayoutUnauthenticated>
            <Box sx={{ minHeight: '100vh', backgroundColor: sixte.cream, padding: { xs: '9rem 1.25rem 4rem', md: '11rem 3rem 6rem' } }}>
                <Box sx={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <SectionHeading align="left" kicker="Palmarès" title={<>Résultats du <Accent>SIXTE</Accent></>} />

                    {/* Choix de l'édition : une rangée de cases, la case active est en bleu nuit */}
                    <Box
                        sx={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '0.5rem',
                            mb: { xs: '3rem', md: '4rem' },
                        }}
                    >
                        {visibleYears.map((year) => {
                            const active = selectedYear === year;
                            return (
                                <Box
                                    key={year}
                                    onClick={() => handleYearChange(year)}
                                    sx={{
                                        cursor: 'pointer',
                                        border: rule,
                                        paddingX: { xs: '0.8rem', md: '1.1rem' },
                                        paddingY: '0.5rem',
                                        backgroundColor: active ? sixte.ink : 'transparent',
                                        color: active ? sixte.cream : sixte.ink,
                                        fontFamily: fonts.display,
                                        fontWeight: 800,
                                        fontSize: { xs: '1rem', md: '1.2rem' },
                                        letterSpacing: '0.04em',
                                        transition: 'background-color 0.2s ease, color 0.2s ease',
                                        '&:hover': {
                                            backgroundColor: active ? sixte.ink : sixte.sand,
                                        },
                                    }}
                                >
                                    {year}
                                </Box>
                            );
                        })}
                    </Box>

                    {/* Podium : les marches montent depuis le sol à chaque changement d'édition */}
                    <Fade in={!isFading} timeout={300}>
                        <Box
                            key={selectedYear}
                            sx={{
                                display: 'flex',
                                flexDirection: { xs: 'column', md: 'row' },
                                alignItems: { xs: 'stretch', md: 'flex-end' },
                                gap: { xs: '1rem', md: '0.75rem' },
                                borderBottom: { md: `6px solid ${sixte.ink}` },
                                minHeight: { md: '360px' },
                            }}
                        >
                            {results.length >= 3 && steps.map((step) => (
                                <Box
                                    key={step.place}
                                    sx={{
                                        order: step.order,
                                        flex: 1,
                                        height: step.height,
                                        backgroundColor: step.bg,
                                        color: step.fg,
                                        padding: { xs: '1.5rem', md: '2rem' },
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'space-between',
                                        gap: '1.5rem',
                                        transformOrigin: 'bottom',
                                        animation: `podiumUp 0.5s ease-out ${step.delay} backwards`,
                                        '@keyframes podiumUp': {
                                            '0%': { transform: 'scaleY(0.3)', opacity: 0 },
                                            '100%': { transform: 'scaleY(1)', opacity: 1 },
                                        },
                                    }}
                                >
                                    <Typography
                                        sx={{
                                            fontFamily: fonts.display,
                                            fontWeight: 900,
                                            fontSize: step.place === 1 ? { xs: '4rem', md: '6rem' } : { xs: '3rem', md: '4.5rem' },
                                            lineHeight: 0.85,
                                            color: step.fg,
                                        }}
                                    >
                                        {step.label}
                                    </Typography>
                                    <Typography
                                        sx={{
                                            fontFamily: fonts.display,
                                            fontWeight: 800,
                                            fontSize: step.place === 1 ? { xs: '1.6rem', md: '2.2rem' } : { xs: '1.3rem', md: '1.7rem' },
                                            textTransform: 'uppercase',
                                            lineHeight: 1,
                                            color: step.fg,
                                        }}
                                    >
                                        {step.team}
                                    </Typography>
                                </Box>
                            ))}
                        </Box>
                    </Fade>
                </Box>
            </Box>
        </LayoutUnauthenticated>
    );
};

export default ResultsPage;
