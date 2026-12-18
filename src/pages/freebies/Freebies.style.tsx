import styled, { css, keyframes } from 'styled-components';

import { colors, fonts, media } from 'theme';
export const SectionTitle = styled.h2`
  font-family: ${fonts.title};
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
    font-family: ${fonts.title};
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

const actionStyles = css`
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
    background-color: ${colors.primarySolid};
    color: ${colors.onPrimary};
  }
  &:focus:not(:focus-visible) {
    outline: none;
  }
`;

export const CopyButton = styled.button`
  ${actionStyles}
`;

/** Same look as CopyButton, for the download link */
export const ActionLink = styled.a`
  ${actionStyles}
  display: inline-block;
  text-decoration: none;
  line-height: normal;
`;

const pulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(236, 0, 140, 0.55); }
  70% { box-shadow: 0 0 0 1.1rem rgba(236, 0, 140, 0); }
  100% { box-shadow: 0 0 0 0 rgba(236, 0, 140, 0); }
`;

// data-sr: fades in on scroll via components/motion/ScrollReveal
export const DownloadCard = styled.div.attrs({ 'data-sr': '' })`
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 1.5rem;
  border: 1px solid ${colors.secondary};
  color: inherit;
  transition: border-color 0.3s, transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1),
    box-shadow 0.4s;
  /* Accent line that draws across the top on hover */
  &::before {
    content: '';
    position: absolute;
    top: -1px;
    left: -1px;
    right: -1px;
    height: 2px;
    background: ${colors.primary};
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
  }
  &:hover,
  &:focus-within {
    border-color: ${colors.primary};
    &::before {
      transform: scaleX(1);
    }
    @media (prefers-reduced-motion: no-preference) {
      transform: translateY(-8px);
      box-shadow: 0 1.2rem 2.5rem -1rem rgba(236, 0, 140, 0.45);
      .thumb img,
      .thumb video {
        transform: scale(1.08);
      }
    }
  }
  small {
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 0.25rem;
    color: ${colors.primaryText};
  }
  h3 {
    font-family: ${fonts.title};
    font-size: 1.3rem;
    margin: 0.5rem 0;
    color: ${colors.white};
  }
  p {
    font-family: ${fonts.bodyLight};
    color: ${colors.whiteLight};
    margin: 0;
  }
  img,
  video {
    display: block;
    width: 100%;
    height: 160px;
    object-fit: cover;
  }
  /* Clips the zoom on hover so the image stays inside its frame */
  .thumb {
    position: relative;
    display: block;
    overflow: hidden;
    margin-bottom: 1rem;
    img,
    video {
      transition: transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
    }
  }
  /* Video cards: a translucent play badge so it reads as a video */
  .video-thumb {
    &::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      width: 3.5rem;
      height: 3.5rem;
      transform: translate(-50%, -50%);
      border-radius: 50%;
      background: rgba(0, 0, 0, 0.35);
      border: 2px solid rgba(255, 255, 255, 0.7);
      pointer-events: none;
      transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1), background 0.3s,
        border-color 0.3s;
      @media (prefers-reduced-motion: no-preference) {
        animation: ${pulse} 2.4s ease-out infinite;
      }
    }
    &::after {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-35%, -50%);
      border-style: solid;
      border-width: 0.6rem 0 0.6rem 1rem;
      border-color: transparent transparent transparent rgba(255, 255, 255, 0.8);
      pointer-events: none;
    }
  }
  &:hover .video-thumb::before {
    transform: translate(-50%, -50%) scale(1.15);
    background: rgba(236, 0, 140, 0.55);
    border-color: #fff;
  }
  /* Pinned to the bottom so buttons line up across cards in a row */
  .actions {
    display: flex;
    flex-wrap: nowrap;
    gap: 0.75rem;
    margin-top: auto;
    padding-top: 1.25rem;
    > * {
      flex: 1 1 0;
      min-width: 0;
      padding: 0.5rem 0.4rem;
      letter-spacing: 0.12rem;
      text-align: center;
      white-space: nowrap;
    }
  }
`;

export const Lightbox = styled.div`
  position: fixed;
  inset: 0;
  z-index: 100000;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 1.5rem;
  background: rgba(0, 0, 0, 0.88);
  img,
  video {
    max-width: 100%;
    max-height: calc(100vh - 8rem);
    max-height: calc(100dvh - 8rem);
    object-fit: contain;
    box-shadow: 0 0 40px rgba(0, 0, 0, 0.6);
  }
  /* The overlay is dark in both themes, so the button text must stay light
     (colors.white turns dark in Day mode and vanished against it). */
  button {
    color: #fff;
  }
`;
