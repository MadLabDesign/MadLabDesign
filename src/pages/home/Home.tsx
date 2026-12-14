import React, { FunctionComponent } from 'react';
import PageSeo from 'components/seo/PageSeo';
import { HomePage, HomeLeftContainer, HomeRightContainer } from './Home.style';
import Social from '../../components/social/Social';
import { SubTitle } from 'components/typography/SubTitle';
import Mascot from 'components/mascot/Mascot';

interface IHomeProps {}

const Home: FunctionComponent<IHomeProps> = props => {
  return (
    <HomePage>
      <PageSeo path="/" />
      <HomeLeftContainer>
        <div>
          <SubTitle className={'animated slideInLeft delay-0.3s'}>
            Welcome to MadLab Design
          </SubTitle>
          <h1 className="content__title animated slideInUp delay-0.3s">
            UX to Development & everything in between<span>.</span>
          </h1>
        </div>
      </HomeLeftContainer>
      <HomeRightContainer className="animated fadeInRight delay-0.3s">
        <div>
          <p className="title-blurb">
            MadLab is one crazy guy, called Blaine Lingard, <br />
            with 15+ years of fast, friendly e&#8209;commerce.
          </p>
          <p className="desc">
            By day I lead front-end for OneDayOnly, a daily-deals site with
            around 2 million monthly visitors. Here you'll find my case studies,
            free resources and notes on building better for the web.
          </p>
        </div>
      </HomeRightContainer>
      <Social />
      <Mascot />
    </HomePage>
  );
};

export default Home;
