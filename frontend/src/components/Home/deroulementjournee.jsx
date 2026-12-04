import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import { sixte, fonts, rule } from '../../themes/sixte';
import SectionHeading from '../vitrine/SectionHeading';

const Deroulementjournee = () => {
  // Two different sets of activities
  const sportsActivities = [
    { time: '08H00 - 11H30', title: 'Phases de poule' },
    { time: '11H30 - 13H30', title: 'Repas (Cantine de l’EDF)' },
    { time: '13H30 - 18H00', title: 'Phases finales' },
    { time: '13H30 - 18H00', title: 'Tournoi de consolante' },
  ];

  const actiActivities = [
    { time: '08H00 - 17H00', title: "Village d'acti" },
    { time: '11H30 - 13H30', title: 'Visite du vestiaire des bleus' },
    { time: '15H00 - 18H00', title: 'Visite musée des bleus' },
    { time: 'TOUTE LA JOURNEE', title: 'Photos de Clairefontaine' },

  ];

  // Make sure the initial state matches the format you are checking in your toggle.
  const [selectedCategory, setSelectedCategory] = useState('SPORT');

  // Update the logic below to use the same keys ('SPORT' and 'ACTIS')
  const activities = selectedCategory === 'SPORT' ? sportsActivities : actiActivities;

  // Bouton de l'interrupteur SPORT / ACTIS
  const tabSx = (active) => ({
    cursor: 'pointer',
    paddingX: { xs: '1.5rem', md: '2.5rem' },
    paddingY: '0.7rem',
    backgroundColor: active ? sixte.ink : 'transparent',
    color: active ? sixte.cream : sixte.ink,
    fontFamily: fonts.body,
    fontWeight: 700,
    fontSize: '0.95rem',
    letterSpacing: '0.14em',
    transition: 'background-color 0.2s ease, color 0.2s ease',
    '&:hover': {
      backgroundColor: active ? sixte.ink : sixte.sand,
    },
  });

  // Vignette illustrant chaque catégorie : passe en couleur quand la catégorie est active
  const thumbSx = (active) => ({
    display: { xs: 'none', sm: 'block' },
    width: { xs: '64px', md: '88px' },
    height: { xs: '64px', md: '88px' },
    objectFit: 'cover',
    border: rule,
    filter: active ? 'none' : 'grayscale(1)',
    opacity: active ? 1 : 0.6,
    transition: 'filter 0.3s ease, opacity 0.3s ease',
  });

  return (
    <Box id="deroulement" sx={{ backgroundColor: sixte.sand, padding: { xs: '4rem 1.25rem', md: '6rem 3rem' } }}>
      <Box sx={{ maxWidth: '1100px', margin: '0 auto' }}>
        <SectionHeading kicker="Déroulement de la journée" title="Quelles activités puis-je faire ?" />

        {/* Toggle Section with Images */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: { xs: '1rem', md: '2rem' },
            marginBottom: '3rem',
          }}
        >
          {/* Left Image - Frappe */}
          <Box
            component="img"
            src="/images/frappe.PNG"
            alt="Sport"
            sx={{ ...thumbSx(selectedCategory === 'SPORT'), objectPosition: '35% 90%' }}
          />

          <Box sx={{ display: 'flex', border: rule, backgroundColor: sixte.cream }}>
            {/* SPORT Button */}
            <Box onClick={() => setSelectedCategory('SPORT')} sx={tabSx(selectedCategory === 'SPORT')}>
              SPORT
            </Box>
            {/* ACTIS Button */}
            <Box onClick={() => setSelectedCategory('ACTIS')} sx={{ ...tabSx(selectedCategory === 'ACTIS'), borderLeft: rule }}>
              ACTIS
            </Box>
          </Box>

          {/* Right Image - Red Bull */}
          <Box
            component="img"
            src="/images/redbull.PNG"
            alt="Activités"
            sx={thumbSx(selectedCategory === 'ACTIS')}
          />
        </Box>

        {/* Programme : une ligne par activité, horaire à gauche et activité à droite */}
        <Box key={selectedCategory} sx={{ borderTop: rule }}>
          {activities.map((activity, index) => (
            <Box
              key={index}
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: { xs: 'flex-start', sm: 'baseline' },
                gap: { xs: '0.25rem', sm: '2rem' },
                padding: { xs: '1.25rem 0', md: '1.5rem 0.5rem' },
                borderBottom: rule,
                // Les lignes apparaissent l'une après l'autre quand on change de catégorie
                animation: `rowIn 0.4s ease-out ${index * 0.06}s backwards`,
                '@keyframes rowIn': {
                  '0%': { opacity: 0, transform: 'translateX(-12px)' },
                  '100%': { opacity: 1, transform: 'translateX(0)' },
                },
              }}
            >
              <Typography
                sx={{
                  fontFamily: fonts.display,
                  fontWeight: 800,
                  fontSize: { xs: '1.3rem', md: '1.6rem' },
                  color: sixte.blue,
                  minWidth: { sm: '13rem' },
                  letterSpacing: '0.02em',
                }}
              >
                {activity.time}
              </Typography>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 900,
                  color: sixte.ink,
                  fontSize: { xs: '1.7rem', md: '2.2rem' },
                  lineHeight: 1,
                  textTransform: 'uppercase',
                }}
              >
                {activity.title}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default Deroulementjournee;
