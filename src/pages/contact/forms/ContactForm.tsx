import React, { FunctionComponent, useRef, useState } from 'react';
import styled from 'styled-components';
import { Form } from 'antd';
import { InputField, InputTextField } from 'components/Forms/Inputs';
import DateInput from 'components/Forms/DateInput';
import { Buttons } from 'components/buttons/Button';
import { sendContactEmail, looksLikeSpam, MIN_FILL_MS } from 'lib/sendEmail';

import { colors, fonts } from 'theme';
import { contact, CONTACT_EMAIL, LINKEDIN_URL } from 'content/copy';
export interface FieldConfig {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'tel' | 'textarea' | 'date';
  required?: boolean;
  maxLength?: number;
}

interface Props {
  title?: string;
  /** Email subject line */
  subject: string;
  /** Fields laid out one array per row */
  rows: FieldConfig[][];
  /** Full-width message box shown under the rows */
  messageField: FieldConfig;
}

type Status = 'idle' | 'sending' | 'sent' | 'error';

const ContactForm: FunctionComponent<Props> = ({
  title = contact.heading,
  subject,
  rows,
  messageField,
}) => {
  const [form] = Form.useForm();
  const [status, setStatus] = useState<Status>('idle');
  const [feedback, setFeedback] = useState('');
  const openedAt = useRef(Date.now());
  const honeypot = useRef<HTMLInputElement>(null);

  const onFinish = async (values: any) => {
    // Spam filter 1: honeypot. Real users never see or tick this box.
    // Pretend it worked so bots don't learn they were caught.
    if (honeypot.current && honeypot.current.checked) {
      setStatus('sent');
      setFeedback('Thanks! Your message is on its way.');
      return;
    }
    // Spam filter 2: submitted faster than a person can fill it in.
    if (Date.now() - openedAt.current < MIN_FILL_MS) {
      setStatus('error');
      setFeedback('That was quick! Please check your details and try again.');
      return;
    }
    // Spam filter 3: link-stuffed messages.
    if (looksLikeSpam(values)) {
      setStatus('error');
      setFeedback('Please remove extra links from your message and try again.');
      return;
    }

    setStatus('sending');
    setFeedback('');
    try {
      await sendContactEmail({
        subject,
        name: values.name,
        email: values.email,
        fields: values,
      });
      setStatus('sent');
      setFeedback('Thanks! Your message is on its way.');
      form.resetFields();
      openedAt.current = Date.now();
    } catch (error) {
      setStatus('error');
      setFeedback(error.message);
    }
  };

  const validateMessages = {
    required: 'Required!',
    types: { email: 'Please enter a valid email address' },
  };

  return (
    <StyledForm
      form={form}
      name={subject}
      onFinish={onFinish}
      validateMessages={validateMessages}
    >
      <Title>{title}</Title>
      <Intro>{contact.intro}</Intro>
      {rows.map((row, index) => (
        <div className="columns is-desktop" key={index}>
          {row.map(field => (
            <div className="column" key={field.name}>
              <Field field={field} />
            </div>
          ))}
        </div>
      ))}
      <Field field={messageField} />
      {/* Honeypot: hidden from people, tempting for bots */}
      <input
        type="checkbox"
        name="botcheck"
        ref={honeypot}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ display: 'none' }}
      />
      <Form.Item>
        <Buttons htmlType="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Submit'}
        </Buttons>
      </Form.Item>
      {feedback && (
        <Feedback role="status" isError={status === 'error'}>
          {feedback}
        </Feedback>
      )}
      <Fallback>
        {contact.fallbackPrefix}{' '}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>,{' '}
        {contact.fallbackMiddle}{' '}
        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
          {contact.fallbackLinkedIn}
        </a>
        .
      </Fallback>
    </StyledForm>
  );
};

const Field: FunctionComponent<{ field: FieldConfig }> = ({ field }) => {
  const { name, label, type = 'text', required, maxLength } = field;
  const defaultMax = type === 'textarea' ? 3000 : 200;
  const rules: any[] = [
    { required, whitespace: required },
    { max: maxLength || defaultMax },
  ];
  if (type === 'email') rules.push({ type: 'email' });
  // Optional: only checked when something is typed. Allows +27 82 123 4567 and (021) 123 4567.
  if (type === 'tel') {
    rules.push({
      pattern: /^[+(]?[0-9][0-9\s().-]{5,19}$/,
      message: 'Please enter a valid contact number',
    });
  }
  return (
    <Form.Item name={name} rules={rules}>
      {type === 'textarea' ? (
        <InputTextField placeholder={label.toUpperCase()} />
      ) : type === 'date' ? (
        <DateInput placeholder={label.toUpperCase()} maxLength={defaultMax} />
      ) : (
        <InputField
          placeholder={label.toUpperCase()}
          type={type === 'tel' ? 'tel' : undefined}
          inputMode={type === 'tel' ? 'tel' : undefined}
          autoComplete={type === 'tel' ? 'tel' : undefined}
        />
      )}
    </Form.Item>
  );
};

export default ContactForm;

const StyledForm = styled(Form)`
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
  padding: 0 24px;
  box-sizing: border-box;
  @media screen and (max-width: 767px) {
    padding: 0 8px;
  }
`;

const Intro = styled.p`
  text-align: center;
  max-width: 640px;
  margin: 0 auto 1.5rem;
  color: ${colors.whiteLight};
`;

const Fallback = styled.p`
  text-align: center;
  margin-top: 1rem;
  a {
    color: ${colors.primaryText};
  }
`;

const Title = styled.h1`
  width: 100%;
  height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-transform: uppercase;
  font-size: 40px;
  color: ${colors.white};
  font-family: ${fonts.title};
`;

const Feedback = styled.p<{ isError: boolean }>`
  color: ${({ isError }) =>
    isError ? colors.feedbackError : colors.feedbackSuccess};
  font-size: 16px;
`;
