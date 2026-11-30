import { useId, useState } from 'react';
import { wedding } from '../../data/wedding';
import { Button } from '../../components/ui/Button';
import { Lotus } from '../../components/motifs/Motifs';

const INITIAL = {
  name: '',
  phone: '',
  email: '',
  attending: '',
  guests: '1',
  events: wedding.events.filter((e) => e.highlight).map((e) => e.id),
  dietary: '',
  message: '',
};

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = 'Please enter your name.';
  if (v.phone.trim() && !/^[+\d][\d\s-]{7,}$/.test(v.phone.trim())) e.phone = 'Please enter a valid phone number.';
  if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Please enter a valid email address.';
  if (!v.attending) e.attending = 'Please let us know if you can attend.';
  if (v.attending === 'yes' && !v.events.length) e.events = 'Please choose at least one celebration.';
  return e;
}

async function submitRsvp(data) {
  const payload = { ...data, submittedAt: new Date().toISOString() };
  if (wedding.rsvp.endpoint) {
    const res = await fetch(wedding.rsvp.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error('Request failed');
    return;
  }
  // Prototype: no backend configured — keep a copy in this browser only.
  try {
    const key = 'wedding-rsvp';
    const prev = JSON.parse(localStorage.getItem(key) || '[]');
    localStorage.setItem(key, JSON.stringify([...prev, payload]));
  } catch {
    /* storage unavailable — still show confirmation */
  }
}

function Field({ id, label, error, children }) {
  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      <label htmlFor={id} className="field__label">
        {label}
      </label>
      {children}
      {error && (
        <p className="field__error" id={`${id}-err`}>
          {error}
        </p>
      )}
    </div>
  );
}

export function RsvpForm() {
  const uid = useId();
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | done | error

  const set = (k) => (e) => {
    const { value } = e.target;
    setValues((v) => ({ ...v, [k]: value }));
    setErrors((prev) => (prev[k] ? { ...prev, [k]: undefined } : prev)); // clear once corrected
  };
  const toggleEvent = (id) =>
    setValues((v) => ({
      ...v,
      events: v.events.includes(id) ? v.events.filter((x) => x !== id) : [...v.events, id],
    }));

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = e.currentTarget.querySelector(`[data-field="${Object.keys(errs)[0]}"]`);
      const details = first?.closest('details');
      if (details) details.open = true; // reveal an invalid optional field
      first?.focus();
      return;
    }
    setStatus('sending');
    try {
      await submitRsvp(values);
      setStatus('done');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'done') {
    const yes = values.attending === 'yes';
    return (
      <div className="rsvp__done" role="status">
        <Lotus className="rsvp__done-lotus" />
        <h3>Thank you, {values.name.split(' ')[0]}!</h3>
        <p>
          {yes
            ? 'We are overjoyed that you will be with us. We can’t wait to celebrate together.'
            : 'We will miss you dearly, and we are grateful for your blessings from afar.'}
        </p>
        <Button
          variant="outline"
          onClick={() => {
            setValues(INITIAL);
            setErrors({});
            setStatus('idle');
          }}
        >
          Submit another response
        </Button>
      </div>
    );
  }

  const id = (k) => `${uid}-${k}`;
  const aria = (k) => ({
    'aria-invalid': errors[k] ? true : undefined,
    'aria-describedby': errors[k] ? `${id(k)}-err` : undefined,
    'data-field': k,
  });

  return (
    <form className="rsvp__form" onSubmit={onSubmit} noValidate>
      <Field id={id('name')} label="Your name" error={errors.name}>
        <input id={id('name')} type="text" autoComplete="name" placeholder="Enter your full name" value={values.name} onChange={set('name')} {...aria('name')} />
      </Field>

      <fieldset className={`field choice ${errors.attending ? 'has-error' : ''}`}>
        <legend className="field__label">Will you attend?</legend>
        <div className="choice__options">
          {[
            ['yes', 'With joy, we will be there'],
            ['no', 'With regret, we cannot'],
          ].map(([val, text], i) => (
            <label key={val} className="choice__card">
              <input
                type="radio"
                name="attending"
                value={val}
                checked={values.attending === val}
                onChange={set('attending')}
                {...(i === 0 ? aria('attending') : {})}
              />
              <span>{text}</span>
            </label>
          ))}
        </div>
        {errors.attending && (
          <p className="field__error" id={`${id('attending')}-err`}>
            {errors.attending}
          </p>
        )}
      </fieldset>

      {values.attending === 'yes' && (
        <div className="rsvp__more">
          <Field id={id('guests')} label="Number of guests (including you)">
            <select id={id('guests')} value={values.guests} onChange={set('guests')}>
              {Array.from({ length: 8 }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>
          </Field>

          <fieldset className={`field ${errors.events ? 'has-error' : ''}`}>
            <legend className="field__label">Celebrations you will attend</legend>
            <div className="chips">
              {wedding.events.map((ev, i) => (
                <label key={ev.id} className="chip">
                  <input
                    type="checkbox"
                    checked={values.events.includes(ev.id)}
                    onChange={() => toggleEvent(ev.id)}
                    {...(i === 0 ? aria('events') : {})}
                  />
                  <span>{ev.name}</span>
                </label>
              ))}
            </div>
            {errors.events && (
              <p className="field__error" id={`${id('events')}-err`}>
                {errors.events}
              </p>
            )}
          </fieldset>
        </div>
      )}

      {values.attending && (
        <details className="rsvp__details">
          <summary>Add contact details or a message (optional)</summary>
          <div className="rsvp__extra">
            <div className="rsvp__row">
              <Field id={id('phone')} label="Phone / WhatsApp" error={errors.phone}>
                <input id={id('phone')} type="tel" autoComplete="tel" inputMode="tel" value={values.phone} onChange={set('phone')} {...aria('phone')} />
              </Field>
              <Field id={id('email')} label="Email" error={errors.email}>
                <input id={id('email')} type="email" autoComplete="email" value={values.email} onChange={set('email')} {...aria('email')} />
              </Field>
            </div>
            {values.attending === 'yes' && (
              <Field id={id('dietary')} label="Dietary requirements">
                <input id={id('dietary')} type="text" value={values.dietary} onChange={set('dietary')} />
              </Field>
            )}
            <Field id={id('message')} label="Blessings for the couple">
              <textarea id={id('message')} rows={3} value={values.message} onChange={set('message')} />
            </Field>
          </div>
        </details>
      )}

      {status === 'error' && (
        <p className="field__error rsvp__fail" role="alert">
          Sorry, something went wrong. Please try again or contact the family directly.
        </p>
      )}

      <div className="rsvp__submit">
        <Button type="submit" variant="primary" size="lg" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Submit RSVP'}
        </Button>
        <p className="rsvp__deadline">Kindly respond by {wedding.rsvp.deadline}</p>
      </div>
    </form>
  );
}
