import React, { FunctionComponent, useEffect, useState } from 'react';
import PageSeo from 'components/seo/PageSeo';
import { SubTitle } from 'components/typography/SubTitle';
import { WorkPage, Inner, PageTitle, Intro } from '../work/Work.style';
import { freebies } from 'content/freebies';
import {
  SectionTitle,
  Grid,
  CopyButton,
  DownloadCard,
  ActionLink,
  Lightbox,
} from './Freebies.style';

interface IFreebiesProps {}

const Freebies: FunctionComponent<IFreebiesProps> = () => {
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

  return (
    <WorkPage>
      <PageSeo path="/freebies" />
      <Inner>
        <SubTitle className="animated slideInLeft">free stuff</SubTitle>
        <PageTitle className="animated slideInLeft">Free Bananas</PageTitle>
        <Intro className="animated slideInUp">
          Free stuff for your next project. Grab a download and make it yours.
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
