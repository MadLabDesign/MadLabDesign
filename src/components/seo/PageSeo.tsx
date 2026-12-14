import React, { FunctionComponent } from 'react';
import Seo from './Seo';
import { findPage } from 'content/seo';

/** SEO tags for one of the static pages listed in content/seo.ts */
const PageSeo: FunctionComponent<{ path: string }> = ({ path }) => {
  const meta = findPage(path);
  if (!meta) return null;
  return (
    <Seo
      title={meta.title}
      description={meta.description}
      path={meta.path}
      noindex={meta.noindex}
    />
  );
};

export default PageSeo;
