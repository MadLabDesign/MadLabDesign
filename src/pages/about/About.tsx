import React, { FC, useRef } from 'react';
import PageSeo from 'components/seo/PageSeo';
import {
  AboutContainer,
  AboutRight,
  AboutLeft,
  ProfileImage,
  HowIWork,
  ScrollDown,
} from './About.style';
import { SubTitle } from 'components/typography/SubTitle';
import { Buttons } from '../../components/buttons/Button';
import { about, howIWork, CV_PATH } from 'content/copy';

interface IAboutProps {}

const About: FC<IAboutProps> = props => {
  const nextSection = useRef<HTMLElement>(null);

  return (
    <AboutContainer>
      <PageSeo path="/about" />
      <AboutLeft className="animated slideInLeft delay-0.3s">
        <div>
          <SubTitle as="h1" className="animated slideInLeft delay-0.3s">
            {about.heading}
          </SubTitle>
          <p className="intro animated slideInUp delay-0.3s">{about.intro}</p>
        </div>
        <ScrollDown
          type="button"
          aria-label="Scroll down to the next section"
          onClick={() =>
            nextSection.current &&
            nextSection.current.scrollIntoView({ behavior: 'smooth' })
          }
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </ScrollDown>
      </AboutLeft>
      <AboutRight
        ref={nextSection}
        className="animated slideInRight delay-0.8s"
      >
        <>
          <br />
          <br />
          <div className="columns is-gapless">
            <div className="column">
              <p className="drop-cap">{about.paragraphs[0]}</p>
            </div>
          </div>

          <div className="columns ">
            <div className="column">
              <p>{about.paragraphs[1]}</p>
              <p>{about.paragraphs[2]}</p>
            </div>
            <div className="column is-one-third">
              <ProfileImage
                role="img"
                aria-label="A 3D cartoon ape in sunglasses and a bow tie, slowly turning from side to side"
              >
                <span className="turn-left" />
                <span className="turn-front" />
                <span className="turn-right" />
              </ProfileImage>
            </div>
          </div>
          <div className="columns is-variable about-cols">
            <div className="column">
              <p>{about.paragraphs[3]}</p>
              <p>
                <strong>{about.toolboxLabel}</strong> {about.toolbox}
              </p>
            </div>
            <div className="column">
              <p>
                <strong>{about.ruleLabel}</strong> {about.rule}
              </p>
              <a
                href={CV_PATH}
                target="_blank"
                title="resume"
                rel="noopener noreferrer"
              >
                <Buttons className="ripple">{about.resumeButton}</Buttons>
              </a>
            </div>
          </div>

          <HowIWork>
            <h2>{howIWork.heading}</h2>
            <p className="how-intro">{howIWork.intro}</p>
            <ol>
              {howIWork.steps.map(step => (
                <li key={step.title}>
                  <strong>{step.title}</strong> {step.text}
                </li>
              ))}
            </ol>
          </HowIWork>

          <br />
          <br />
        </>
      </AboutRight>
    </AboutContainer>
  );
};

export default About;
