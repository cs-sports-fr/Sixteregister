import React, { useState, useEffect } from 'react';
import { Box, Typography, IconButton } from '@mui/material';
import { ArrowBack, ArrowForward } from '@mui/icons-material';
import { sixte, fonts } from '../../themes/sixte';

const ScrollingImages = () => {
  // Images for the carousel with associated text
  const slides = [
    {
      image: '/images/equipe_etoile.jpg',
      title: 'Samedi 6 Février 2027',
      subtitle: 'TOURNOI DE FOOTBALL À 7',
    },
    {
      image: '/images/entree.jpg',
      title: 'Vivez l\'expérience Clairefontaine',
      subtitle: 'JOUEZ LÀ OÙ LES LÉGENDES SE SONT ENTRAÎNÉES',
    },
    {
      image: '/images/jeu 1.jpg',
      title: 'Affrontez les meilleures écoles',
      subtitle: 'UNE COMPÉTITION INTENSE ET CONVIVIALE',
    },
    {
      image: '/images/coupe.jpg',
      title: 'Des souvenirs inoubliables',
      subtitle: 'REJOIGNEZ L\'AVENTURE DU SIXTE 2027',
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-scroll every 5 seconds (le minuteur repart à zéro à chaque changement de diapo)
  useEffect(() => {
    const timeout = setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex === slides.length - 1 ? 0 : prevIndex + 1));
    }, 5000);

    return () => clearTimeout(timeout);
  }, [currentIndex, slides.length]);

  // Handlers for navigation
  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? slides.length - 1 : prevIndex - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex === slides.length - 1 ? 0 : prevIndex + 1));
  };

  const arrowSx = {
    width: '3rem',
    height: '3rem',
    borderRadius: '2px',
    border: `2px solid ${sixte.cream}`,
    color: sixte.cream,
    transition: 'background-color 0.2s ease, color 0.2s ease',
    '&:hover': { backgroundColor: sixte.cream, color: sixte.ink },
  };

  return (
    <Box
      sx={{
        position: 'relative',
        height: { xs: '92vh', md: '100vh' },
        minHeight: '560px',
        overflow: 'hidden',
        backgroundColor: sixte.ink,
      }}
    >
      {/* Images : toutes superposées, seule l'active est visible (fondu enchaîné) */}
      {slides.map((slide, index) => (
        <Box
          key={slide.image}
          component="img"
          src={slide.image}
          alt=""
          sx={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 50%',
            // Pour revenir à l'effet bleu (« duotone ») : remettre la ligne ci-dessous et le calque bleu plus bas
            // filter: 'grayscale(1) contrast(1.05) brightness(1.5)',
            opacity: index === currentIndex ? 1 : 0,
            transition: 'opacity 0.9s ease',
          }}
        />
      ))}

      {/* Calque bleu en mode « multiply » : teinte les photos aux couleurs du Sixte (désactivé pour l'instant) */}
      {/* <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundColor: sixte.blue,
          mixBlendMode: 'multiply',
          opacity: 0.8, // intensité du filtre bleu : plus la valeur est basse, plus la photo est claire
        }}
      /> */}
      {/* Assombrit le bas de l'image pour que le texte reste lisible */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: `linear-gradient(to top, ${sixte.ink} 0%, rgba(20, 32, 58, 0) 45%)`,
          opacity: 0.55,
        }}
      />

      {/* Texte de la diapo */}
      <Box
        sx={{
          position: 'absolute',
          left: { xs: '1.25rem', md: '3rem' },
          right: { xs: '1.25rem', md: '3rem' },
          bottom: { xs: '13rem', md: '10rem' },
          maxWidth: '1100px',
          color: sixte.cream,
        }}
      >
        <Box
          key={currentIndex} // change à chaque diapo, ce qui relance l'animation d'apparition
          sx={{
            animation: 'heroIn 0.6s ease-out',
            '@keyframes heroIn': {
              '0%': { opacity: 0, transform: 'translateY(16px)' },
              '100%': { opacity: 1, transform: 'translateY(0)' },
            },
          }}
        >
          <Typography
            sx={{
              display: 'inline-block',
              fontFamily: fonts.body,
              fontWeight: 700,
              fontSize: { xs: '0.85rem', md: '1rem' },
              textTransform: 'uppercase',
              letterSpacing: '0.18em',
              color: sixte.white,
              backgroundColor: sixte.pink,
              padding: '0.35rem 0.75rem',
              mb: '1rem',
            }}
          >
            {slides[currentIndex].title}
          </Typography>
          <Typography
            variant="h1"
            sx={{
              fontFamily: fonts.display,
              fontWeight: 900,
              fontSize: { xs: '3rem', sm: '4.5rem', md: '6.5rem', lg: '7.5rem' },
              lineHeight: 0.9,
              color: sixte.cream,
              textTransform: 'uppercase',
              textWrap: 'balance', // répartit les mots sur les lignes pour éviter un mot seul à la fin
              textShadow: '0 2px 12px rgba(20, 32, 58, 0.55)', // ombre discrète pour rester lisible sur les photos claires
            }}
          >
            {slides[currentIndex].subtitle}
          </Typography>
        </Box>
      </Box>

      {/* Encart date d'ouverture des inscriptions */}
      <Box
        sx={{
          position: 'absolute',
          right: { xs: '1.25rem', md: '3rem' },
          bottom: { xs: '5.5rem', md: '2.5rem' },
          left: { xs: '1.25rem', md: 'auto' },
          backgroundColor: sixte.cream,
          color: sixte.ink,
          borderLeft: `8px solid ${sixte.pink}`,
          padding: { xs: '1rem 1.25rem', md: '1.25rem 1.75rem' },
        }}
      >
        <Typography
          sx={{
            fontFamily: fonts.body,
            color: sixte.inkSoft,
            fontSize: { xs: '0.8rem', md: '0.9rem' },
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.14em',
          }}
        >
          Ouverture des inscriptions le
        </Typography>
        <Typography
          sx={{
            fontFamily: fonts.display,
            color: sixte.blue,
            fontSize: { xs: '2rem', md: '2.8rem' },
            fontWeight: 900,
            lineHeight: 1,
          }}
        >
          14 DÉCEMBRE 2026
        </Typography>
      </Box>

      {/* Navigation : flèches + barres de progression cliquables */}
      <Box
        sx={{
          position: 'absolute',
          left: { xs: '1.25rem', md: '3rem' },
          bottom: { xs: '1.5rem', md: '2.5rem' },
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
        }}
      >
        <IconButton onClick={handlePrev} sx={arrowSx} aria-label="Diapo précédente">
          <ArrowBack />
        </IconButton>
        <IconButton onClick={handleNext} sx={arrowSx} aria-label="Diapo suivante">
          <ArrowForward />
        </IconButton>
        <Box sx={{ display: 'flex', gap: '0.4rem', ml: '0.75rem' }}>
          {slides.map((slide, index) => (
            <Box
              key={slide.image}
              onClick={() => setCurrentIndex(index)}
              sx={{
                width: { xs: '1.5rem', md: '2.5rem' },
                height: '4px',
                cursor: 'pointer',
                backgroundColor: index === currentIndex ? sixte.pink : 'rgba(243, 240, 233, 0.4)',
                transition: 'background-color 0.3s ease',
              }}
            />
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default ScrollingImages;
