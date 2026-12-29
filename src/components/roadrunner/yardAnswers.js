import { money } from '@/components/roadrunner/invoiceTotals';

// ── THE ANSWERS THAT DO NOT NEED THE AERIAL ───────────────────────────────────
// The yard could already be asked anything, and to word the answer it sent a summary of the
// book — customers' names, job numbers, rates — off the phone to a model. For a man whose
// order book is his living, that is the one thing in the whole product worth being uneasy
// about, and it is exactly the thing he asked me to keep clear of: no big tech, no bank, no
// government, nothing looking over his shoulder.
//
// So the questions he actually asks, in a layby, standing beside a wagon, are answered here
// instead: on the handset, from his own records, by addition and subtraction he can check.
// No network, no model, no summary leaving the phone. The open question — "draft a week I can
// send a customer" — still goes to a model, because wording is what a model is for, and the
// screen says plainly which of the two answered him.
//
// Nothing here writes. Nothing here guesses. A figure printed is a figure in the book.

const today = () => new Date().toISOString().slice(0, 10);

// Dates on this book arrive three ways: typed by a phone's date field, typed as the paper
// writes them (06/10/2026), or not at all. Only the first two can be counted, and an
// unreadable date is left out rather than guessed into the total.
const dayOf = (value) => {
  const text = String(value ?? '').trim();
  if (!text) return '';
  const iso = text.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (iso) return `${iso[1]}-${iso[2]}-${iso[3]}`;
  const uk = text.match(/^(\d{1,2})[/.](\d{1,2})[/.](\d{4})$/);
  if (uk) return `${uk[3]}-${uk[2].padStart(2, '0')}-${uk[1].padStart(2, '0')}`;
  return '';
};

const daysAway = (day) => {
  if (!day) return null;
  const then = new Date(`${day}T00:00:00Z`).getTime();
  const now = new Date(`${today()}T00:00:00Z`).getTime();
  if (Number.isNaN(then)) return null;
  return Math.round((then - now) / 86400000);
};

const has = (text, words) => words.some((word) => text.includes(word));

const unpaid = (invoices) =>
  invoices.filter((ticket) => String(ticket?.status ?? '').toLowerCase() !== 'paid');

const owedAnswer = ({ invoices }) => {
  const open = unpaid(invoices);
  if (!open.length) {
    return invoices.length
      ? { answer: 'Nothing is owed. Every ticket on the book says paid.', lines: [] }
      : { answer: 'There are no tickets on the book yet, so nothing is owed.', lines: [] };
  }
  const total = open.reduce((sum, ticket) => sum + (Number(ticket?.total) || 0), 0);
  const late = open.filter((ticket) => {
    const days = daysAway(dayOf(ticket?.due_on));
    return days !== null && days < 0;
  });
  const lateTotal = late.reduce((sum, ticket) => sum + (Number(ticket?.total) || 0), 0);
  const drafts = open.filter((ticket) => String(ticket?.status ?? '').toLowerCase() === 'draft');

  const answer = [
    `${money(total)} is owed on ${open.length} ${open.length === 1 ? 'ticket' : 'tickets'}.`,
    late.length ? `${money(lateTotal)} of it is already past its due date.` : 'None of it is past its due date yet.',
    drafts.length ? `${drafts.length} of those are still drafts and have not gone out.` : '',
  ].filter(Boolean).join(' ');

  const lines = open
    .slice()
    .sort((a, b) => (dayOf(a?.due_on) || '9999').localeCompare(dayOf(b?.due_on) || '9999'))
    .slice(0, 6)
    .map((ticket) => {
      const days = daysAway(dayOf(ticket?.due_on));
      const when = ticket?.due_on
        ? days !== null && days < 0
          ? `due ${ticket.due_on}, ${Math.abs(days)} days late`
          : `due ${ticket.due_on}`
        : 'no due date';
      return `${ticket.invoice_number || 'no number'} · ${ticket.customer_name || 'no customer'} · ${money(ticket.total)} · ${when}`;
    });

  return { answer, lines };
};

const papersAnswer = ({ jobs }) => {
  const waiting = jobs.filter((job) => !job?.pod_returned);
  if (!jobs.length) return { answer: 'The sheet is empty, so there are no papers outstanding.', lines: [] };
  if (!waiting.length) return { answer: 'Every job on the sheet has its POD in. Nothing is outstanding.', lines: [] };
  const alsoUnbilled = waiting.filter((job) => !job?.invoice_sent);
  const answer = [
    `${waiting.length} ${waiting.length === 1 ? 'job is' : 'jobs are'} waiting on a POD.`,
    alsoUnbilled.length ? `${alsoUnbilled.length} of those have not been invoiced either.` : '',
  ].filter(Boolean).join(' ');

  const lines = waiting.slice(0, 6).map((job) =>
    `${job.job_no || 'no number'} · ${job.customer || 'no customer'} · ${job.date_accepted || 'no date'} · ${job.driver || 'unnamed'} · ${job.vehicle_reg || 'no reg'}`
  );
  return { answer, lines };
};

