import { useRef, useState } from 'react';
import ChapterPage, { Chapter } from '../ChapterPage';
import { WEB3FORMS_ACCESS_KEY } from '../../config/contact';
import { submitContact } from '../../submitContact';
import './contact-editorial.css';

const initialForm = {
  name: '',
  email: '',
  message: '',
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Contact = () => {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [submitFailed, setSubmitFailed] = useState(false);
  const sendingRef = useRef(false);

  const validateForm = () => {
    const nextErrors = {};

    if (formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }

    if (!emailPattern.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }

    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((current) => ({
        ...current,
        [name]: '',
      }));
    }

    if (status) {
      setStatus('');
      setSubmitFailed(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (sendingRef.current) return;

    const nextErrors = validateForm();

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitFailed(true);
      setStatus('Please check the highlighted fields.');
      event.currentTarget.elements.namedItem(Object.keys(nextErrors)[0])?.focus();
      return;
    }

    const botcheck = event.currentTarget.elements.namedItem('botcheck').checked;
    setErrors({});
    setSubmitFailed(false);
    sendingRef.current = true;
    setIsSending(true);
    setStatus('Sending your message…');

    try {
      await submitContact({ ...formData, botcheck }, WEB3FORMS_ACCESS_KEY);
      setFormData(initialForm);
      setStatus('Thank you! Your message has been sent. I will get back to you soon.');
    } catch (error) {
      setSubmitFailed(true);
      setStatus(error.message);
    } finally {
      sendingRef.current = false;
      setIsSending(false);
    }
  };

  return (
    <div className="contact-editorial">
    <ChapterPage>
      <Chapter label="Contact — get in touch">
        <div className="contact-cover" data-reveal="up">
          <p className="contact-kicker">Contact / Open to the next chapter</p>
          <h1 className="contact-title">LET’S TALK<span>something good.</span></h1>
          <div className="contact-cover-bottom">
            <p>Have a role, a project or an idea? I’m open to junior software engineering opportunities in Thessaloniki or remotely. Let’s see what we can build together.</p>
            <span className="contact-availability"><i aria-hidden="true" /> Available for opportunities</span>
          </div>
          <div className="contact-channels">
            <a href="mailto:kostassitaras1@gmail.com"><small>01 / Email</small><span>kostassitaras1@gmail.com <b aria-hidden="true">↗</b></span></a>
            <a href="https://www.linkedin.com/in/konstantinos-sitaras-731407253/" target="_blank" rel="noreferrer"><small>02 / LinkedIn</small><span>Let’s connect <b aria-hidden="true">↗</b></span></a>
            <a href="https://github.com/KostasSitaras" target="_blank" rel="noreferrer"><small>03 / GitHub</small><span>Behind the builds <b aria-hidden="true">↗</b></span></a>
          </div>
        </div>
      </Chapter>
      <Chapter label="Send a message">
        <div className="contact-compose">
          <div className="contact-compose-intro" data-reveal="up">
            <p className="contact-kicker">A note, not a formality / 01—03</p>
            <h2>YOUR NEXT<br />IDEA STARTS<br /><em>right here.</em></h2>
            <p>Tell me what you’re building, or who you’re looking for. I’ll get back to you by email.</p>
            <span className="contact-compose-mark" aria-hidden="true">↗</span>
          </div>

          <form data-reveal="up" onSubmit={handleSubmit} noValidate aria-busy={isSending} className="contact-form">
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden="true" />
            <div>
              <label htmlFor="name" className="contact-field-label">
                <span aria-hidden="true">01</span> Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                disabled={isSending}
                required
                value={formData.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'name-error' : undefined}
                className="contact-field"
                placeholder="Your name"
                maxLength={80}
              />
              {errors.name && (
                <p id="name-error" className="contact-error">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="contact-field-label">
                <span aria-hidden="true">02</span> Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                inputMode="email"
                autoCapitalize="none"
                spellCheck={false}
                autoComplete="email"
                disabled={isSending}
                required
                value={formData.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'email-error' : undefined}
                className="contact-field"
                placeholder="you@example.com"
                maxLength={120}
              />
              {errors.email && (
                <p id="email-error" className="contact-error">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="message" className="contact-field-label">
                <span aria-hidden="true">03</span> Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                disabled={isSending}
                required
                value={formData.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
                className="contact-field"
                placeholder="Tell me a little about the opportunity or project…"
                maxLength={2000}
              />
              <div className="mt-2 flex items-start justify-between gap-4">
                <div>
                  {errors.message && (
                    <p id="message-error" className="contact-error">
                      {errors.message}
                    </p>
                  )}
                </div>
                <p className="contact-count">{formData.message.length}/2000</p>
              </div>
            </div>

            <div className="contact-submit-row">
              <button
                type="submit"
                disabled={isSending}
                className="contact-submit"
              >
                {isSending ? 'Sending…' : 'Send message'} <span aria-hidden="true">↗</span>
              </button>

              {status && (
                <p
                  className={`contact-status ${submitFailed ? 'contact-error' : ''}`}
                  role="status"
                  aria-live="polite"
                >
                  {status}
                </p>
              )}
            </div>
            <p className="contact-privacy">Your name, email and message are sent via Web3Forms to deliver your enquiry.</p>
          </form>
        </div>
      </Chapter>
    </ChapterPage>
    </div>
  );
};

export default Contact;
