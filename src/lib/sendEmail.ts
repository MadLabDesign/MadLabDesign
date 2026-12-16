// Sends contact-form submissions to hello@madlab.design via Web3Forms
// (https://web3forms.com). The access key is public by design: it only lets a
// form post to the inbox it was created for. Set it in .env.local as
// VITE_WEB3FORMS_KEY.
const ENDPOINT = 'https://api.web3forms.com/submit';

/** Humans need longer than this to fill in a form; bots usually don't. */
export const MIN_FILL_MS = 4000;

const MAX_LINKS = 3;

export interface ContactPayload {
  subject: string;
  name: string;
  email: string;
  fields: { [key: string]: string | number | undefined };
}

/** Cheap client-side spam check: link-stuffed messages are almost always spam. */
export const looksLikeSpam = (values: { [key: string]: any }): boolean => {
  const text = Object.keys(values)
    .map(key => String(values[key] || ''))
    .join(' ');
  const links = text.match(/https?:\/\/|www\./gi) || [];
  return links.length > MAX_LINKS;
};

export const sendContactEmail = async ({
  subject,
  name,
  email,
  fields,
}: ContactPayload): Promise<void> => {
  const accessKey = import.meta.env.VITE_WEB3FORMS_KEY;
  if (!accessKey) {
    throw new Error('The contact form is not configured yet.');
  }

  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      ...fields,
      access_key: accessKey,
      subject,
      from_name: 'MadLab Design website',
      name,
      email,
      replyto: email,
      // Web3Forms rejects the submission server-side if this is true.
      botcheck: false,
    }),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.success) {
    throw new Error(data.message || 'Something went wrong. Please try again.');
  }
};
