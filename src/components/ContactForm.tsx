import { useEffect, useState } from 'react';
import './contact.css';

// Opens the visitor's own email app, so the site needs no server.
export default function ContactForm({ email }: { email: string }) {
  const [name, setName] = useState('');
  const [task, setTask] = useState('');
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    // The time calculator suggests an opening line; never overwrite what was typed.
    const fill = (event: Event) => {
      const text = (event as CustomEvent<string>).detail;
      setTask((existing) => (existing === '' || existing.endsWith('It is: ') ? text : existing));
    };
    window.addEventListener('describe-task', fill);
    return () => window.removeEventListener('describe-task', fill);
  }, []);

  const submit = (event: { preventDefault(): void }) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Project enquiry from ${name}`);
    const body = encodeURIComponent(`${task}\n\n${name}`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setOpened(true);
  };

  return (
    <form className="contact" onSubmit={submit}>
      <label htmlFor="contact-name">Your name</label>
      <input id="contact-name" name="name" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} />
      <label htmlFor="contact-task">What would you like to stop doing by hand?</label>
      <textarea id="contact-task" name="task" rows={5} required value={task} onChange={(e) => setTask(e.target.value)} />
      <button className="button accent" type="submit">Write the email</button>
      <p role="status">
        {opened
          ? `Your email app should now be open with the message ready to send. If not, write to ${email}.`
          : 'This opens your email app with the message filled in.'}
      </p>
    </form>
  );
}
