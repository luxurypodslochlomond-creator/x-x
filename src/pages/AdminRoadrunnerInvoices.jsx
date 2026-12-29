import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import BookDoorLink from '@/components/roadrunner/BookDoorLink';
import { SkipMark } from '@/components/roadrunner/RoadrunnerMarks';
import RoadrunnerDeck from '@/components/roadrunner/RoadrunnerDeck';
import BookMobileActions from '@/components/roadrunner/BookMobileActions';
import BookSummary from '@/components/roadrunner/BookSummary';
import BookLead from '@/components/roadrunner/BookLead';
import InvoicePreview from '@/components/roadrunner/InvoicePreview';
import InvoiceEditor from '@/components/roadrunner/InvoiceEditor';
import InvoiceVersions from '@/components/roadrunner/InvoiceVersions';
import downloadInvoicePdf from '@/components/roadrunner/downloadInvoicePdf';
import downloadInvoiceWord from '@/components/roadrunner/downloadInvoiceWord';
import useNarrow from '@/components/roadrunner/useNarrow';
import { money, totalsOf } from '@/components/roadrunner/invoiceTotals';
import { dateOf } from '@/components/roadrunner/InvoiceSheet';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { mono, label } from '@/components/roadrunner/roadrunnerUi';
import SignButton from '@/components/roadrunner/SignButton';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import RoadrunnerShare from '@/components/roadrunner/RoadrunnerShare';
import { keepDraft, readDraft, dropDraft } from '@/components/roadrunner/draftKeeper';
// The book is kept on this device, not on a server behind a sign-in. See bookStore.js.
import { book } from '@/components/roadrunner/bookStore';
import StatementDesk from '@/components/roadrunner/StatementDesk';
import { isLate, daysLate } from '@/components/roadrunner/customerTotals';
import { draftJobLine, workLinks } from '@/components/roadrunner/workLinks';

// 'late' is not a status — it is a ticket that has gone out and not come back. It wears
// the record's ember so it can never be mistaken for one of the three states it sits beside.
const statusTone = { draft: '#6E6884', sent: '#4E8FD8', paid: '#5FB894', late: '#E2602A' };

// ── WHAT COUNTS AS A CHANGE ──
// Everything printed on the ticket, and nothing that is not. Comparing the stored
// record with what is about to be saved is what stops a version being kept for a save
// that changed nothing: a stack of identical copies is noise, not a record.
const KEPT_FIELDS = [
  'invoice_number', 'customer_name', 'customer_address', 'customer_email', 'customer_ref',
  'issued_on', 'due_on', 'vat_rate', 'status', 'notes', 'payment_details', 'reprice_note',
];

const fingerprint = (invoice) =>
  JSON.stringify([
    KEPT_FIELDS.map((key) => invoice?.[key] ?? ''),
    (invoice?.jobs || []).map((job) => [
      job.source_job_id, job.job_link_mode, job.date, job.job_no, job.description, job.goods,
      job.quantity, job.unit, job.unit_price, job.vat_rate, job.amount,
    ]),
    (invoice?.documents || []).map((doc) => [doc.file_uri, doc.name, doc.job_no, doc.source_job_id, doc.kind, doc.source_saved_at]),
    invoice?.payment_pack || null,
  ]);

// A photograph of a document, not a draft of one: written once, never tidied.
const keepVersion = async (before) => {
  const kept = {
    invoice_id: before.id,
    invoice_number: before.invoice_number || '',
    customer_name: before.customer_name || '',
    customer_email: before.customer_email || '',
    customer_address: before.customer_address || '',
    customer_ref: before.customer_ref || '',
    jobs: before.jobs || [],
    documents: before.documents || [],
    payment_pack: before.payment_pack || null,
    vat_rate: before.vat_rate ?? 0,
    subtotal: before.subtotal ?? 0,
    vat_amount: before.vat_amount ?? 0,
    total: before.total ?? 0,
    status: before.status || 'draft',
    notes: before.notes || '',
    payment_details: before.payment_details || '',
    reprice_note: before.reprice_note || '',
    saved_on: new Date().toISOString(),
  };
  if (before.issued_on) kept.issued_on = before.issued_on;
  if (before.due_on) kept.due_on = before.due_on;
  await book.RoadrunnerRevision.create(kept);
};

