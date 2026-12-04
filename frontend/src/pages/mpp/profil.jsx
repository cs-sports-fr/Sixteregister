import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Avatar, Paper, Chip, Button } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

const Profil = () => {
  const navigate = useNavigate();

  // Données utilisateur (à remplacer par les données réelles de l'API)
  const user = {
    name: 'Alexandre D.',
    memberSince: 2023,
    avatar: 'https://via.placeholder.com/120',
    credits: 500,
  };

  const stats = {
    ranking: '6ème',
    points: 1100,
    credits: 500,
  };

  const matches = [
    {
      id: 1,
      type: 'Tournoi Féminin',
      date: 'Demain, 21:00',
      team1: { name: 'France', code: 'FR', flag: '🇫🇷' },
      team2: { name: 'Brésil', code: 'BR', flag: '🇧🇷' },
      prediction: 'Victoire France (2-1)',
      points: 50,
    },
    {
      id: 2,
      type: 'Tournoi Masculin',
      date: 'Samedi, 18:00',
      team1: { name: 'France', code: 'FR', flag: '🇫🇷' },
      team2: { name: 'Espagne', code: 'ES', flag: '🇪🇸' },
      prediction: 'Match nul (1-1)',
      points: 30,
    },
  ];

  return (
    <Box sx={{ maxWidth: 500, margin: '0 auto', minHeight: '100vh', bgcolor: '#f9f9f9', pb: 10 }}>
      {/* Header */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '16px 20px',
          bgcolor: 'white',
          borderBottom: '1px solid #e0e0e0',
          position: 'sticky',
          top: 0,
          zIndex: 10,
        }}
      >
        <Typography sx={{ fontSize: 20, fontWeight: 600, color: '#1a1a1a' }}>
          Mon Profil
        </Typography>
        <Box
          sx={{
            fontSize: 18,
            fontWeight: 500,
            color: '#4CAF50',
            bgcolor: '#f0f9f7',
            padding: '4px 12px',
            borderRadius: '6px',
          }}
        >
          💳 {user.credits}
        </Box>
      </Box>

      {/* User Profile Section */}
      <Box
        sx={{
          bgcolor: 'white',
          padding: '32px 20px',
          textAlign: 'center',
          borderBottom: '1px solid #e0e0e0',
        }}
      >
        <Avatar
          src={user.avatar}
          alt={user.name}
          sx={{
            width: 120,
            height: 120,
            margin: '0 auto 16px',
            border: '3px solid #e0e0e0',
          }}
        />
        <Typography sx={{ fontSize: 28, fontWeight: 600, color: '#1a1a1a', mb: 1 }}>
          {user.name}
        </Typography>
        <Typography sx={{ fontSize: 14, color: '#999' }}>
          Membre depuis {user.memberSince}
        </Typography>
      </Box>

      {/* Stats Section */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-around',
          gap: 1.5,
          padding: '20px',
          bgcolor: 'white',
          borderBottom: '1px solid #e0e0e0',
        }}
      >
        {[
          { value: stats.ranking, label: 'Classement' },
          { value: stats.points, label: 'Points' },
          { value: stats.credits, label: 'Crédits' },
        ].map((stat, index) => (
          <Box
            key={index}
            sx={{
              flex: 1,
              bgcolor: '#e8f5e9',
              borderRadius: '12px',
              padding: '16px',
              textAlign: 'center',
            }}
          >
            <Typography sx={{ fontSize: 24, fontWeight: 700, color: '#1a1a1a', mb: 0.5 }}>
              {stat.value}
            </Typography>
            <Typography sx={{ fontSize: 12, color: '#999', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              {stat.label}
            </Typography>
          </Box>
        ))}
      </Box>

      {/* Paris en cours Section */}
      <Box sx={{ padding: '20px' }}>
        <Typography sx={{ fontSize: 18, fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
          Paris en cours
        </Typography>

        {matches.map((match) => (
          <Paper
            key={match.id}
            sx={{
              bgcolor: 'white',
              borderRadius: '12px',
              padding: '16px',
              marginBottom: '16px',
              border: '1px solid #e0e0e0',
            }}
          >
            {/* Match Header */}
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '12px',
                fontSize: 12,
                color: '#999',
              }}
            >
              <Typography sx={{ fontWeight: 500, color: '#666', fontSize: 12 }}>
                {match.type}
              </Typography>
              <Typography sx={{ fontSize: 12, color: '#999' }}>
                {match.date}
              </Typography>
            </Box>

            {/* Teams Container */}
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 2,
                padding: '12px 0',
              }}
            >
              {/* Team 1 */}
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.75, flex: 1 }}>
                <Typography sx={{ fontSize: 32 }}>{match.team1.flag}</Typography>
                <Typography sx={{ fontSize: 14, fontWeight: 600, color: '#1a1a1a' }}>
                  {match.team1.code}
                </Typography>
                <Typography sx={{ fontSize: 12, color: '#666' }}>
                  {match.team1.name}
                </Typography>
              </Box>

              {/* VS Badge */}
              <Chip
                label="vs"
                sx={{
                  fontSize: 12,
                  color: '#4CAF50',
                  bgcolor: '#e8f5e9',
                  fontWeight: 500,
                }}
              />

              {/* Team 2 */}
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.75, flex: 1 }}>
                <Typography sx={{ fontSize: 32 }}>{match.team2.flag}</Typography>
                <Typography sx={{ fontSize: 14, fontWeight: 600, color: '#1a1a1a' }}>
                  {match.team2.code}
                </Typography>
                <Typography sx={{ fontSize: 12, color: '#666' }}>
                  {match.team2.name}
                </Typography>
              </Box>
            </Box>

            {/* Prediction Container */}
            <Box
              sx={{
                bgcolor: '#e8f5e9',
                borderRadius: '8px',
                padding: '12px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <Box>
                <Typography sx={{ fontSize: 12, color: '#999', fontWeight: 500 }}>
                  Votre Pronostic
                </Typography>
                <Typography sx={{ fontSize: 14, fontWeight: 600, color: '#4CAF50', mt: 0.5 }}>
                  {match.prediction}
                </Typography>
              </Box>
              <Typography sx={{ fontSize: 14, fontWeight: 600, color: '#4CAF50' }}>
                💳 {match.points}
              </Typography>
            </Box>
          </Paper>
        ))}
      </Box>

      {/* Bottom Navigation */}
      <Box
        sx={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          maxWidth: 500,
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'center',
          bgcolor: 'white',
          borderTop: '1px solid #e0e0e0',
          height: 70,
          zIndex: 50,
        }}
      >
        {[
          { label: 'Accueil', icon: <HomeIcon />, path: '/' },
          { label: 'Matches', icon: <CalendarTodayIcon />, path: '/matches' },
          { label: 'Classement', icon: <EmojiEventsIcon />, path: '/classement' },
          { label: 'Profil', icon: <AccountCircleIcon />, path: '/profil', active: true },
        ].map((item, index) => (
          <Button
            key={index}
            onClick={() => navigate(item.path)}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 0.5,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '8px',
              color: item.active ? '#4CAF50' : '#999',
              '&:hover': {
                color: '#4CAF50',
              },
              minWidth: 50,
              textTransform: 'none',
            }}
          >
            <Box sx={{ fontSize: 24, display: 'flex', alignItems: 'center' }}>
              {item.icon}
            </Box>
            <Typography sx={{ fontSize: 11, fontWeight: 500 }}>
              {item.label}
            </Typography>
          </Button>
        ))}
      </Box>
    </Box>
  );
};

export default Profil;
