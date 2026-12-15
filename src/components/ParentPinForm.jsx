import React, { useLayoutEffect, useRef, useState } from 'react';
import { KeyRound } from 'lucide-react';

const errors = {
  format: ['Use four digits.', 'നാല് അക്കങ്ങൾ നൽകൂ.'],
  mismatch: ['The PINs differ. Enter the same PIN twice.', 'രണ്ട് PIN-കളും ഒരുപോലെയാകണം.'],
  incorrect: ['That PIN did not match. Try again.', 'PIN ശരിയല്ല. വീണ്ടും ശ്രമിക്കൂ.'],
  locked: [
    'Too many attempts. Try again in one minute.',
    'ഒരു മിനിറ്റ് കഴിഞ്ഞ് വീണ്ടും ശ്രമിക്കൂ.',
  ],
  missing: ['Set a parent PIN first.', 'ആദ്യം രക്ഷിതാവിന്റെ PIN സജ്ജമാക്കൂ.'],
  exists: ['A parent PIN is already set.', 'രക്ഷിതാവിന്റെ PIN നേരത്തേ സജ്ജമാക്കിയിട്ടുണ്ട്.'],
  retry: ['Please try again.', 'വീണ്ടും ശ്രമിക്കൂ.'],
  unavailable: [
    'Could not save or verify the PIN in this browser.',
    'ഈ ബ്രൗസറിൽ PIN സൂക്ഷിക്കാനോ പരിശോധിക്കാനോ കഴിഞ്ഞില്ല.',
  ],
};
export default function ParentPinForm({
  english,
  setup = false,
  submit,
  label,
  cancel,
  beforeFields,
  validate,
  children,
}) {
  const [pin, setPin] = useState('');
  const [repeat, setRepeat] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const mounted = useRef(true);
  useLayoutEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  async function handle(event) {
    event.preventDefault();
    if (busy || (validate && !validate())) return;
    setBusy(true);
    try {
      const result = await submit(pin, repeat);
      if (!mounted.current) return;
      setError(result === 'ok' ? '' : result);
      if (result !== 'mismatch') setPin('');
      setRepeat('');
    } catch {
      if (mounted.current) setError('unavailable');
    } finally {
      if (mounted.current) setBusy(false);
    }
  }
  function field(value, change, title) {
    return (
      <label>
        {title}
        <input
          type="password"
          inputMode="numeric"
          pattern="[0-9]{4}"
          maxLength={4}
          autoComplete={setup ? 'new-password' : 'current-password'}
          required
          value={value}
          onChange={(e) => change(e.target.value.replace(/\D/g, ''))}
        />
      </label>
    );
  }
  return (
    <form className="family-form" onSubmit={handle}>
      {beforeFields}
      {field(pin, setPin, english ? 'Parent PIN' : 'രക്ഷിതാവിന്റെ PIN')}
      {setup &&
        field(repeat, setRepeat, english ? 'Enter the PIN again' : 'PIN ഒരിക്കൽക്കൂടി നൽകൂ')}
      {children}
      {error && <p role="alert">{(errors[error] || errors.retry)[english ? 0 : 1]}</p>}
      <div className="family-actions">
        {cancel && (
          <button type="button" disabled={busy} onClick={cancel}>
            {english ? 'Cancel' : 'റദ്ദാക്കാം'}
          </button>
        )}
        <button className="family-primary" disabled={busy} type="submit">
          <KeyRound size={16} />
          {label}
        </button>
      </div>
    </form>
  );
}
