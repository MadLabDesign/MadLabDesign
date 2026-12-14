import styled from 'styled-components';

import { colors, fonts, media } from 'theme';
export const SectionTitle = styled.h2`
  font-family: ${fonts.bodyMedium};
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.3rem;
  color: ${colors.white};
  margin: 4rem 0 1.5rem;
  padding-bottom: 0.8rem;
  ${media.mobile} {
    margin-top: 3rem;
    letter-spacing: 0.2rem;
  }
  border-bottom: 1px solid ${colors.secondary};
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 240px), 1fr));
  gap: 2rem 1.5rem;
`;

export const Swatch = styled.div<{ gradient: string }>`
  width: 100%;
  aspect-ratio: 16 / 10;
  background-image: ${({ gradient }) => gradient};
  border-bottom: 2px solid ${colors.primary};
`;

export const GradientCard = styled.article`
  h3 {
    font-family: ${fonts.bodyMedium};
    font-size: 1.2rem;
    margin: 0.9rem 0 0.2rem;
    color: ${colors.white};
  }
  p {
    font-family: ${fonts.bodyLight};
    font-size: 0.9rem;
    color: ${colors.whiteLight};
    margin: 0 0 0.8rem;
  }
`;

export const CopyButton = styled.button`
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.2rem;
  color: ${colors.white};
  background: transparent;
  border: 1px solid ${colors.primary};
  padding: 0.5rem 1rem;
  cursor: pointer;
  transition: background-color 0.3s;
  &:hover,
  &:focus {
    background-color: ${colors.primary};
    color: ${colors.onPrimary};
    outline: none;
  }
`;

export const DownloadCard = styled.a`
  display: block;
  padding: 1.5rem;
  border: 1px solid ${colors.secondary};
  color: inherit;
  text-decoration: none;
  transition: border-color 0.3s;
  &:hover {
    border-color: ${colors.primary};
  }
  small {
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 0.25rem;
    color: ${colors.primary};
  }
  h3 {
    font-family: ${fonts.bodyMedium};
    font-size: 1.3rem;
    margin: 0.5rem 0;
    color: ${colors.white};
  }
  p {
    font-family: ${fonts.bodyLight};
    color: ${colors.whiteLight};
    margin: 0;
  }
`;
