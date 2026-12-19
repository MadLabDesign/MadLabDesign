import { FunctionComponent, useEffect } from 'react';
import { SITE_URL, SITE_NAME, OG_IMAGE, pageUrl } from 'content/seo';

interface Props {
  title: string;
  description: string;
  /** Route path, e.g. "/work/some-study". Used for the canonical URL. */
  path: string;
  type?: 'website' | 'article';
  noindex?: boolean;
  /** Optional schema.org structured data for this page */
  jsonLd?: object | object[];
}

const upsert = (selector: string, create: () => HTMLElement) => {
  let element = document.head.querySelector(selector) as HTMLElement | null;
  if (!element) {
    element = create();
    document.head.appendChild(element);
  }
  return element;
};

const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
  const element = upsert(`meta[${attr}="${key}"]`, () => {
    const meta = document.createElement('meta');
    meta.setAttribute(attr, key);
    return meta;
  });
  element.setAttribute('content', content);
};

/**
 * Keeps the document head in step with the current page: title, description,
 * canonical URL, social previews and optional JSON-LD.
 */
const Seo: FunctionComponent<Props> = ({
  title,
  description,
  path,
  type = 'website',
  noindex,
  jsonLd,
}) => {
  const url = pageUrl(path);
  const json = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    document.title = title;
    setMeta('name', 'description', description);
    setMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow');
    setMeta('property', 'og:type', type);
    setMeta('property', 'og:site_name', SITE_NAME);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', `${SITE_URL}${OG_IMAGE}`);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', `${SITE_URL}${OG_IMAGE}`);
    const canonical = upsert('link[rel="canonical"]', () => {
      const link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      return link;
    });
    canonical.setAttribute('href', url);
  }, [title, description, url, type, noindex]);

  useEffect(() => {
    if (!json) return;
    // Replace the copy written into the static HTML so it is not listed twice
    const old = document.getElementById('page-jsonld');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'page-jsonld';
    script.text = json;
    document.head.appendChild(script);
    return () => {
      if (script.parentNode) script.parentNode.removeChild(script);
    };
  }, [json]);

  return null;
};

export default Seo;
