import React, { FunctionComponent } from 'react';
import ContactForm, { FieldConfig } from './ContactForm';

const rows: FieldConfig[][] = [
  [
    { name: 'name', label: 'Name', required: true },
    { name: 'title', label: 'Current title' },
    { name: 'company', label: 'Current company' },
  ],
  [
    { name: 'email', label: 'Email', type: 'email', required: true },
    { name: 'portfolio', label: 'Portfolio or LinkedIn' },
    { name: 'available_from', label: 'Available from' },
  ],
];

const CareerForm: FunctionComponent = () => (
  <ContactForm
    subject="New careers enquiry from madlab.design"
    rows={rows}
    messageField={{
      name: 'introduction',
      label: 'Tell us about yourself',
      type: 'textarea',
      required: true,
    }}
  />
);

export default CareerForm;
