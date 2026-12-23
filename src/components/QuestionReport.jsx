import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Flag, CircleCheck, Clock, X, Send } from 'lucide-react';
import { questionNarration } from '../utils/narration';
import { downloadReport, sendReport } from '../services/questionReports';
import './question-report.css';

const reasons = [
  ['question', 'Wrong or unclear question', 'ചോദ്യത്തിൽ പിശകുണ്ട്'],
  ['options', 'Problem with the choices', 'ഓപ്ഷനുകളിൽ പിശകുണ്ട്'],
  ['answer', 'Wrong answer key', 'ശരിയുത്തരം തെറ്റാണ്'],
];

export function ReportButton({ english, sent, onClick }) {
  const Icon = sent === 'queued' ? Clock : sent ? CircleCheck : Flag;
  return (
    <button
      type="button"
      className="report-question print:hidden"
      disabled={Boolean(sent)}
      onClick={onClick}
    >
      <Icon size={15} />
      {sent === 'queued'
        ? english
          ? 'Saved on device'
          : 'സേവ് ചെയ്തു'
        : sent
        ? english
          ? 'Reported'
          : 'റിപ്പോർട്ട് ചെയ്തു'
        : english
        ? 'Report a mistake'
        : 'തെറ്റ് അറിയിക്കാം'}
    </button>
  );
}

export function QuestionReport({ report, paused, onClose, onSent }) {
  const dialog = useRef(null);
  const [option, choose] = useState('');
  const [reason, select] = useState('');
  const [status, setStatus] = useState('ready');
  const busy = status === 'sending';
  const queued = status === 'queued';
  const en = report.language === 'en';
  const { question, number, choices } = report;
  const issue = reason === 'options' && option ? 'options_' + option : reason;
  useEffect(() => {
    const box = dialog.current;
    if (!paused) box.showModal();
    return () => box.close();
  }, [paused]);
  async function submit(event) {
    event.preventDefault();
    if (!reason || busy || status === 'sent') return;
    setStatus('sending');
    try {
      const outcome = await sendReport(report, issue);
      setStatus(outcome);
      onSent(question.id, outcome);
    } catch {
      setStatus('failed');
    }
  }
  return createPortal(
    <dialog
      className="report-dialog"
      ref={dialog}
      lang={en ? 'en' : 'ml'}
      aria-labelledby="report-title"
      onCancel={(event) => {
        event.preventDefault();
        if (!busy) onClose();
      }}
    >
      <button
        className="report-close"
        type="button"
        aria-label={en ? 'Close' : 'അടയ്ക്കൂ'}
        disabled={busy}
        onClick={onClose}
      >
        <X size={21} />
      </button>
      {status === 'sent' || queued ? (
        <section role="status">
          {queued ? (
            <Clock className="report-check" size={42} />
          ) : (
            <CircleCheck className="report-check" size={42} />
          )}
          <h2 id="report-title">
            {queued
              ? en
                ? 'Saved on this device'
                : 'ഇവിടെ സേവ് ചെയ്തു'
              : en
              ? 'Thanks for helping!'
              : 'നന്ദി കൂട്ടുകാരാ!'}
          </h2>
          <p>
            {queued
              ? en
                ? 'Not sent yet. Orukkam will try again when you are online.'
                : 'റിപ്പോർട്ട് ഇതുവരെ അയച്ചിട്ടില്ല. ഇന്റർനെറ്റ് ലഭിക്കുമ്പോൾ വീണ്ടും ശ്രമിക്കും.'
              : en
              ? 'Your report is in. We can now check this question.'
              : 'റിപ്പോർട്ട് ലഭിച്ചു. ഈ ചോദ്യം ഞങ്ങൾ പരിശോധിക്കാം.'}
          </p>
          {queued && (
            <button
              type="button"
              className="report-question mb-3"
              onClick={() => downloadReport(report, issue)}
            >
              {en ? 'Save CSV copy' : 'CSV പകർപ്പ് എടുക്കാം'}
            </button>
          )}
          <button className="report-send" onClick={onClose}>
            {en ? 'Go back' : 'തിരികെ പോകാം'}
          </button>
        </section>
      ) : (
        <form onSubmit={submit}>
          <h2 id="report-title">{en ? 'What needs a check?' : 'എന്താണ് പ്രശ്നം?'}</h2>
          <p className="report-preview">
            {number}. {questionNarration(question)}
          </p>
          <fieldset disabled={busy}>
            <legend className="sr-only">{en ? 'Choose a reason' : 'കാരണം തിരഞ്ഞെടുക്കൂ'}</legend>
            {reasons.map(([key, english, ml]) => (
              <label key={key}>
                <input
                  type="radio"
                  name="reason"
                  value={key}
                  checked={reason === key}
                  onChange={() => select(key)}
                />
                {en ? english : ml}
              </label>
            ))}
            {reason === 'options' && choices?.length > 0 && (
              <select
                aria-label={en ? 'Which option?' : 'ഏത് ഓപ്ഷൻ?'}
                value={option}
                onChange={(event) => choose(event.target.value)}
              >
                <option value="">
                  {en ? 'Which option? (optional)' : 'ഏത് ഓപ്ഷൻ? (വേണമെങ്കിൽ)'}
                </option>
                {choices.map((item, index) => (
                  <option key={index} value={question.options.indexOf(item) + 1}>
                    {item.text || item}
                  </option>
                ))}
              </select>
            )}
          </fieldset>
          <p>
            {en ? 'Your name and score stay on this device.' : 'നിന്റെ പേരും സ്കോറും അയയ്ക്കില്ല.'}
          </p>
          {status === 'failed' && (
            <p role="alert">
              {en
                ? 'Delivery not confirmed. Check your connection and retry.'
                : 'റിപ്പോർട്ട് ലഭിച്ചതായി ഉറപ്പാക്കാനായില്ല. ഇന്റർനെറ്റ് പരിശോധിച്ച് വീണ്ടും ശ്രമിക്കൂ.'}
            </p>
          )}
          <button className="report-send" type="submit" disabled={busy || !reason}>
            <Send size={17} />
            {busy
              ? en
                ? 'Sending…'
                : 'അയയ്ക്കുന്നു…'
              : en
              ? 'Send report'
              : 'റിപ്പോർട്ട് അയയ്ക്കാം'}
          </button>
        </form>
      )}
    </dialog>,
    document.body
  );
}
