import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText
} from "@mui/material";
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { sixte, fonts } from '../../themes/sixte';

const styles = {
  // Lien du menu : un trait rose se dessine de gauche à droite au survol
  title: {
    color: sixte.cream,
    fontFamily: fonts.body,
    fontSize: '0.9rem',
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '0.12em',
    cursor: 'pointer',
    textDecoration: 'none',
    position: 'relative',
    padding: '0.4rem 0',
    "&::after": {
      content: '""',
      position: 'absolute',
      bottom: 0,
      left: 0,
      width: '100%',
      height: '3px',
      backgroundColor: sixte.pink,
      transform: 'scaleX(0)',
      transformOrigin: 'left',
      transition: 'transform 0.25s ease',
    },
    "&:hover::after": {
      transform: 'scaleX(1)',
    },
  },
  // Boutons de la barre : coins droits, texte en capitales
  button: {
    width: 'auto',
    height: 'auto',
    fontFamily: fonts.body,
    fontWeight: 700,
    borderRadius: '2px',
    padding: '0.55rem 1.3rem',
    textTransform: 'uppercase',
    fontSize: '0.85rem',
    letterSpacing: '0.1em',
    boxShadow: 'none',
    transition: 'background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease',
  },
  drawerItem: {
    fontFamily: fonts.display,
    fontWeight: 900,
    fontSize: '2.2rem',
    textTransform: 'uppercase',
    color: sixte.ink,
    lineHeight: 1.1,
  },
};

const NavbarVitrine = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navigation = [
    { label: 'Infos Pratiques', href: '/infos' },
    { label: 'Résultat du tournoi', href: '/resultats' },
    { label: 'Galerie Photos', href: '/galerie' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDrawer = (open) => (event) => {
    if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
      return;
    }
    setDrawerOpen(open);
  };

  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 20,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: scrolled
          ? { xs: '0.4rem 1rem', md: '0.4rem 3rem' }
          : { xs: '0.8rem 1rem', md: '1rem 3rem' },
        backgroundColor: sixte.blue,
        borderBottom: `4px solid ${sixte.pink}`,
        transition: 'padding 0.25s ease',
      }}
    >
      {/* Logo */}
      <Box>
        <a href="/">
          <img
            src="/images/logo_sixte252.PNG"
            alt="Logo"
            width={scrolled ? 45 : 62}
            height={scrolled ? 50 : 70}
            style={{
              display: 'block',
              transition: 'width 0.25s ease, height 0.25s ease'
            }}
          />
        </a>
      </Box>

      {/* Center Section: Links (Visible on lg and up) */}
      <Box
        sx={{
          display: { xs:'none',sm: 'none', md: 'none',lg:'flex' }, // Hidden on small screens
          gap: '2.5rem',
          flexGrow: 1,
          justifyContent: 'center',
        }}
      >
        {navigation.map((link) => (
          <Typography
            key={link.label}
            sx={styles.title}
            component="a"
            href={link.href}
          >
            {link.label}
          </Typography>
        ))}
      </Box>

      {/* Buttons (Visible on lg and up) */}
      <Box
        sx={{
          display: {xs:'none',sm: 'none', md: 'none',lg:'flex' },
          gap: '0.75rem',
        }}
      >
        <Button
          variant="outlined"
          href='/login'
          sx={{
            ...styles.button,
            border: `2px solid ${sixte.cream}`,
            backgroundColor: 'transparent',
            color: sixte.cream,
            ":hover": {
              backgroundColor: sixte.cream,
              color: sixte.blue,
              border: `2px solid ${sixte.cream}`,
            },
          }}
        >
          SE CONNECTER
        </Button>
        <Button
          variant="outlined"
          href='/register'
          sx={{
            ...styles.button,
            border: `2px solid ${sixte.pink}`,
            backgroundColor: sixte.pink,
            color: sixte.white,
            ":hover": {
              backgroundColor: sixte.pinkDeep,
              border: `2px solid ${sixte.pinkDeep}`,
            },
          }}
        >
          S&apos;INSCRIRE
        </Button>
      </Box>

      {/* Hamburger Icon (Visible below lg) */}
      <Box
        sx={{
          display: { xs: 'flex', md: 'flex',lg:'none' }, // Hidden on lg and up
          alignItems: 'center',
        }}
      >
        <IconButton
          onClick={toggleDrawer(true)}
          aria-label="Ouvrir le menu"
        >
          <MenuIcon sx={{ color: sixte.cream, fontSize:'2.5rem' }}/>
        </IconButton>
      </Box>

      {/* Drawer for Mobile Navigation */}
      <Drawer
        anchor='right'
        open={drawerOpen}
        onClose={toggleDrawer(false)}
        PaperProps={{ sx: { backgroundColor: sixte.cream, borderLeft: `6px solid ${sixte.pink}` } }}
      >
        <Box
          sx={{ width: { xs: '85vw', sm: 400 } }}
          role="presentation"
          onClick={toggleDrawer(false)}
          onKeyDown={toggleDrawer(false)}
        >
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'flex-end',
              padding: '1rem',
            }}
          >
            <IconButton onClick={toggleDrawer(false)} aria-label="Fermer le menu">
              <CloseIcon sx={{ color: sixte.ink, fontSize: '2rem' }} />
            </IconButton>
          </Box>
          <List sx={{ px: '1rem' }}>
            {navigation.map((link) => (
              <ListItem key={link.label} disablePadding sx={{ borderBottom: `2px solid ${sixte.ink}` }}>
                <ListItemButton
                  component="a"
                  href={link.href}
                  sx={{ py: '1rem', '&:hover': { backgroundColor: sixte.sand } }}
                >
                  <ListItemText
                    primary={
                      <Typography sx={styles.drawerItem}>
                        {link.label}
                      </Typography>
                    }
                  />
                </ListItemButton>
              </ListItem>
            ))}
            <ListItem disablePadding sx={{ borderBottom: `2px solid ${sixte.ink}` }}>
              <ListItemButton
                component="a"
                href='/login'
                sx={{ py: '1rem', '&:hover': { backgroundColor: sixte.sand } }}
              >
                <ListItemText
                  primary={
                    <Typography sx={{ ...styles.drawerItem, color: sixte.blue }}>
                      Se connecter
                    </Typography>
                  }
                />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton
                component="a"
                href='/register'
                sx={{ py: '1rem', mt: '1rem', backgroundColor: sixte.pink, '&:hover': { backgroundColor: sixte.pinkDeep } }}
              >
                <ListItemText
                  primary={
                    <Typography sx={{ ...styles.drawerItem, color: sixte.white }}>
                      S'inscrire
                    </Typography>
                  }
                />
              </ListItemButton>
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </Box>
  );
};

export default NavbarVitrine;
