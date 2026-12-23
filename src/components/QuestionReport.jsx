import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Flag, CircleCheck, Clock, X, Send } from 'lucide-react';
import { questionNarration } from '../utils/narration';
import { canDeliver, downloadReport, sendReport } from '../services/questionReports';
import './question-report.css';

const reasons = [
  ['answer', 'Wrong answer key', 'ശരിയുത്തരം തെറ്റാണ്'],
  ['question', 'Question is unclear or incorrect', 'ചോദ്യത്തിൽ പിശകുണ്ട്'],
  ['options', 'Problem with the choices', 'ഓപ്ഷനുകളിൽ പിശകുണ്ട്'],
  ['language', 'Spelling or translation', 'അക്ഷരത്തെറ്റ് / പരിഭാഷ'],
  ['media', 'Picture or sound', 'ചിത്രം / ശബ്ദം'],
  ['other', 'Something else', 'മറ്റൊരു പ്രശ്നം'],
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
  const [reason, select] = useState('');
  const [status, setStatus] = useState('ready');
  const busy = status === 'sending';
  const queued = status === 'queued';
  const en = report.language === 'en';
  const { question, number } = report;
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
      const outcome = await sendReport(report, reason);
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
                ? 'Not sent yet. Orukkam will retry when reporting is available and you open the app online.'
                : 'റിപ്പോർട്ട് ഇതുവരെ അയച്ചിട്ടില്ല. സൗകര്യം ലഭ്യമായ ശേഷം ഓൺലൈനിൽ ഒരുക്കം തുറക്കുമ്പോൾ വീണ്ടും ശ്രമിക്കും.'
              : en
              ? 'Your report is in. We can now check this question.'
              : 'റിപ്പോർട്ട് ലഭിച്ചു. ഈ ചോദ്യം ഞങ്ങൾ പരിശോധിക്കാം.'}
          </p>
          {queued && (
            <button
              type="button"
              className="report-question mb-3"
              onClick={() => downloadReport(report, reason)}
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
            {!canDeliver
              ? en
                ? 'Save to send later'
                : 'പിന്നീട് അയയ്ക്കാൻ സേവ് ചെയ്യാം'
              : busy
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
