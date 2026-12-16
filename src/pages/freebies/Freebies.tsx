import React, { FunctionComponent, useEffect, useState } from 'react';
import PageSeo from 'components/seo/PageSeo';
import { SubTitle } from 'components/typography/SubTitle';
import { WorkPage, Inner, PageTitle, Intro } from '../work/Work.style';
import { gradients } from 'content/gradients';
import { freebies } from 'content/freebies';
import {
  SectionTitle,
  Grid,
  Swatch,
  GradientCard,
  CopyButton,
  DownloadCard,
  ActionLink,
  Lightbox,
} from './Freebies.style';

interface IFreebiesProps {}

// Show the real colours from the CSS so the label always matches the swatch.
const colours = (css: string) =>
  (css.match(/#[0-9a-fA-F]{3,6}/g) || []).join(' → ').toLowerCase();

const Freebies: FunctionComponent<IFreebiesProps> = () => {
  const [copied, setCopied] = useState('');
  const [previewing, setPreviewing] = useState<
    { src: string; title: string } | undefined
  >();

  // Close the preview with the Escape key
  useEffect(() => {
    if (!previewing) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPreviewing(undefined);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewing]);

  const copy = (name: string, css: string) => {
    const text = `background-image: ${css};`;
    const done = () => {
      setCopied(name);
      setTimeout(() => setCopied(''), 1500);
    };
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(done, done);
    } else {
      done();
    }
  };

  return (
    <WorkPage>
      <PageSeo path="/freebies" />
      <Inner>
        <SubTitle className="animated slideInLeft">free stuff</SubTitle>
        <PageTitle className="animated slideInLeft">Freebies</PageTitle>
        <Intro className="animated slideInUp">
          Free stuff for your next project. Pick a gradient, copy the CSS and
          drop it straight in.
        </Intro>

        {freebies.length > 0 && (
          <>
            <SectionTitle>Downloads</SectionTitle>
            <Grid>
              {freebies.map(item => (
                <DownloadCard key={item.title}>
                  {item.preview && (
                    <img src={item.preview} alt={item.title} loading="lazy" />
                  )}
                  <small>{item.type}</small>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="actions">
                    {item.preview && (
                      <CopyButton
                        type="button"
                        onClick={() =>
                          setPreviewing({
                            src: item.preview as string,
                            title: item.title,
                          })
                        }
                      >
                        Preview
                      </CopyButton>
                    )}
                    <ActionLink href={item.href} download>
                      Download
                    </ActionLink>
                  </div>
                </DownloadCard>
              ))}
            </Grid>
          </>
        )}

        <SectionTitle>Free CSS gradients</SectionTitle>
        <Intro className="credit">
          These gradients are inspired by the open-source{' '}
          <a
            href="https://webgradients.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            WebGradients
          </a>{' '}
          collection (MIT licence). Free to use in your own projects.
        </Intro>
        <Grid>
          {gradients.map(gradient => (
            <GradientCard key={gradient.name}>
              <Swatch gradient={gradient.css} />
              <h3>{gradient.name}</h3>
              <p>{colours(gradient.css)}</p>
              <CopyButton
                type="button"
                onClick={() => copy(gradient.name, gradient.css)}
              >
                {copied === gradient.name ? 'Copied!' : 'Copy CSS'}
              </CopyButton>
            </GradientCard>
          ))}
        </Grid>
      </Inner>
      {previewing && (
        <Lightbox
          role="dialog"
          aria-modal="true"
          aria-label={`${previewing.title} preview`}
          onClick={() => setPreviewing(undefined)}
        >
          <img src={previewing.src} alt={previewing.title} />
          <CopyButton type="button" autoFocus>
            Close
          </CopyButton>
        </Lightbox>
      )}
    </WorkPage>
  );
};

export default Freebies;
