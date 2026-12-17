import React, { FunctionComponent } from 'react';
import PageSeo from 'components/seo/PageSeo';
import {
  HomePage,
  HomeLeftContainer,
  HomeRightContainer,
  HomeStats,
} from './Home.style';
import Social from '../../components/social/Social';
import { SubTitle } from 'components/typography/SubTitle';
import Mascot from 'components/mascot/Mascot';
import { Buttons } from 'components/buttons/Button';
import { Link } from 'react-router-dom';
import { home, CV_PATH } from 'content/copy';

interface IHomeProps {}

const Home: FunctionComponent<IHomeProps> = props => {
  return (
    <HomePage>
      <PageSeo path="/" />
      <HomeLeftContainer>
        <div>
          <SubTitle className={'animated slideInLeft delay-0.3s'}>
            {home.eyebrow}
          </SubTitle>
          <h1 className="content__title animated slideInUp delay-0.3s">
            {home.headline}
          </h1>
        </div>
      </HomeLeftContainer>
      <HomeStats aria-label="Highlights" className="animated fadeIn delay-0.3s">
        {home.stats.map(stat => (
          <li key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </li>
        ))}
      </HomeStats>
      <HomeRightContainer className="animated fadeInRight delay-0.3s">
        <div>
          <p className="desc">{home.intro}</p>
          <div className="hero-buttons">
            <Link to="/contact">
              <Buttons className="ripple">{home.hireButton}</Buttons>
            </Link>
            <Link to="/work">
              <Buttons className="ripple">{home.primaryButton}</Buttons>
            </Link>
            <a
              className="cv-link"
              href={CV_PATH}
              target="_blank"
              rel="noopener noreferrer"
              title="Download CV"
            >
              {home.secondaryButton}
            </a>
          </div>
        </div>
      </HomeRightContainer>
      <Social />
      <Mascot />
    </HomePage>
  );
};

export default Home;
