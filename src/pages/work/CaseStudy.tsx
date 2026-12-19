import React, { FunctionComponent, useEffect } from 'react';
import Seo from 'components/seo/Seo';
import CountUp from 'components/motion/CountUp';
import { withSiteName, breadcrumbJsonLd } from 'content/seo';
import {
  Link,
  Redirect,
  RouteComponentProps,
  useHistory,
} from 'react-router-dom';
import { Buttons } from '../../components/buttons/Button';
import { caseStudies, findCaseStudy } from 'content/caseStudies';
import {
  WorkPage,
  Inner,
  PageTitle,
  BackLink,
  Lead,
  Hero,
  Meta,
  Section,
  Steps,
  Metrics,
  Metric,
  Tags,
  NextLink,
  CtaBar,
} from './Work.style';

const CaseStudy: FunctionComponent<RouteComponentProps<{ slug: string }>> = ({
  match,
}) => {
  const study = findCaseStudy(match.params.slug);
  const history = useHistory();

  // Arriving from "Next project" (or any link while scrolled down): glide back
  // to the top instead of landing part-way down the new page. Not on Back or
  // Forward: the browser restores the old position and we leave it alone.
  useEffect(() => {
    if (history.action === 'POP' || window.scrollY <= 0) return;
    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  }, [match.params.slug]);

  if (!study) return <Redirect to="/work" />;

  const index = caseStudies.indexOf(study);
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <WorkPage>
      <Seo
        title={withSiteName(study.title)}
        description={study.summary}
        path={`/work/${study.slug}`}
        type="article"
        jsonLd={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Work', path: '/work' },
          { name: study.title, path: `/work/${study.slug}` },
        ])}
      />
      <Inner>
        <BackLink to="/work">← All work</BackLink>
        <Tags>
          {study.tags.map(tag => (
            <li key={tag}>{tag}</li>
          ))}
        </Tags>
        <PageTitle>{study.title}</PageTitle>
        <Lead>{study.summary}</Lead>

        <Hero colors={study.gradient} image={study.cover} />

        <Meta>
          <div>
            <dt>{study.clientLabel || 'Client'}</dt>
            <dd>{study.client}</dd>
          </div>
          <div>
            <dt>My role</dt>
            <dd>{study.role}</dd>
          </div>
          <div>
            <dt>Year</dt>
            <dd>{study.year}</dd>
          </div>
          <div>
            <dt>Tools</dt>
            <dd>{study.tools.join(', ')}</dd>
          </div>
        </Meta>

        <Section>
          <h3>The problem</h3>
          <p>{study.problem}</p>
        </Section>

        <Section>
          <h3>The process</h3>
          <Steps>
            {study.process.map(step => (
              <li key={step.title}>
                <h4>{step.title}</h4>
                <p>{step.text}</p>
              </li>
            ))}
          </Steps>
        </Section>

        <Section>
          <h3>The result</h3>
          <div>
            <p>{study.results}</p>
            {study.metrics.length > 0 && (
              <Metrics>
                {study.metrics.map(metric => (
                  <Metric key={metric.label}>
                    <CountUp value={metric.value} />
                    <span>{metric.label}</span>
                  </Metric>
                ))}
              </Metrics>
            )}
          </div>
        </Section>

        <NextLink to={`/work/${next.slug}`}>
          <small>Next project</small>
          <strong>{next.title}</strong>
        </NextLink>

        <CtaBar>
          <p>Like what you see?</p>
          <Link to="/contact">
            <Buttons className="ripple">Work with me</Buttons>
          </Link>
        </CtaBar>
      </Inner>
    </WorkPage>
  );
};

export default CaseStudy;
