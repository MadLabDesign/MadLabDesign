import React, { FunctionComponent } from 'react';
import styled from 'styled-components';
import { colors, fonts, media } from 'theme';
import { useThemeMode } from 'theme/ThemeMode';

/** Night / Day switch shown on the menu page. */
const ThemeSwitch: FunctionComponent = () => {
  const { mode, setMode, toggle } = useThemeMode();
  const isDay = mode === 'day';
  return (
    <Wrapper role="group" aria-label="Colour mode">
      <Label
        type="button"
        active={!isDay}
        onClick={() => setMode('night')}
        aria-pressed={!isDay}
      >
        Night
      </Label>
      <Track
        type="button"
        role="switch"
        aria-checked={isDay}
        aria-label="Switch between night and day mode"
        onClick={toggle}
      >
        <Thumb day={isDay} />
      </Track>
      <Label
        type="button"
        active={isDay}
        onClick={() => setMode('day')}
        aria-pressed={isDay}
      >
        Day
      </Label>
    </Wrapper>
  );
};

export default ThemeSwitch;

const Wrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  width: 100%;
  margin-top: 2.5rem;
  margin-left: 10%;
  position: relative;
  ${media.mobile} {
    margin-left: 0;
    margin-top: 1.5rem;
  }
`;

const Label = styled.button<{ active: boolean }>`
  background: none;
  border: 0;
  padding: 0.3rem 0;
  cursor: pointer;
  font-family: ${fonts.bodyMedium};
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.3rem;
  color: ${({ active }) => (active ? colors.primaryText : colors.whiteLight)};
  transition: color 0.3s;
  &:hover {
    color: ${colors.primaryText};
  }
`;

const Track = styled.button`
  position: relative;
  width: 52px;
  height: 26px;
  padding: 0;
  border-radius: 13px;
  border: 1px solid ${colors.primary};
  background: ${colors.whiteWash};
  cursor: pointer;
  &:focus-visible {
    outline: 2px solid ${colors.primary};
    outline-offset: 3px;
  }
`;

const Thumb = styled.span<{ day: boolean }>`
  position: absolute;
  top: 2px;
  left: 2px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: ${colors.primarySolid};
  transform: translateX(${({ day }) => (day ? '26px' : '0')});
  transition: transform 0.35s cubic-bezier(0.77, 0, 0.175, 1);
`;