export default function AdminRoadrunnerInvoices() {
  const { t } = useRoadrunnerLanguage();
  const { search } = useLocation();
  const navigate = useNavigate();
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [draft, setDraft] = useState(null);
  const [saving, setSaving] = useState(false);
  const [busy, setBusy] = useState(false);
  const [wordBusy, setWordBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [confirming, setConfirming] = useState(null);
  const [revisions, setRevisions] = useState([]);
  const [sharing, setSharing] = useState(false);
  const sheetRef = useRef(null);
  const justSaved = useRef(false);
  const [kept, setKept] = useState(null);
  const narrow = useNarrow(760);

  const load = async () => {
    const page = await book.RoadrunnerInvoice.list({ sort: '-created_date' });
    setInvoices(Array.isArray(page) ? page : page.items || []);
  };

  const loadRevisions = async (invoiceId) => {
    if (!invoiceId) {
      setRevisions([]);
      return;
    }
    const page = await book.RoadrunnerRevision.filter(
      { invoice_id: invoiceId },
      { sort: '-saved_on', limit: 50 }
    );
    setRevisions(Array.isArray(page) ? page : page.items || []);
  };

  useEffect(() => {
    load().finally(() => setLoading(false));
  }, []);

  // ── THE TICKET THAT WAS STILL OPEN ───────────────────────────────────────────
  // The book keeps whatever was on the phone when the tab went. It is offered back on the
  // next visit rather than put straight on the screen, because a man opening the book to
  // start this week must not have last week's half-priced ticket put in front of him.
  useEffect(() => {
    setKept(readDraft());
  }, []);

  // Kept as he types, not when he presses anything. A save that only happens on save is
  // no use to the one case this exists for.
  useEffect(() => {
    if (!draft) return;
    if (justSaved.current) {
      justSaved.current = false;
      return;
    }
    keepDraft(draft);
  }, [draft]);

  const nextNumber = () => {
    const year = new Date().getFullYear();
    const nums = invoices
      .map((inv) => Number(String(inv.invoice_number || '').split('-').pop()))
      .filter((n) => !Number.isNaN(n));
    const next = (nums.length ? Math.max(...nums) : 0) + 1;
    return `RR-${year}-${String(next).padStart(4, '0')}`;
  };

  const startNew = (sourceJob = null) => {
    setNotice('');
    setConfirming(null);
    setRevisions([]);
    setDraft({
      invoice_number: nextNumber(),
      customer_name: sourceJob?.customer || '',
      customer_email: '',
      customer_address: '',
      customer_ref: '',
      issued_on: new Date().toISOString().slice(0, 10),
      due_on: '',
      jobs: sourceJob?.id ? [draftJobLine(sourceJob)] : [],
      documents: [],
      vat_rate: 20,
      status: 'draft',
      notes: '',
      payment_details: '',
      reprice_note: '',
    });
  };

  useEffect(() => {
    if (loading) return;
    const params = new URLSearchParams(search);
    const id = params.get('invoice');
    if (id) {
      const [record] = book.RoadrunnerInvoice.filter({ id });
      setDraft(record || null);
      setNotice(record ? '' : 'That invoice is not in this phone’s book.');
      if (record) loadRevisions(record.id);
    } else if (params.get('new') === '1') {
      const sourceId = params.get('sourceJob');
      const jobs = book.RoadrunnerJob.list();
      const sourceJob = sourceId ? jobs.find((job) => job.id === sourceId) : null;
      const linked = sourceJob ? workLinks(jobs, book.RoadrunnerInvoice.list()).get(sourceId) || [] : [];
      if (linked.length === 1) {
        setDraft(linked[0]);
        loadRevisions(linked[0].id);
      } else if (sourceId && (!sourceJob || linked.length > 1)) {
        setDraft(null);
        setNotice(sourceJob ? 'More than one invoice refers to this job. Review its links in papers.' : 'That source job is not on this device.');
      } else startNew(sourceJob);
    } else {
      setDraft(null);
    }
  }, [loading, search]);

  const open = (invoice) => {
    setNotice('');
    setConfirming(null);
    setDraft(invoice);
    loadRevisions(invoice.id);
  };

  // Saving used to close the invoice, so the next thing a haulier wanted — the PDF —
  // meant finding it again in the book. It stays open now, and says that it is saved.
  const save = async () => {
    if (!String(draft.customer_name || '').trim()) {
      setNotice('Who owes it? Put the customer name in before saving.');
      return;
    }
    if (!(draft.jobs || []).length) {
      setNotice('Add at least one job — the money is only ever the sum of the jobs.');
      return;
    }

    setNotice('');
    setSaving(true);
    try {
      const totals = totalsOf(draft);
      const payload = { ...draft, subtotal: totals.subtotal, vat_amount: totals.vat_amount, total: totals.total };

      // ── THE VERSION BEING REPLACED IS WRITTEN DOWN FIRST ──
      // An invoice that is quietly overwritten cannot be argued with later. Before the
      // live record moves, the one it is moving away from is copied whole — so the
      // original can always be produced, and a changed rate can be shown as a figure
      // instead of described in words.
      const before = draft.id ? book.RoadrunnerInvoice.filter({ id: draft.id })[0] : null;
      const replaced = Boolean(before) && fingerprint(before) !== fingerprint(payload);
      if (replaced) await keepVersion(before);

      const record = draft.id
        ? await book.RoadrunnerInvoice.update(draft.id, payload)
        : await book.RoadrunnerInvoice.create(payload);
      // Saved means saved: the device copy has done its job and is let go, so the book
      // never offers back a ticket that is already in it.
      justSaved.current = true;
      setDraft({ ...payload, ...record });
      dropDraft();
      await loadRevisions(record.id);
      await load();
      setNotice(
        replaced
          ? 'Saved. The previous version is kept. Linked jobs now read this invoice status.'
          : 'Saved on this device. Linked jobs now read this invoice status. Download and send the actual invoice and supporting files.'
      );
    } catch (error) {
      setNotice(error.message || 'The invoice did not save. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  // ── A NEW DOCUMENT OUT OF THE EDITS HE ASKED FOR ─────────────────────────────
  // The clerk could already change the ticket in front of him. What was missing is the
  // other half: a document that carries those changes — a new ticket, its own number, the
  // papers still attached, and a line on it saying what moved and what it was made from.
  // The ticket he was on is left exactly as it was, so nothing is lost by making one.
  const newFromEdits = async (edited, whys) => {
    if (!String(edited.customer_name || '').trim()) {
      setNotice('Who owes it? Put the customer name in before making a new ticket.');
      return;
    }
    if (!(edited.jobs || []).length) {
      setNotice('Add at least one job — the money is only ever the sum of the jobs.');
      return;
    }
    const from = edited.invoice_number || t('the ticket');
    const stamp = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    const said = (whys || []).filter(Boolean);
    const line = `${t('made on {date} from {number}, with the papers read and the changes you asked for', { date: stamp, number: from })}${said.length ? `\n${t('what moved')}: ${said.join('; ')}` : ''}`;

    const { id: _old, ...rest } = edited;
    const payload = {
      ...rest,
      invoice_number: nextNumber(),
      status: 'draft',
      notes: [line, edited.notes].filter(Boolean).join('\n\n'),
    };
    const totals = totalsOf(payload);
    const record = await book.RoadrunnerInvoice.create({
      ...payload,
      subtotal: totals.subtotal,
      vat_amount: totals.vat_amount,
      total: totals.total,
    });

    justSaved.current = true;
    dropDraft();
    await load();
    await loadRevisions(record.id);
    // Opened, not just saved: a new document he has to go looking for in the book is the
    // same dead end the reading had.
    setDraft(record);
    setNotice(
      t('{number} is on the book, made from {from} with those changes on it. {from} itself is untouched — download the new PDF, or send it on.', {
        number: record.invoice_number,
        from,
      })
    );
  };

  const download = async () => {
    setBusy(true);
    try {
      await downloadInvoicePdf(sheetRef.current, `${draft.invoice_number || 'roadrunner-invoice'}.pdf`);
    } finally {
      setBusy(false);
    }
  };

  // ── THE SAME TICKET, AS A DOCUMENT THE OFFICE CAN EDIT ──
  // The PDF is what the customer files; the Word copy is what the office works in when a
  // reference has to be corrected or a covering line added. It carries every line, the
  // papers, and the job behind each line — see downloadInvoiceWord.js.
  const downloadWord = async () => {
    setWordBusy(true);
    try {
      await downloadInvoiceWord(draft);
    } finally {
      setWordBusy(false);
    }
  };

  const remove = async (invoice) => {
    await book.RoadrunnerInvoice.delete(invoice.id);
    setConfirming(null);
    if (draft?.id === invoice.id) setDraft(null);
    await load();
  };

  const chip = (status) => ({
    fontFamily: mono,
    fontSize: narrow ? 12 : 9,
    letterSpacing: narrow ? 0 : '0.16em',
    textTransform: narrow ? 'none' : 'uppercase',
    color: narrow ? (status === 'late' ? 'rgb(var(--rr-ui-stop))' : RR.bone) : '#08070C',
    background: narrow ? 'transparent' : statusTone[status] || statusTone.draft,
    borderRadius: narrow ? 0 : 2,
    padding: narrow ? '3px 0' : '3px 7px',
  });

  return (
    <div className="rr-work-page rr-invoice-page" style={{ padding: narrow ? '20px 16px 28px' : '26px 18px 34px', color: RR.bone }}>
      <div className="rr-work-inner" style={{ maxWidth: 1160, margin: '0 auto' }}>
        {/* ── THE TICKET HE WAS ON WHEN THE PHONE WENT ──
            Offered, never opened for him: one line saying what it is, and two plates —
            bring it back, or let it go. Nothing has been saved to the book, and the line
            says so, because a man should know exactly what he is picking up. */}
        {kept && !draft ? (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: 10,
              padding: '11px 12px',
              marginBottom: 16,
              background: RR.panel,
              border: `1px solid ${RR.steel}`,
              borderLeft: `3px solid ${RR.amber}`,
              borderRadius: 3,
            }}
          >
            <span style={{ flex: '1 1 190px', minWidth: 0, fontSize: 13, lineHeight: 1.55, color: RR.dim }}>
              {t('{number} was still open on this phone. It never reached the book.', {
                number: kept.draft.invoice_number || t('a ticket'),
              })}
            </span>
            <SignButton
              size="sm"
              tone="lit"
              onClick={() => {
                setDraft(kept.draft);
                if (kept.draft.id) loadRevisions(kept.draft.id);
                setKept(null);
              }}
            >
              {t('Bring it back')}
            </SignButton>
            <SignButton
              size="sm"
              tone="quiet"
              onClick={() => {
                dropDraft();
                setKept(null);
              }}
            >
              {t('Let it go')}
            </SignButton>
          </div>
        ) : null}

        {notice ? (
          <div style={{ borderLeft: `2px solid ${RR.amber}`, paddingLeft: 11, fontSize: 13, lineHeight: 1.55, marginBottom: 18, color: RR.dim }}>
            {t(notice)}
          </div>
        ) : null}

        {/* ── WHAT IT IS COMES BEFORE THE FIGURES ──
            Opening the book for the first time gave you three £0.00 and the word
            Roadrunner, and nothing on the screen said what the thing was for. So the one
            line goes above the figures, every time, including when the book is empty —
            a man should never have to work out what he is looking at from a nought. */}
        {/* ── THE SHEET COMES BEFORE THE MONEY ──
            James, 15 December: a job is written down and worked before it is ever priced.
            So the book points at the sheet from its own front, in the same plate the rest of
            the book uses, rather than the sheet hiding at an address nobody was told. */}
        {draft || loading ? null : (
          <div className="rrf-book-shortcuts" style={{ display: 'flex', gap: 9, flexWrap: 'wrap', marginBottom: 16 }}>
            <BookDoorLink to="/roadrunner/jobs">{t('the job sheet')}</BookDoorLink>
            <BookDoorLink to="/roadrunner/readings">{t('the readings')}</BookDoorLink>
          </div>
        )}

        {draft || loading ? null : <BookLead narrow={narrow} />}
        {narrow && !draft && !loading ? <BookMobileActions editing={false} onNew={startNew} onShare={() => setSharing(true)} /> : null}

        {draft ? (
          <>
            {/* ── THE DOCKET HEAD ──
                One line that says which ticket you are standing in, and the customer it is
                owed by underneath. No picture of a road, no second badge: the masthead has
                already said whose book this is, and a man editing a price does not need to
                be sold the product again. */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', paddingBottom: 13, borderBottom: `1px solid ${RR.steel}`, marginBottom: 20 }}>
              <span style={{ fontFamily: mono, fontWeight: 800, fontSize: narrow ? 15 : 17, letterSpacing: '0.02em', color: RR.amber }}>
                {draft.invoice_number || '—'}
              </span>
              <span style={chip(draft.status)}>{t(draft.status || 'draft')}</span>
              <span style={{ flex: 1, minWidth: 0, fontSize: 13.5, color: RR.dim, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {draft.customer_name || t('No customer yet')}
              </span>
            </div>

            <div style={{ display: 'grid', gap: narrow ? 26 : 22, gridTemplateColumns: narrow ? 'minmax(0, 1fr)' : 'repeat(auto-fit, minmax(430px, 1fr))', alignItems: 'start' }}>
              <div style={{ minWidth: 0 }}>
                <InvoiceEditor draft={draft} onChange={setDraft} narrow={narrow} onNewTicket={newFromEdits} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 10, marginBottom: 10 }}>
                  <div style={label}>{t('what they receive')}</div>
                  <button
                    type="button"
                    onClick={downloadWord}
                    disabled={wordBusy}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      padding: '2px 0',
                      cursor: 'pointer',
                      fontFamily: mono,
                      fontSize: 9,
                      fontWeight: 700,
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: RR.amber,
                      textDecoration: 'underline',
                    }}
                  >
                    {t(wordBusy ? 'making the word copy…' : 'word copy')}
                  </button>
                </div>
                <InvoicePreview sheetRef={sheetRef} invoice={draft} />
              </div>
            </div>
            <InvoiceVersions revisions={revisions} currentTotal={totalsOf(draft).total} narrow={narrow} />
          </>
        ) : loading ? (
          <div style={{ ...label, padding: '48px 0' }}>{t('loading the book…')}</div>
        ) : invoices.length === 0 ? (
          /* ── AN EMPTY BOOK IS NOT AN EMPTY SCREEN ──
             It used to be a grey box saying "No invoices yet". That is a dead end. The
             figures still print at zero, so the panel reads as a real instrument with
             nothing on it yet, and the one thing to do is already lit at the bottom. */
          <>
            {/* The words first, the instrument underneath. Landing on three £0.00 is
                landing on a machine that has nothing in it; landing on the one thing to
                do is landing on a book that is waiting. */}
            <div style={{ fontSize: narrow ? 23 : 19, lineHeight: 1.25, fontWeight: 800, letterSpacing: '-0.015em', maxWidth: '22ch', color: RR.bone }}>
              {t('No invoices yet.')}
            </div>
            <div style={{ fontSize: 13.5, lineHeight: 1.65, color: RR.dim, marginTop: 9, maxWidth: '34ch' }}>
              {t('Add the jobs, price them, download the PDF, send it.')}
            </div>
            {/* No readout on an empty book. Three figures at zero are not information,
                they are a machine idling — the words above already say what to do. */}

          </>
        ) : (
          <>
            <BookSummary invoices={invoices} narrow={narrow} />
            <div style={{ borderTop: `1px solid ${RR.steel}` }}>
              {invoices.map((invoice) => (
                <div
                  key={invoice.id}
                  style={{ borderBottom: `1px solid ${RR.steel}`, padding: narrow ? '14px 0' : '15px 0', display: 'flex', flexWrap: 'wrap', gap: narrow ? 10 : 14, alignItems: 'center', justifyContent: 'space-between' }}
                >
                  <div style={{ flex: '1 1 190px', minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 9, flexWrap: 'wrap' }}>
                      <span style={{ fontFamily: mono, fontWeight: 800, fontSize: 13, color: RR.amber }}>
                        {invoice.invoice_number}
                      </span>
                      <span style={chip(invoice.status)}>{t(invoice.status || 'draft')}</span>
                      {/* ── THE ONE THING A MAN OPENS THE BOOK TO FIND OUT ──
                          The book said what a ticket was worth and when it was issued, and
                          never said which of them had gone out and not come back. Only a
                          ticket that has actually been sent can be late: a draft with an old
                          date on it is unfinished, not owed. */}
                      {invoice.status === 'sent' && isLate(invoice) ? (
                        <span style={chip('late')}>
                          {daysLate(invoice) === 1
                            ? t('1 day late')
                            : t('{count} days late', { count: daysLate(invoice) })}
                        </span>
                      ) : null}
                    </div>
                    <div style={{ fontSize: narrow ? 15 : 14.5, marginTop: 5, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {invoice.customer_name || t('No customer yet')}
                    </div>
                    <div style={{ fontSize: 10.5, color: RR.faint, marginTop: 4, fontFamily: mono, letterSpacing: '0.05em' }}>
                      {t('{count} jobs · issued {date}', { count: (invoice.jobs || []).length, date: dateOf(invoice.issued_on) })}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginLeft: 'auto' }}>
                    <span style={{ fontFamily: mono, fontSize: narrow ? 17 : 16, fontWeight: 800, letterSpacing: '-0.02em' }}>{money(invoice.total)}</span>
                    {confirming === invoice.id ? (
                      <>
                        <SignButton size="sm" tone="stop" onClick={() => remove(invoice)}>
                          {t('Delete')}
                        </SignButton>
                        <SignButton size="sm" tone="quiet" onClick={() => setConfirming(null)}>
                          {t('Keep')}
                        </SignButton>
                      </>
                    ) : (
                      <>
                        <SignButton size="sm" tone="plate" onClick={() => open(invoice)}>
                          {t('Edit')}
                        </SignButton>
                        <button
                          onClick={() => setConfirming(invoice.id)}
                          title={t('Delete')}
                          aria-label={t('Delete')}
                          style={{ background: 'transparent', border: 'none', color: RR.faint, cursor: 'pointer', padding: 4, lineHeight: 0 }}
                        >
                          <SkipMark size={15} tone="currentColor" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* ── THE ACCOUNT, NOT JUST THE TICKETS ──
                A pile of invoices cannot answer what a customer's accounts department
                actually asks: what is outstanding, and what is late. One line per
                customer, and one sheet that settles it. */}
            <StatementDesk invoices={invoices} narrow={narrow} />
          </>
        )}
      </div>

      {/* The deck is fixed to the bottom of a phone, so the last field on the sheet — the line
          that says a rate moved — was sitting behind it. Room is made for the deck instead. */}


      {!narrow || draft ? <RoadrunnerDeck
        narrow={narrow}
        editing={Boolean(draft)}
        total={draft ? totalsOf(draft).total : null}
        busy={busy}
        saving={saving}
        onNew={startNew}
        onBack={() => {
          setDraft(null);
          if (search) navigate('/roadrunner/book', { replace: true });
        }}
        onDownload={download}
        onSave={save}
        onShare={() => setSharing(true)}
      /> : null}

      <RoadrunnerShare open={sharing} onClose={() => setSharing(false)} />
    </div>
  );
}