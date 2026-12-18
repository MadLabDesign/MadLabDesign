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
    { name: 'website', label: 'Website' },
    { name: 'start_date', label: 'Desired start date', type: 'date' },
  ],
];

const WorkForm: FunctionComponent = () => (
  <ContactForm
    subject="New project enquiry from madlab.design"
    rows={rows}
    messageField={{
      name: 'project_details',
      label: 'Project details',
      type: 'textarea',
      required: true,
    }}
  />
);

export default WorkForm;
