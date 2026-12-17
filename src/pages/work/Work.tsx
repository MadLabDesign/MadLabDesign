import React, { FunctionComponent } from 'react';
import PageSeo from 'components/seo/PageSeo';
import { Link } from 'react-router-dom';
import { SubTitle } from 'components/typography/SubTitle';
import { Buttons } from '../../components/buttons/Button';
import { caseStudies } from 'content/caseStudies';
import {
  WorkPage,
  Inner,
  PageTitle,
  Intro,
  Grid,
  Card,
  CoverFrame,
  Cover,
  CardTitle,
  CardText,
  Tags,
  CtaBar,
} from './Work.style';

const Work: FunctionComponent = () => (
  <WorkPage>
    <PageSeo path="/work" />
    <Inner>
      <SubTitle className="animated slideInLeft">selected work</SubTitle>
      <PageTitle className="animated slideInLeft">Work</PageTitle>
      <Intro className="animated slideInUp">
        A few projects where design and code are engineered together to solve a
        real problem. Open one to see the story behind it.
      </Intro>

      <Grid>
        {caseStudies.map(study => (
          <Card key={study.slug} to={`/work/${study.slug}`}>
            <CoverFrame>
              <Cover colors={study.gradient} image={study.cover} />
            </CoverFrame>
            <CardTitle>{study.title}</CardTitle>
            <Tags>
              {study.tags.map(tag => (
                <li key={tag}>{tag}</li>
              ))}
            </Tags>
            <CardText>{study.summary}</CardText>
          </Card>
        ))}
      </Grid>

      <CtaBar>
        <p>Have a project in mind?</p>
        <Link to="/contact">
          <Buttons className="ripple">Let's talk</Buttons>
        </Link>
      </CtaBar>
    </Inner>
  </WorkPage>
);

export default Work;
