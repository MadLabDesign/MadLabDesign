import React, { lazy, Suspense } from 'react';
import { Route, Switch, useLocation } from 'react-router-dom';
import Home from 'pages/home/Home';

// Every page except Home is loaded on demand, so visitors only download the
// code for the pages they open (the contact form pulls in a large UI library).
const Menu = lazy(() => import('pages/menu/Menu'));
const About = lazy(() => import('pages/about/About'));
const Contact = lazy(() => import('pages/contact/Contact'));
const Freebies = lazy(() => import('pages/freebies/Freebies'));
const Work = lazy(() => import('pages/work/Work'));
const CaseStudy = lazy(() => import('pages/work/CaseStudy'));
const Blog = lazy(() => import('pages/blog/Blog'));
const Privacy = lazy(() => import('pages/privacy/Privacy'));
const BlogPost = lazy(() => import('pages/blog/BlogPost'));

const Routes = () => {
  const { pathname } = useLocation();
  return (
    <Suspense fallback={null}>
      {/* Keyed by path so each page fades in on navigation (see animations.css) */}
      <div key={pathname} className="page-enter">
        <Switch>
          <Route exact path="/" component={Home} />
          <Route path="/menu" component={Menu} />
          <Route path="/about" component={About} />
          <Route path="/contact" component={Contact} />
          <Route path="/freebies" component={Freebies} />
          <Route exact path="/work" component={Work} />
          <Route path="/work/:slug" component={CaseStudy} />
          <Route exact path="/blog" component={Blog} />
          <Route path="/blog/:slug" component={BlogPost} />
          <Route path="/privacy" component={Privacy} />
        </Switch>
      </div>
    </Suspense>
  );
};

export default Routes;
