import React, { FunctionComponent, useState } from 'react';
import PageSeo from 'components/seo/PageSeo';
import { WorkPage, Inner, BackLink, PageTitle } from '../work/Work.style';
import { Prose } from '../blog/Blog.style';
import { CONTACT_EMAIL } from 'content/copy';
import { isOptedOut, setOptOut } from 'lib/analytics';
import { PRIVACY_UPDATED } from 'content/seo';

const Privacy: FunctionComponent = () => {
  const [optedOut, setOptedOut] = useState(isOptedOut);
  return (
    <WorkPage>
      <PageSeo path="/privacy" />
      <Inner>
        <BackLink to="/">← Home</BackLink>
        <PageTitle>Privacy policy</PageTitle>
        <Prose>
          <p>
            <em>Last updated: {PRIVACY_UPDATED}</em>
          </p>
          <p>
            This site (madlab.design) belongs to Blaine Lingard, trading as
            MadLab Design, in Cape Town, South Africa. I respect your privacy
            and handle personal information in line with the Protection of
            Personal Information Act, 2013 (POPIA). This page explains what I
            collect, why, and what you can do about it.
          </p>

          <h2>Who is responsible</h2>
          <p>
            I am the responsible party and the Information Officer. Questions or
            requests about your information go to{' '}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>

          <h2>What I collect</h2>
          <h3>1. Contact form</h3>
          <p>
            If you use the contact form, I collect what you type in: your name,
            email address, and optional details such as your company, job title,
            website, start date and message. I use it only to reply to you and
            to discuss the project or role you asked about. The form is
            delivered to my inbox by Web3Forms, which processes the message on
            my behalf.
          </p>
          <h3>2. Analytics</h3>
          <p>
            I use Google Analytics 4 to see which pages are read and roughly how
            people find the site. Google receives your IP address (anonymised),
            device and browser details, the pages you view and the approximate
            location that data implies. I do not use it to identify you, and I
            do not combine it with anything from the contact form. You can opt
            out at any time (see &quot;Your rights&quot; below).
          </p>
          <h3>3. Stored on your device</h3>
          <ul>
            <li>
              <code>analytics-consent</code>: only set if you opt out, so the
              site remembers not to run analytics.
            </li>
            <li>
              <code>madlab-theme</code>: remembers whether you chose the day or
              night look.
            </li>
          </ul>
          <p>
            Both stay in your browser. The theme setting is not personal
            information and is never sent anywhere.
          </p>
          <h3>4. Fonts</h3>
          <p>
            The site loads a font from Google Fonts, so Google receives your IP
            address when a page loads, as with any content fetched from another
            server.
          </p>

          <h2>Why I use it (lawful basis)</h2>
          <ul>
            <li>
              Contact form: you ask me to get in touch, and replying is needed
              to answer that request.
            </li>
            <li>
              Analytics: my legitimate interest in understanding how the site is
              used so I can improve it. It is low-impact, and you can object at
              any time.
            </li>
          </ul>

          <h2>Who I share it with</h2>
          <p>
            Only the service providers named above (Web3Forms for the contact
            form, Google for analytics and fonts). I do not sell your
            information or use it for marketing. These providers may process
            data on servers outside South Africa. Where that happens, I rely on
            them to protect it to a standard that is comparable to POPIA.
          </p>

          <h2>How long I keep it</h2>
          <p>
            Contact form messages stay in my inbox for as long as needed to deal
            with your request, and I delete them when they are no longer useful.
            Analytics data is kept for the period set in my Google Analytics
            account.
          </p>

          <h2>Your rights</h2>
          <p>
            Under POPIA you may ask me to confirm what I hold about you, to
            correct it, or to delete it, and you may object to how I use it.
            Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and I
            will respond as soon as I can.
          </p>
          <p>
            Analytics is currently <strong>{optedOut ? 'off' : 'on'}</strong>{' '}
            for you.{' '}
            <button
              type="button"
              onClick={() => {
                setOptOut(!optedOut);
                setOptedOut(!optedOut);
              }}
            >
              {optedOut ? 'Turn analytics on' : 'Turn analytics off'}
            </button>
          </p>
          <p>
            If you are unhappy with how I handle your information, you have the
            right to complain to the Information Regulator (South Africa) at{' '}
            <a
              href="https://inforegulator.org.za"
              target="_blank"
              rel="noopener noreferrer"
            >
              inforegulator.org.za
            </a>
            .
          </p>

          <h2>Security</h2>
          <p>
            The site is served over HTTPS and I keep what I hold to a minimum.
            No system is perfectly secure, so please do not send sensitive
            details such as ID numbers or banking information through the
            contact form.
          </p>

          <h2>Changes</h2>
          <p>
            If this policy changes, I will update the date at the top of this
            page.
          </p>
        </Prose>
      </Inner>
    </WorkPage>
  );
};

export default Privacy;
