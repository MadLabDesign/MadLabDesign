import React, { FunctionComponent } from 'react';
import ContactForm, { FieldConfig } from './ContactForm';

const rows: FieldConfig[][] = [
  [
    { name: 'name', label: 'Name', required: true },
    { name: 'phone', label: 'Contact number', type: 'tel' },
    { name: 'company', label: 'Company' },
  ],
  [
    { name: 'email', label: 'Email', type: 'email', required: true },
    { name: 'role_link', label: 'Link to the role' },
    { name: 'start_date', label: 'Desired start date', type: 'date' },
  ],
];

const CareerForm: FunctionComponent = () => (
  <ContactForm
    subject="New role enquiry from madlab.design"
    rows={rows}
    messageField={{
      name: 'role_details',
      label: 'Tell me about the role',
      type: 'textarea',
      required: true,
    }}
  />
);

export default CareerForm;