const datesAnswer = ({ vehicles }) => {
  const all = [];
  for (const vehicle of vehicles) {
    const name = vehicle?.reg || vehicle?.plate || vehicle?.name || 'unnamed';
    for (const line of vehicle?.lines || []) {
      const day = dayOf(line?.date);
      const away = daysAway(day);
      if (away === null) continue;
      all.push({ name, label: line?.name || line?.label || 'a date', day, away });
    }
  }
  if (!all.length) {
    return { answer: 'No dates are typed on the wagons yet, so there is nothing to watch.', lines: [] };
  }
  const soon = all.filter((item) => item.away >= 0 && item.away <= 60).sort((a, b) => a.away - b.away);
  const past = all.filter((item) => item.away < 0).sort((a, b) => b.away - a.away);
  if (!soon.length && !past.length) {
    return { answer: 'Nothing on the wagons falls due in the next two months.', lines: [] };
  }
  const answer = [
    soon.length ? `${soon.length} ${soon.length === 1 ? 'date falls' : 'dates fall'} due in the next two months.` : '',
    past.length ? `${past.length} ${past.length === 1 ? 'has' : 'have'} already gone by.` : '',
  ].filter(Boolean).join(' ');

  const lines = [...past.slice(0, 3), ...soon.slice(0, 3)].map((item) =>
    `${item.name} · ${item.label} · ${item.day} · ${item.away < 0 ? `${Math.abs(item.away)} days ago` : `in ${item.away} days`}`
  );
  return { answer, lines };
};

const todayAnswer = (data) => {
  const { jobs, invoices } = data;
  const papersOut = jobs.filter((job) => !job?.pod_returned).length;
  const toInvoice = jobs.filter((job) => job?.pod_returned && !job?.invoice_sent).length;
  const late = unpaid(invoices).filter((ticket) => {
    const days = daysAway(dayOf(ticket?.due_on));
    return days !== null && days < 0;
  });

  const parts = [
    papersOut ? `${papersOut} ${papersOut === 1 ? 'POD is' : 'PODs are'} still out` : '',
    toInvoice ? `${toInvoice} ${toInvoice === 1 ? 'job is' : 'jobs are'} ready to invoice` : '',
    late.length ? `${late.length} ${late.length === 1 ? 'ticket is' : 'tickets are'} past its due date` : '',
  ].filter(Boolean);

  if (!parts.length) {
    return { answer: 'Nothing on the book is asking for you today. Every POD is in and every ticket is square.', lines: [] };
  }

  const lines = [
    ...jobs.filter((job) => !job?.pod_returned).slice(0, 2).map((job) => `POD out · ${job.job_no || 'no number'} · ${job.customer || 'no customer'}`),
    ...jobs.filter((job) => job?.pod_returned && !job?.invoice_sent).slice(0, 2).map((job) => `To invoice · ${job.job_no || 'no number'} · ${job.customer || 'no customer'}`),
    ...late.slice(0, 2).map((ticket) => `Late · ${ticket.invoice_number || 'no number'} · ${ticket.customer_name || 'no customer'} · ${money(ticket.total)}`),
  ];

  return { answer: `${parts.join('. ')}.`, lines };
};

// The four standing questions, in the order a man asks them. Anything else — a draft for a
// customer, an argument with a rate — is wording, and goes to the model instead.
export const answerLocally = (question, data) => {
  const text = String(question ?? '').toLowerCase();
  if (!text.trim()) return null;

  if (has(text, ['owe', 'owed', 'unpaid', 'chase', 'debt', 'how late', 'paid me', 'money on the book'])) return owedAnswer(data);
  if (has(text, ['paper', 'pod', 'proof of delivery', 'signature', 'missing', 'outstanding'])) return papersAnswer(data);
  if (has(text, ['dates', 'mot', 'service', 'tax', 'tacho', 'calibrat', 'expir', 'test due', 'due on the wagons'])) return datesAnswer(data);
  if (has(text, ['today', 'needs me', 'first', 'what next'])) return todayAnswer(data);

  return null;
};

export default answerLocally;