import { useState } from 'react';
import './contact.css';

// Opens the visitor's own email app, so the site needs no server.
export default function ContactForm({ email }: { email: string }) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [opened, setOpened] = useState(false);

  const submit = (event: { preventDefault(): void }) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Message from ${name} via your portfolio`);
    const body = encodeURIComponent(`${message}\n\n${name}`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setOpened(true);
  };

  return (
    <form className="contact" onSubmit={submit}>
      <label htmlFor="contact-name">Your name</label>
      <input id="contact-name" name="name" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} />
      <label htmlFor="contact-message">The role or project</label>
      <textarea id="contact-message" name="message" rows={4} required value={message} onChange={(e) => setMessage(e.target.value)} />
      <button className="button" type="submit">Write the email</button>
      <p role="status">
        {opened
          ? `Your email app should now be open with the message ready to send. If not, write to ${email}.`
          : 'This opens your email app with the message filled in.'}
      </p>
    </form>
  );
}
