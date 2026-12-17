// Case studies drafted from Blaine_Lingard_CV_2026-v3.pdf.
// Facts and numbers come from the CV and from Blaine's own account of the
// work. Only add detail you can stand behind, and never leave [placeholder] notes in these strings: they show on
// the live page.
// Add a `cover` image (import it at the top) to replace the gradient.

export interface Metric {
  value: string;
  label: string;
}

export interface CaseStudyData {
  slug: string;
  title: string;
  client: string;
  /** Label for the client field. Defaults to "Client"; use "Company" for employers. */
  clientLabel?: string;
  year: string;
  role: string;
  tags: string[];
  tools: string[];
  /** One sentence shown on the card and under the title */
  summary: string;
  /** Optional cover image. Falls back to a gradient. */
  cover?: string;
  /** Two colours for the gradient fallback */
  gradient: [string, string];
  problem: string;
  process: { title: string; text: string }[];
  results: string;
  metrics: Metric[];
}

export const caseStudies: CaseStudyData[] = [
  {
    slug: 'onedayonly-frontend-architecture',
    title: 'Rebuilding the front end of a 2M-visitor daily-deals site',
    client: 'OneDayOnly',
    clientLabel: 'Company',
    year: '2022 – Present',
    role: 'Senior Software Engineer, leading frontend technical decisions',
    tags: ['E-commerce', 'Architecture', 'Performance'],
    tools: [
      'React',
      'Next.js',
      'TypeScript',
      'Redux',
      'styled-components',
      'Figma',
      'Git',
      'Payment gateways',
    ],
    summary:
      'A new front-end architecture and framework that cut page load time from about 4 seconds to about 1.5.',
    cover: '/work/architecture.svg',
    gradient: ['#ec008c', '#1a0014'],
    problem:
      'OneDayOnly is a daily-deals platform with around 2 million monthly visitors, where shoppers decide quickly and slow pages cost sales. The site needed a faster, more maintainable front end that the team could keep building on.',
    process: [
      {
        title: 'Architect',
        text:
          'I led the frontend technical decisions and created the new architecture and framework for the website.',
      },
      {
        title: 'Prototype',
        text:
          'New features start as Figma prototypes that I build and demo to the business, so decisions are made on something people can click before any code is written.',
      },
      {
        title: 'Deliver',
        text:
          'I take features through code review, QA and release across the website, the categories and the Buyers Portal. I review the team’s code and set the process from ticket to release, including a Git cherry-pick deployment workflow. I also integrated three payment gateways and built the sales history integration.',
      },
    ],
    results:
      'Pages now load in well under half the time they used to, on a platform that serves around 2 million visitors a month, with a clear delivery process behind it.',
    metrics: [
      { value: '4s → 1.5s', label: 'Page load time' },
      { value: '~2M', label: 'Monthly visitors' },
      { value: '3', label: 'Payment gateways integrated' },
    ],
  },
  {
    slug: 'onedayonly-buyers-portal',
    title: 'A buyers portal that takes a deal from product upload to live sale',
    client: 'OneDayOnly',
    clientLabel: 'Company',
    year: '2022 – Present',
    role:
      'Senior Software Engineer, front-end development and technical decisions',
    tags: ['E-commerce', 'Internal tools', 'GraphQL'],
    tools: [
      'React',
      'TypeScript',
      'Redux',
      'GraphQL',
      'GraphQL Playground',
      'styled-components',
    ],
    summary:
      'An internal portal where staff and buyers upload products, work out costs and prices, and set up the deals that shoppers see on the website.',
    cover: '/work/buyers-portal.svg',
    gradient: ['#3d444b', '#ec008c'],
    problem:
      'A daily-deals business lives on the quality and speed of its deals. Behind every deal sit buyers and staff who need to load products, understand costs, settle on prices and get the deal live on time. That work needs one dependable tool that is quick to use, hard to get wrong, and joined to the public website, so what buyers set up is exactly what shoppers see.',
    process: [
      {
        title: 'Listen first',
        text:
          'Buyers and staff know the work best, so I work closely with them. Plenty of meetings and plenty of listening keep the portal shaped around how people actually work, and turn their needs into clear, buildable decisions.',
      },
      {
        title: 'Agree the data',
        text:
          'The portal is built on GraphQL. I use GraphQL Playground to explore and test queries and mutations, so the front end and the data behind it are checked before features are built on top of them.',
      },
      {
        title: 'Build for the job',
        text:
          'I built the interface in React and TypeScript, with Redux managing state across long, multi-step workflows such as uploading products, calculating costs and prices, and creating deals. styled-components keeps the interface consistent, and TypeScript catches mistakes before a buyer ever sees them.',
      },
      {
        title: 'Connect to the website',
        text:
          'The portal is integrated with the front-end website, so the products and deals that buyers set up flow through to what shoppers see and buy. Building both sides on the same stack made that connection simple to reason about and to maintain.',
      },
    ],
    results:
      'Buyers and staff have one place to take a deal from product upload to live sale, with costs and prices worked out in the same tool. The portal is joined to the website, and I keep building on it as the business grows.',
    metrics: [],
  },
  {
    slug: 'approveme-contract-esigning',
    title: 'An online contract builder and e-signing app',
    client: 'ApproveMe',
    clientLabel: 'Company',
    year: '2019 – 2022',
    role: 'Senior Frontend Developer / UX Engineer (remote)',
    tags: ['SaaS', 'Product', 'UX engineering'],
    tools: ['React', 'TypeScript', 'AWS', 'Stripe', 'PHP', 'WordPress'],
    summary:
      'A contract builder and e-signing app, plus a retention approach that came with a 13% drop in cancellations.',
    cover: '/work/esigning.svg',
    gradient: ['#484B5D', '#0b0b12'],
    problem:
      'ApproveMe needed a product that let people build contracts and sign them online, and a customer-facing web presence that felt like one brand. Its marketing sites were spread across several separate WordPress installs.',
    process: [
      {
        title: 'Build the app',
        text:
          'I built the contract builder and e-signing app in React, TypeScript and AWS, including Stripe payments, in-app support and email notifications.',
      },
      {
        title: 'Unify the sites',
        text:
          'I consolidated several WordPress sites onto one custom theme with a shared library, which improved SEO, performance and visual consistency.',
      },
      {
        title: 'Improve the platform',
        text:
          'I built a PHP web application that streamlined server resource configuration for high-traffic sites, and proposed a retention approach for customers who were cancelling.',
      },
    ],
    results:
      'A working product with payments and notifications built in, a faster and more consistent set of sites, and fewer customers cancelling.',
    metrics: [
      { value: '13%', label: 'Drop in cancellations' },
      { value: '1', label: 'Shared theme replacing several sites' },
    ],
  },
  {
    slug: 'snapscan-mobile-app-ux',
    title: 'Improving the SnapScan mobile app interface',
    client: 'SnapScan',
    year: '2017 – 2018',
    role: 'Frontend Developer / UX Engineer (freelance)',
    tags: ['Mobile', 'UX/UI', 'Fintech'],
    tools: ['InVision', 'Prototyping', 'Design systems'],
    summary:
      'Clearer app flows, a brand guide, a style library and prototypes that were used in CEO and investor presentations.',
    cover: '/work/mobile-ux.svg',
    gradient: ['#3d444b', '#ec008c'],
    problem:
      'SnapScan is a mobile payments app, where the interface has to feel quick, clear and trustworthy. The app needed its flows improved and a consistent visual system.',
    process: [
      {
        title: 'Map the flows',
        text:
          'I reworked the site and app flows so that common tasks were easier to follow.',
      },
      {
        title: 'Create the system',
        text:
          'I produced a brand guide and a style library, so designers and developers could build with the same pieces.',
      },
      {
        title: 'Prototype',
        text:
          'I built InVision prototypes that the team used to present ideas to the CEO and to investors.',
      },
    ],
    results:
      'A clearer app interface, a shared set of styles, and prototypes good enough to put in front of the CEO and investors.',
    metrics: [],
  },
  {
    slug: 'ripple-lottery-platforms',
    title: 'Lottery websites, brand and a custom CMS',
    client: 'Ripple Digital Solutions',
    clientLabel: 'Company',
    year: '2011 – 2017',
    role: 'UI Frontend Developer / Project Manager',
    tags: ['Web design', 'Branding', 'CMS'],
    tools: ['HTML', 'CSS', 'JavaScript', 'Custom CMS'],
    summary:
      'Designed and helped build three lottery sites, and created the company’s own brand, website and CMS.',
    cover: '/work/lottery.svg',
    gradient: ['#ec008c', '#3d444b'],
    problem:
      'Ripple Digital needed distinctive, easy-to-use websites for its lottery clients, and a strong identity of its own.',
    process: [
      {
        title: 'Design',
        text:
          'I designed PlayHugeLottos.com, LottoStar.com and LottoRewards.com.',
      },
      {
        title: 'Build',
        text:
          'I helped build the sites, and built the company’s own custom CMS.',
      },
      {
        title: 'Lead',
        text:
          'I created Ripple’s branding and website, and managed client projects from brief to delivery.',
      },
    ],
    results:
      'Three live lottery sites, a complete brand and website for the company, and a CMS it ran on, over nearly six years.',
    metrics: [
      { value: '3', label: 'Lottery sites designed' },
      { value: '5+ years', label: 'With the company' },
    ],
  },
];

export const findCaseStudy = (slug: string) =>
  caseStudies.find(study => study.slug === slug);
