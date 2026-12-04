import React from 'react';
import { Box, Typography } from '@mui/material';
import { sixte, fonts } from '../../themes/sixte';
import SectionHeading, { Accent } from '../vitrine/SectionHeading';

const Statistics = () => {
    const stats = [
        { label: 'ÉDITION', value: '30' },
        { label: 'NOTRE EFFECTIF', value: '42' },
        { label: 'ÉQUIPES AYANT PARTICIPÉ', value: '994' },
        { label: 'PARTICIPANTS', value: '450' },
    ];

    const divider = '2px solid rgba(243, 240, 233, 0.25)';

    return (
        <Box
            sx={{
                backgroundColor: sixte.ink,
                padding: { xs: '4rem 1.25rem', md: '6rem 3rem' },
            }}
        >
            <Box sx={{ maxWidth: '1400px', margin: '0 auto' }}>
                <SectionHeading
                    tone="dark"
                    align="left"
                    title={<>Le <Accent>SIXTE</Accent> en quelques chiffres</>}
                />

                {/* Chiffres : grands nombres séparés par des filets */}
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
                        borderTop: divider,
                    }}
                >
                    {stats.map((stat, index) => (
                        <Box
                            key={index}
                            sx={{
                                padding: { xs: '1.75rem 1rem 1.75rem 0', md: '2.5rem 2rem 1rem 0' },
                                paddingLeft: { xs: index % 2 === 0 ? 0 : '1rem', md: index === 0 ? 0 : '2rem' },
                                borderLeft: { xs: index % 2 === 0 ? 'none' : divider, md: index === 0 ? 'none' : divider },
                                borderTop: { xs: index >= 2 ? divider : 'none', md: 'none' },
                            }}
                        >
                            <Typography
                                sx={{
                                    fontFamily: fonts.display,
                                    fontWeight: 900,
                                    fontSize: { xs: '4rem', md: '6rem' },
                                    lineHeight: 0.9,
                                    color: index % 2 === 0 ? sixte.cream : sixte.pink,
                                }}
                            >
                                {stat.value}
                            </Typography>
                            <Typography
                                sx={{
                                    fontFamily: fonts.body,
                                    fontWeight: 700,
                                    mt: '0.75rem',
                                    fontSize: { xs: '0.75rem', md: '0.85rem' },
                                    color: sixte.cream,
                                    letterSpacing: '0.14em',
                                    textTransform: 'uppercase',
                                }}
                            >
                                {stat.label}
                            </Typography>
                        </Box>
                    ))}
                </Box>
            </Box>
        </Box>
    )
};


export default Statistics
