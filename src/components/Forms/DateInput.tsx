import React, { FunctionComponent, useRef } from 'react';
import styled from 'styled-components';
import { colors } from 'theme';
import { InputField } from './Inputs';

interface Props {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  maxLength?: number;
}

/** "2026-12-18" (from the date picker) to "18 December 2026". */
const formatPicked = (iso: string) => {
  const [year, month, day] = iso.split('-').map(Number);
  if (!year || !month || !day) return iso;
  // Built from parts so the local time zone can't shift the day.
  return new Date(year, month - 1, day).toLocaleDateString('en-ZA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

const todayIso = () => {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

/**
 * A text box with a calendar button. People can still type "next month" or
 * "ASAP"; the button opens the browser's date picker for those who'd rather
 * click a day. Works as an antd Form.Item control (value and onChange).
 */
const DateInput: FunctionComponent<Props> = ({
  value,
  onChange,
  placeholder,
  maxLength,
}) => {
  const picker = useRef<HTMLInputElement>(null);

  const openPicker = () => {
    const el = picker.current as
      | (HTMLInputElement & { showPicker?: () => void })
      | null;
    if (!el) return;
    try {
      if (el.showPicker) el.showPicker();
      else el.focus();
    } catch (e) {
      el.focus();
    }
  };

  return (
    <Wrap>
      <InputField
        value={value}
        placeholder={placeholder}
        maxLength={maxLength}
        onChange={event => onChange && onChange(event.target.value)}
      />
      <CalendarButton
        type="button"
        onClick={openPicker}
        aria-label="Choose a date from the calendar"
        title="Choose a date"
      >
        <svg
          viewBox="0 0 24 24"
          width="22"
          height="22"
          aria-hidden="true"
          focusable="false"
        >
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <line x1="3" y1="10" x2="21" y2="10" />
          <line x1="8" y1="3" x2="8" y2="7" />
          <line x1="16" y1="3" x2="16" y2="7" />
        </svg>
      </CalendarButton>
      {/* The real picker. Invisible, but kept in place so the calendar opens
          next to the button. Skipped by keyboards and screen readers: the
          text box and button above cover them. */}
      <NativePicker
        ref={picker}
        type="date"
        tabIndex={-1}
        aria-hidden="true"
        min={todayIso()}
        onChange={event => {
          if (event.target.value && onChange) {
            onChange(formatPicked(event.target.value));
          }
          // Forget the pick, so choosing the same day again still registers.
          event.target.value = '';
        }}
      />
    </Wrap>
  );
};

export default DateInput;

const Wrap = styled.div`
  position: relative;
  width: 100%;
  input.ant-input:not([type='date']) {
    padding-right: 52px;
  }
`;

const CalendarButton = styled.button`
  position: absolute;
  right: 6px;
  bottom: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  padding: 0;
  background: transparent;
  border: 0;
  cursor: pointer;
  color: ${colors.whiteLight};
  transition: color 0.3s, transform 0.3s;
  svg {
    fill: none;
    stroke: currentColor;
    stroke-width: 1.8;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  &:hover,
  &:focus-visible {
    color: ${colors.primaryText};
    transform: scale(1.12);
  }
  &:focus-visible {
    outline: 2px solid ${colors.primaryText};
    outline-offset: 2px;
  }
`;

const NativePicker = styled.input`
  position: absolute;
  right: 6px;
  bottom: 0;
  width: 36px;
  height: 36px;
  opacity: 0;
  pointer-events: none;
  border: 0;
  padding: 0;
`;
