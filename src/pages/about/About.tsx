import React, { FC } from 'react';
import PageSeo from 'components/seo/PageSeo';
import {
  AboutContainer,
  AboutRight,
  AboutLeft,
  ProfileImage,
} from './About.style';
import { SubTitle } from 'components/typography/SubTitle';
import { Buttons } from '../../components/buttons/Button';

interface IAboutProps {}

const About: FC<IAboutProps> = props => {
  return (
    <AboutContainer>
      <PageSeo path="/about" />
      <AboutLeft className="animated slideInLeft delay-0.3s">
        <div>
          <SubTitle as="h1" className="animated slideInLeft delay-0.3s">
            about this guy...
          </SubTitle>
          <p className="intro animated slideInUp delay-0.3s">
            I'm a Senior Software Engineer & UX/UI Designer based in sunny Cape
            Town, South Africa.
          </p>
        </div>
      </AboutLeft>
      <AboutRight className="animated slideInRight delay-0.8s">
        <>
          <br />
          <br />
          <div className="columns is-gapless">
            <div className="column">
              <p>
                <span className="first-letter">B</span>laine Lingard started out
                as a <strong>graffiti artist</strong>, which led him to study
                design and, later, <strong>computer science</strong>. That
                design background still shapes how he builds: over{' '}
                <strong>15 years</strong> of e-commerce products, from UX/UI
                through to production code.
              </p>
            </div>
          </div>

          <div className="columns ">
            <div className="column">
              <p>
                Today I'm a Senior Software Engineer at{' '}
                <strong>OneDayOnly</strong>, where I lead frontend technical
                decisions for a daily-deals platform with around 2 million
                monthly visitors. I created the site's new architecture, cut
                page load time from about 4s to 1.5s, and integrated 3 payment
                gateways.
              </p>
              <p>
                I take features from Figma prototype through code review, QA and
                release. Before that I built a contract e-signing app with
                React, TypeScript and AWS at ApproveMe, improved SnapScan's
                mobile app and helped build lottery platforms at Ripple Digital
                Solutions.
              </p>
            </div>
            <div className="column is-one-third">
              <ProfileImage />
            </div>
          </div>
          <div className="columns is-variable is-1-mobile is-0-tablet is-3-desktop is-8-widescreen is-2-fullhd">
            <div className="column">
              <p>
                I see the bigger picture: scalable architecture, maintainable
                code and polished user experiences. My view is that you should
                understand all areas of design and development, so you never
                stop the flow of work and can help everyone on the project.
              </p>
              <p>
                <strong>Toolbox:</strong> TypeScript, React, Next.js, Redux,
                React Native, Node.js, styled-components, Figma and Git.
              </p>
            </div>
            <div className="column">
              <p>
                If you don't know something… ASK or research, never sit quietly
                and hope for the best. Learning and finding out where you can
                improve helps you and the company grow.
              </p>
              <a
                href="/Blaine_Lingard_CV_2026.pdf"
                target="_blank"
                title="resume"
                rel="noopener noreferrer"
              >
                <Buttons className="ripple">view my Resumé</Buttons>
              </a>
            </div>
          </div>

          <br />
          <br />
        </>
      </AboutRight>
    </AboutContainer>
  );
};

export default About;
