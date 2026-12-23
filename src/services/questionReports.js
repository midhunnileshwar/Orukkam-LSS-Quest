const endpoint =
  import.meta.env.VITE_REPORT_URL ||
  'https://orukkam-question-reports.basicice128.chatgpt.site/api/report';
const prefix = 'orukkam_report_';
const pending = new Set();

// Whitelist the anonymous fields again when reading back a queued item.
function fields({ question, subject, round, number, language, reason, ticket, release }) {
  if (
    typeof question !== 'string' ||
    !/^[a-z0-9_]{1,72}$/.test(question) ||
    !['maths', 'evs', 'malayalam', 'english', 'gk', 'daily'].includes(subject) ||
    typeof round !== 'string' ||
    !/^(extra|mix|[1-9][0-9]?)$/.test(round) ||
    !Number.isSafeInteger(number) ||
    number < 1 ||
    number > 10000 ||
    !['ml', 'en'].includes(language) ||
    typeof reason !== 'string' ||
    (!['question', 'answer', 'options', 'language', 'media', 'other'].includes(reason) &&
      !/^options_[1-9][0-9]?$/.test(reason)) ||
    typeof ticket !== 'string' ||
    !/^[0-9a-f]{32}$/.test(ticket) ||
    typeof release !== 'string' ||
    !/^[0-9a-f]{40}$/.test(release)
  )
    throw new Error('Invalid question reference');
  return { question, subject, round, number, language, reason, ticket, release };
}

async function deliver(data) {
  if (pending.has(data.ticket)) return false;
  pending.add(data.ticket);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      signal: controller.signal,
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: JSON.stringify(data),
    });
    if (!response.ok || (await response.json()).received !== data.ticket) return false;
    try {
      localStorage.removeItem(prefix + data.ticket);
    } catch {
      /* A replay uses the same ticket. */
    }
    return true;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
    pending.delete(data.ticket);
  }
}

// Queue before starting the request so closing the tab or losing the connection is safe.
export async function sendReport(report, reason) {
  const data = fields({
    ...report,
    question: report.question.id,
    reason,
    release: __ORUKKAM_RELEASE__,
  });
  let stored = false;
  try {
    localStorage.setItem(prefix + data.ticket, JSON.stringify(data));
    stored = true;
  } catch {
    /* Private browsing may only allow immediate submission. */
  }
  if (await deliver(data)) return 'sent';
  if (stored) return 'queued';
  throw new Error('Could not save report');
}

export function startReportSync() {
  let syncing = false;
  async function sync() {
    if (syncing || document.hidden || !navigator.onLine) return;
    syncing = true;
    try {
      for (const key of Object.keys(localStorage).filter((key) => key.startsWith(prefix))) {
        let data;
        try {
          data = fields(JSON.parse(localStorage.getItem(key)));
        } catch {
          continue;
        }
        if (key !== prefix + data.ticket || pending.has(data.ticket)) continue;
        if (!(await deliver(data))) break;
      }
    } catch {
      /* Storage may be disabled. */
    } finally {
      syncing = false;
    }
  }
  sync();
  const interval = setInterval(sync, 120000);
  window.addEventListener('online', sync);
  document.addEventListener('visibilitychange', sync);
  return () => {
    clearInterval(interval);
    window.removeEventListener('online', sync);
    document.removeEventListener('visibilitychange', sync);
  };
}

// Copy only this report for offline review, with no answers, names or device identifiers.
export function downloadReport(report, reason) {
  const header = ['Subject', 'Round', 'Position', 'Question ID', 'Language', 'Issue', 'Release'];
  const { question, subject, round, number, language, release } = fields({
    ...report,
    question: report.question.id,
    reason,
    release: __ORUKKAM_RELEASE__,
  });
  const data = [subject, round, number, question, language, reason, release];
  const csv = '\uFEFF' + header.join(',') + '\r\n' + data.join(',');
  const anchor = document.createElement('a');
  anchor.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  anchor.download = 'Orukkam-' + question + '.csv';
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(anchor.href), 1500);
}
