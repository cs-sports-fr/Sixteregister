import React from 'react';
import { Box, Typography } from '@mui/material';
import { Group } from '@mui/icons-material';
import DirectionsRunIcon from '@mui/icons-material/DirectionsRun';
import RoomIcon from '@mui/icons-material/MeetingRoom';
import { sixte, fonts, rule } from '../../themes/sixte';
import SectionHeading, { Accent } from '../vitrine/SectionHeading';

const iconSx = { fontSize: '2.2rem', color: sixte.blue };

const cardData = [
    {
        icon: <Group sx={iconSx} />,
        title: 'DES ÉQUIPES DE TOUTE LA FRANCE',
        text: '32 équipes masculines et 12 équipes féminines !',
    },
    {
        icon: <DirectionsRunIcon sx={iconSx} />,
        title: 'UN CADRE INCROYABLE',
        text: 'Pouvoir jouer sur les pelouses qu’ont foulé l’équipe de France : que rêver de mieux ?',
    },
    {
        icon: <RoomIcon sx={iconSx} />,
        title: 'UNE VISITE DE CLAIREFONTAINE',
        text: 'Pour satisfaire ta passion jusqu’au bout, tu pourras visiter le musée des Bleus et leur vestiaire !',
    },
];

// Une colonne : grand numéro, icône, titre et texte. Au survol, le fond passe au sable.
const Card = ({ index, icon, title, text }) => (
    <Box
        sx={{
            flex: 1,
            padding: { xs: '2rem 0', lg: '2.5rem 2rem' },
            borderTop: { xs: index === 0 ? 'none' : rule, lg: 'none' },
            borderLeft: { xs: 'none', lg: index === 0 ? 'none' : rule },
            transition: 'background-color 0.2s ease',
            '&:hover': { backgroundColor: { lg: sixte.sand } },
        }}
    >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: '1.25rem' }}>
            <Typography
                sx={{
                    fontFamily: fonts.display,
                    fontWeight: 900,
                    fontSize: '3.5rem',
                    lineHeight: 1,
                    color: sixte.pink,
                }}
            >
                {String(index + 1).padStart(2, '0')}
            </Typography>
            {icon}
        </Box>
        <Typography
            variant="h5"
            sx={{
                fontWeight: 900,
                marginBottom: '0.75rem',
                color: sixte.ink,
                fontSize: { xs: '1.6rem', md: '1.8rem' },
                lineHeight: 1,
            }}
        >
            {title}
        </Typography>
        <Typography sx={{
            color: sixte.inkSoft,
            fontSize: '1.05rem',
            lineHeight: 1.6,
        }}>
            {text}
        </Typography>
    </Box>
);

const IconsInscription = () => {
    return (
        <Box sx={{ backgroundColor: sixte.cream }}>
            <Box
                sx={{
                    padding: { xs: '4rem 1.25rem', md: '6rem 3rem' },
                    maxWidth: '1400px',
                    margin: '0 auto',
                }}
            >
                <SectionHeading
                    kicker="Présentation"
                    align="left"
                    title={<>Pourquoi venir au <Accent>SIXTE</Accent> ?</>}
                />
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: { xs: 'column', lg: 'row' },
                        borderTop: rule,
                        borderBottom: rule,
                    }}
                >
                    {cardData.map((card, index) => (
                        <Card key={index} index={index} icon={card.icon} title={card.title} text={card.text} />
                    ))}
                </Box>
            </Box>

            {/* Section Date d'Inscription : bandeau bleu pleine largeur */}
            <Box
                sx={{
                    backgroundColor: sixte.blue,
                    color: sixte.cream,
                    padding: { xs: '3rem 1.25rem', md: '4rem 3rem' },
                }}
            >
                <Box
                    sx={{
                        maxWidth: '1400px',
                        margin: '0 auto',
                        display: 'flex',
                        flexDirection: { xs: 'column', md: 'row' },
                        alignItems: { xs: 'flex-start', md: 'flex-end' },
                        justifyContent: 'space-between',
                        gap: '2rem',
                    }}
                >
                    <Typography
                        variant="h4"
                        sx={{
                            fontWeight: 800,
                            fontSize: { xs: '1.6rem', md: '2.2rem' },
                            lineHeight: 1.05,
                            color: sixte.cream,
                            textTransform: 'uppercase',
                            maxWidth: '620px',
                        }}
                    >
                        Pour ne pas rater ça, tout se joue lors de l&apos;ouverture des inscriptions
                    </Typography>

                    <Box sx={{ textAlign: { xs: 'left', md: 'right' } }}>
                        <Typography
                            sx={{
                                color: sixte.cream,
                                fontSize: { xs: '0.85rem', md: '0.95rem' },
                                fontWeight: 700,
                                textTransform: 'uppercase',
                                letterSpacing: '0.16em',
                                mb: '0.25rem',
                            }}
                        >
                            Ouverture des inscriptions le
                        </Typography>
                        <Typography
                            sx={{
                                fontFamily: fonts.display,
                                color: sixte.white,
                                fontSize: { xs: '3rem', md: '4.5rem' },
                                fontWeight: 900,
                                lineHeight: 0.95,
                            }}
                        >
                            14 DÉCEMBRE 2026
                        </Typography>
                        <Box sx={{ height: '6px', backgroundColor: sixte.pink, mt: '0.5rem' }} />
                    </Box>
                </Box>

                {/* Section "Inscription" - Commented for later (nécessite d'importer Button depuis @mui/material) */}
                {/* <Box sx={{ maxWidth: '1400px', margin: '2.5rem auto 0' }}>
                    <Typography
                        variant="h4"
                        sx={{
                            marginBottom: '1.5rem',
                            fontWeight: 900,
                            fontSize: { xs: '1.6rem', sm: '2.4rem' },
                            color: sixte.cream,
                            textTransform: 'uppercase',
                        }}
                    >
                        Qu&apos;attends-tu pour t&apos;inscrire ?
                    </Typography>
                    <Button
                        href="/register"
                        sx={{
                            width: 'auto',
                            height: 'auto',
                            backgroundColor: sixte.pink,
                            color: sixte.white,
                            fontWeight: 700,
                            borderRadius: '2px',
                            padding: '1rem 2.5rem',
                            fontSize: '1.05rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.12em',
                            ':hover': { backgroundColor: sixte.pinkDeep },
                        }}
                    >
                        S&apos;inscrire
                    </Button>
                </Box> */}
            </Box>
        </Box>
    );
};

export default IconsInscription;
