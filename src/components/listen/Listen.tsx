import React, { FunctionComponent, useEffect, useRef, useState } from 'react';
import styled, { css } from 'styled-components';
import { colors, fonts } from 'theme';

type Status = 'idle' | 'playing' | 'paused';

/** Turns a Markdown post into plain text that sounds natural when read aloud */
export const markdownToSpeech = (title: string, markdown: string) =>
  `${title}${/[.!?]$/.test(title) ? '' : '.'} ${markdown
    .replace(/```[\s\S]*?```/g, ' Code example skipped. ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s+(.*)$/gm, '$1.')
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/^\s*\d+\.\s+/gm, '')
    .replace(/^\s*>\s?/gm, '')
    .replace(/[*_`~|]/g, '')
    .replace(/\s+/g, ' ')
    .trim()}`;

/** Short pieces: long utterances get cut off by some browsers */
const toChunks = (text: string) => {
  const sentences = text.match(/[^.!?]+[.!?]*\s*/g) || [text];
  const chunks: string[] = [];
  let current = '';
  sentences.forEach(sentence => {
    if ((current + sentence).length > 220 && current) {
      chunks.push(current);
      current = sentence;
    } else {
      current += sentence;
    }
  });
  if (current.trim()) chunks.push(current);
  return chunks;
};

/** Picks the nicest English voice the device offers */
const pickVoice = (voices: SpeechSynthesisVoice[]) => {
  const english = voices.filter(voice => /^en([-_]|$)/i.test(voice.lang));
  const score = (voice: SpeechSynthesisVoice) => {
    let value = 0;
    if (/natural|neural|online|premium|enhanced/i.test(voice.name)) value += 4;
    if (/google/i.test(voice.name)) value += 2;
    if (/samantha|daniel|serena|karen|moira|ava|allison/i.test(voice.name)) {
      value += 1;
    }
    if (/^en[-_]ZA/i.test(voice.lang)) value += 3;
    else if (/^en[-_]GB/i.test(voice.lang)) value += 2;
    else if (/^en[-_]US/i.test(voice.lang)) value += 1;
    return value;
  };
  return english.sort((a, b) => score(b) - score(a))[0];
};

interface Props {
  title: string;
  markdown: string;
}

/**
 * "Listen to this article" using the browser's built-in voices: free, and no
 * text leaves the visitor's device. Hidden where speech is not supported.
 */
const Listen: FunctionComponent<Props> = ({ title, markdown }) => {
  const supported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [status, setStatus] = useState<Status>('idle');
  const run = useRef(0);

  // Stop talking when the visitor leaves the page or opens another post
  useEffect(() => {
    if (!supported) return undefined;
    return () => {
      run.current += 1;
      window.speechSynthesis.cancel();
    };
  }, [supported, markdown]);

  if (!supported) return null;

  const stop = () => {
    run.current += 1;
    window.speechSynthesis.cancel();
    setStatus('idle');
  };

  const start = () => {
    const synth = window.speechSynthesis;
    synth.cancel();
    run.current += 1;
    const id = run.current;
    const chunks = toChunks(markdownToSpeech(title, markdown));
    const voice = pickVoice(synth.getVoices());
    chunks.forEach((text, index) => {
      const utterance = new SpeechSynthesisUtterance(text);
      if (voice) {
        utterance.voice = voice;
        utterance.lang = voice.lang;
      } else {
        utterance.lang = 'en-ZA';
      }
      utterance.rate = 0.95;
      utterance.onend = () => {
        if (id === run.current && index === chunks.length - 1) {
          setStatus('idle');
        }
      };
      utterance.onerror = () => {
        if (id === run.current) setStatus('idle');
      };
      synth.speak(utterance);
    });
    setStatus('playing');
  };

  const toggle = () => {
    const synth = window.speechSynthesis;
    if (status === 'idle') {
      start();
    } else if (status === 'playing') {
      synth.pause();
      setStatus('paused');
    } else {
      synth.resume();
      setStatus('playing');
    }
  };

  let label = 'Resume';
  if (status === 'idle') label = 'Listen to this article';
  else if (status === 'playing') label = 'Pause';

  return (
    <Bar role="group" aria-label="Listen to this article">
      <Play type="button" onClick={toggle}>
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          {status === 'playing' ? (
            <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
          ) : (
            <path d="M8 5v14l11-7z" />
          )}
        </svg>
        {label}
      </Play>
      {status !== 'idle' && (
        <Stop type="button" onClick={stop}>
          Stop
        </Stop>
      )}
    </Bar>
  );
};

const Bar = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  margin: 0 0 2rem;
`;

const pill = css`
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.6rem 1.2rem;
  font-family: ${fonts.bodyLight};
  font-size: 0.85rem;
  color: ${colors.white};
  background: transparent;
  border: 1px solid ${colors.secondary};
  border-radius: 999px;
  cursor: pointer;
  transition: border-color 0.3s, color 0.3s;
  svg {
    width: 1.1rem;
    height: 1.1rem;
    fill: currentColor;
  }
  &:hover {
    border-color: ${colors.primary};
    color: ${colors.primaryText};
  }
`;

const Play = styled.button`
  ${pill}
`;

const Stop = styled.button`
  ${pill}
  color: ${colors.whiteLight};
`;

export default Listen;
