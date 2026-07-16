import { send } from '@emailjs/browser';

const SERVICE_ID = process.env.REACT_APP_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
  throw new Error('Missing EmailJS environment variables');
}

export const emailjsService = {
  send: async (templateParams) => {
    await send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
  },
};
