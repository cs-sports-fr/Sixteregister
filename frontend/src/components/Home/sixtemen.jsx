import React from 'react';
import { Box, Typography } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import { sixte, fonts, rule } from '../../themes/sixte';
import SectionHeading, { Accent } from '../vitrine/SectionHeading';


// Carte d'un·e responsable : photo encadrée, puis nom, rôle et mail (toujours visible, aussi sur mobile)
const PersonCard = ({ name, role, imageSrc, mail }) => {
  return (
    <Box
      sx={{
        width: { xs: '100%', sm: '26rem' },
        border: rule,
        backgroundColor: sixte.white,
      }}
    >
      <Box sx={{ height: '22rem', overflow: 'hidden', borderBottom: rule, backgroundColor: sixte.sand }}>
        <Box
          component="img"
          src={imageSrc}
          alt={name}
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: name === 'Felicie Tripard' ? 'center 20%' : 'center 40%',
            display: 'block',
          }}
        />
      </Box>

      <Box sx={{ padding: '1.25rem 1.5rem', textAlign: 'left' }}>
        <Typography
          sx={{
            fontFamily: fonts.body,
            textTransform: 'uppercase',
            color: sixte.pink,
            fontWeight: 700,
            fontSize: '0.85rem',
            letterSpacing: '0.16em',
            mb: '0.25rem',
          }}
        >
          {role}
        </Typography>
        <Typography
          variant="h5"
          sx={{
            color: sixte.ink,
            textTransform: 'uppercase',
            fontWeight: 900,
            fontSize: '2rem',
            lineHeight: 1,
            mb: '1rem',
          }}
        >
          {name}
        </Typography>
        <Box
          component="a"
          href={`mailto:${mail}`}
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: sixte.blue,
            fontWeight: 600,
            fontSize: '0.95rem',
            textDecoration: 'none',
            borderBottom: `2px solid ${sixte.blue}`,
            paddingBottom: '2px',
            transition: 'color 0.2s ease, border-color 0.2s ease',
            '&:hover': { color: sixte.pink, borderColor: sixte.pink },
            wordBreak: 'break-all',
          }}
        >
          <EmailIcon sx={{ fontSize: '1.1rem' }} />
          {mail}
        </Box>
      </Box>
    </Box>
  );
};


const Sixtemen = () => {
  const people = [
    {
      name: 'Octave Desurmont',
      role: 'Sixteman',
      imageSrc: '/images/Octave.jpg',
      mail: 'octave.desurmont@student-cs.fr'
    },
    {
      name: 'Felicie Tripard',
      role: 'Sixtewoman',
      imageSrc: '/images/Felicie.jpg',
      mail: 'felicie.tripard@student-cs.fr'
    },

  ];

  return (
    <Box id="sixtemen" sx={{
      backgroundColor: sixte.cream,
      padding: { xs: '4rem 1.25rem', md: '6rem 3rem' },
      width: '100%',
      boxSizing: 'border-box',
    }}>

      <SectionHeading kicker="L'équipe" title={<>La <Accent>SIXTEAM</Accent></>} />

      {/* Cards Container */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          justifyContent: 'center',
          alignItems: 'center',
          gap: { xs: '2rem', lg: '3rem' },
          width: '100%',
          maxWidth: '1400px',
          margin: '0 auto',
        }}
      >
        {people.map((person, index) => (
          <PersonCard
            key={index}
            name={person.name}
            role={person.role}
            imageSrc={person.imageSrc}
            mail={person.mail}
          />
        ))}
      </Box>
    </Box>
  );
};

export default Sixtemen;
