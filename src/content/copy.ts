// Page copy shared by the React pages AND the build (vite.config.ts), which
// writes it into each page's <noscript> block so the text is readable without
// JavaScript. Keep this file free of imports so the build can load it directly.

export const CV_PATH = '/Blaine_Lingard_CV_2026.pdf';
export const CONTACT_EMAIL = 'hello@madlab.design';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/blaine-l-55247436';

export const home = {
  eyebrow: 'Senior front-end engineer · UX/UI designer · Cape Town',
  headline: 'I plan it, design it, build it and see it safely into production.',
  intro:
    '15+ years helping companies turn ideas into polished, working products, from the first prototype to the final release. I help shape front-end decisions and the delivery process behind them: planning, code review, QA and release.',
  hireButton: 'Hire me',
  primaryButton: 'See my work',
  secondaryButton: 'Download CV',
  stats: [
    { value: '15+', label: 'Years experience' },
    { value: '4', label: 'Industries shipped in' },
    { value: 'Design + Code', label: 'Prototype to release' },
  ],
};

export const about = {
  heading: 'About me',
  intro: 'Design roots. Production-grade code. Based in Cape Town.',
  paragraphs: [
    'Based in Cape Town, I’m a senior front-end engineer and UX/UI designer. I started out as a graffiti artist, which led me to study design and then computer science. That mix still shapes how I work: I care how a product looks and feels, and I care just as much about the code that keeps it fast.',
    'For more than 15 years I have built e-commerce products end to end. Today I’m a Senior Software Engineer, leading front-end technical decisions and the process that takes a feature from request to release.',
    'My job is bigger than writing code. When a new feature comes in, I work out what it really needs, how it will be built and who else has to be involved. Then I turn it into a plan the team can deliver on time and with confidence.',
    'Earlier in my career I built a contract builder and e-signing app with React, TypeScript and AWS, improved the interface of a mobile payments app, and designed and helped build lottery platforms. The details are on my work page.',
  ],
  toolboxLabel: 'Toolbox:',
  toolbox:
    'TypeScript, React, Next.js, Redux, React Native, Node.js, styled-components, Figma, Git, and AI coding assistants with a review process around them.',
  ruleLabel: 'One rule I work by:',
  rule:
    'if you don’t know something, ask or find out. Staying quiet and hoping for the best never ships anything.',
  resumeButton: 'view my Resumé',
};

export const howIWork = {
  heading: 'How I work',
  intro:
    'Good features don’t happen by accident. This is how I take one from a request to production.',
  steps: [
    {
      title: 'Understand the spec.',
      text:
        'I work out what the business actually needs, the edge cases and what “done” looks like before anyone writes code.',
    },
    {
      title: 'Investigate.',
      text:
        'I research how to achieve it: the logic, the data, the code changes and the risks. If something is uncertain, I prove it with a quick spike or a Figma prototype people can click.',
    },
    {
      title: 'Bring in the right people.',
      text:
        'If the feature touches payments, data, marketing, warehouse or another team’s system, I involve them early so integrations are agreed, not discovered.',
    },
    {
      title: 'Break it into increments.',
      text:
        'I split the work into small pieces that can each be built, tested and added to the project on their own, then map them to a timeline that meets the deadline.',
    },
    {
      title: 'Build and review.',
      text:
        'Every increment goes through code review and QA, so problems are found when they are small and cheap to fix.',
    },
    {
      title: 'Sign-off.',
      text:
        'Stakeholders review the finished feature and sign it off before it goes anywhere near production.',
    },
    {
      title: 'Release and watch.',
      text:
        'Only reviewed, approved work is released, and I keep an eye on it once it is live.',
    },
  ],
};

export const contact = {
  heading: 'Let’s talk',
  intro:
    'Hiring for a senior front-end, UX or delivery role, or have a project in mind? Tell me a little about it and I’ll reply within two working days.',
  options: ['Hiring for a role', 'Freelance project', 'Just say hi'],
  fallbackPrefix: 'Prefer email?',
  fallbackMiddle: 'or find me on',
  fallbackLinkedIn: 'LinkedIn',
};
