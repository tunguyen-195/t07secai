import React from 'react';
import { Link } from 'react-router-dom';
import logoT07 from '@app/assets/logo.png';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

const LogoWrapper = styled(Box)(({ theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  padding: theme.spacing(1, 2),
}));

const LogoText = styled(Typography)(({ theme }) => ({
  fontFamily: '"Inter", sans-serif',
  fontWeight: 700,
  fontSize: '1.1rem',
  color: theme.palette.text.primary,
  letterSpacing: '0.02em',
  marginLeft: theme.spacing(1),
}));

const LogoIcon = styled('img')({
  width: '32px',
  height: 'auto',
});

export default function Logo() {
  return (
    <Link to="/" style={{ textDecoration: 'none' }}>
      <LogoWrapper>
        <LogoIcon src={logoT07} alt="T07SecAI Logo" />
        <LogoText variant="h1">T07SecAI</LogoText>
      </LogoWrapper>
    </Link>
  );
}
