import React, { FunctionComponent, useState } from 'react';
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
} from './Freebies.style';

interface IFreebiesProps {}

// Show the real colours from the CSS so the label always matches the swatch.
const colours = (css: string) =>
  (css.match(/#[0-9a-fA-F]{3,6}/g) || []).join(' → ').toLowerCase();

const Freebies: FunctionComponent<IFreebiesProps> = () => {
  const [copied, setCopied] = useState('');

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
                <DownloadCard
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <small>{item.type}</small>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </DownloadCard>
              ))}
            </Grid>
          </>
        )}

        <SectionTitle>Free CSS gradients</SectionTitle>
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
    </WorkPage>
  );
};

export default Freebies;
