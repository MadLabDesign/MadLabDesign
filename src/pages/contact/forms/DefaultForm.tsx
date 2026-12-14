import React, { FunctionComponent } from 'react';
import ContactForm, { FieldConfig } from './ContactForm';

const rows: FieldConfig[][] = [
  [
    { name: 'name', label: 'Name', required: true },
    { name: 'company', label: 'Company' },
    { name: 'email', label: 'Email', type: 'email', required: true },
  ],
];

const DefaultForm: FunctionComponent = () => (
  <ContactForm
    subject="New message from madlab.design"
    rows={rows}
    messageField={{
      name: 'message',
      label: 'Say hi',
      type: 'textarea',
      required: true,
    }}
  />
);

export default DefaultForm;
