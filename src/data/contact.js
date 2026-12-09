// Contact section content and form behaviour. Edit this file only.
//
// email: leave '' until you have a real address. The email row appears only when this is set.
// Social links (GitHub, LinkedIn, Instagram) come from src/data/socialLinks.js and also appear only when they have a URL.
// The endpoint comes from the VITE_CONTACT_ENDPOINT environment variable (see docs/CONTACT-SETUP.md).

const contact = {
  eyebrow: "LET'S CONNECT",
  headingLines: ['Have an idea?', "Let's make it happen."],
  intro:
    "Whether it's an interesting project, a collaboration, an opportunity or simply a conversation about technology and creativity, I'd love to hear from you.",
  email: 'dineshsuresh1002@gmail.com',
  channelsTitle: 'Reach me directly',

  form: {
    allRequired: 'All fields are required.',
    submit: 'Send message',
    sending: 'Sending…',
    minFillMs: 2000, // a message sent sooner than this after the form appeared is treated as automated
    timeoutMs: 15000, // give up waiting for the server after this long
    fields: {
      name: { label: 'Name', placeholder: 'Your name', min: 2, max: 80, autoComplete: 'name' },
      email: { label: 'Email', placeholder: 'you@example.com', max: 254, autoComplete: 'email' },
      subject: { label: 'Subject', placeholder: 'What would you like to talk about?', min: 3, max: 120, autoComplete: 'off' },
      message: { label: 'Message', placeholder: 'Tell me a little about your idea…', min: 10, max: 2000, rows: 6, autoComplete: 'off' },
    },
    messages: {
      required: {
        name: 'Please enter your name.',
        email: 'Please enter your email address.',
        subject: 'Please enter a subject.',
        message: 'Please write a message.',
      },
      tooShort: {
        name: 'Your name should be at least {min} characters.',
        subject: 'Your subject should be at least {min} characters.',
        message: 'Your message should be at least {min} characters.',
      },
      tooLong: 'This is too long. The limit is {max} characters.',
      emailInvalid: 'Please enter a valid email address, like name@example.com.',
    },
    status: {
      success: {
        title: 'Message sent',
        body: 'Thank you for reaching out. Your message has been sent.',
        again: 'Send another message',
      },
      errors: {
        network: 'Could not reach the server. Check your connection and try again.',
        timeout: 'The request took too long. Please try again.',
        http: 'The server could not accept your message (error {status}). Please try again later.',
        rateLimited: 'Too many attempts. Please wait a moment and try again.',
        spam: 'Your message could not be sent.',
        unconfigured: 'Your message was not sent, because the contact form is not connected to an email service yet.',
      },
      notices: {
        tooFast: 'Almost there. Please review your message and press send again.',
      },
      unconfigured: {
        title: 'The contact form is not connected yet',
        body: 'Messages cannot be sent from this page until an email service is configured.',
        alternatives: 'In the meantime, you can reach me via',
      },
    },
  },
};

export default contact;
