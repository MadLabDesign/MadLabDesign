import React, { FunctionComponent } from 'react';
import PageSeo from 'components/seo/PageSeo';

import ContactOptions from './ContactOptions';
import { ContactContainer } from './Contact.style';

interface Props {}

const Contact: FunctionComponent<Props> = prop => {
  return (
    <ContactContainer>
      <PageSeo path="/contact" />
      <ContactOptions />
    </ContactContainer>
  );
};

export default Contact;
