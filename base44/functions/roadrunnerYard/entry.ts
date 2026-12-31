// ── THE YARD'S ONE DOOR ───────────────────────────────────────────────────────
// A book kept on one phone cannot tell a man with four trucks where any of them is. This
// function is the smallest wire that fixes that, and it is deliberately one-way: a phone may
// push a packet, and only the keeper's signed-in account may read the road back. Nothing is
// ever sent down to a cab, so a phone left on a seat gives up nothing but what is already on
// it, and a board that carries a customer's paperwork cannot exist.
//
// The code is the whole of the phone's authority. It is a shared secret, and it is honest to
// say so: whoever holds it can report to that yard. They cannot read a single row, they cannot
// change one, and they cannot discover another yard's code — those three doors are shut here,
// not by the database, because the database only ever sees the service role.
import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';

// No I, no O, no 0, no 1: a code that gets read down a phone or typed off a card must not be
// able to become a different code.
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const newCode = () =>
  Array.from({ length: 8 }, () => CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]).join('');

const text = (value, max) => String(value ?? '').trim().slice(0, max);
const count = (value) => {
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 && n < 10000 ? Math.floor(n) : 0;
};

// `filter` with options answers with a page on some SDK versions and a plain list on others.
// One small reader so neither shape can turn into a silent empty board.
const rowsOf = (page) => (Array.isArray(page) ? page : page?.items || []);

const LAMPS = ['red', 'amber', 'green', 'off'];

export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    const body = await req.json().catch(() => ({}));
    const action = text(body.action, 20);

    // ── A PHONE REPORTS ────────────────────────────────────────────────────────
    // No sign-in: a driver will not make an account to tick a box, and asking him to would be
    // the friction that stops the thing being used. The code is the check, and it is checked
    // against a real yard before a single row is written.
    if (action === 'push') {
      const code = text(body.code, 12).toUpperCase();
      const phoneKey = text(body.phone_key, 60);
      if (!code || !phoneKey) {
        return Response.json({ error: 'A code and a phone key are needed to report.' }, { status: 400 });
      }
      const { items: yards } = await base44.asServiceRole.entities.RoadrunnerYard.filter(
        { code, active: true },
        { limit: 1 }
      ).then((page) => ({ items: rowsOf(page) }));
      if (!yards.length) {
        return Response.json({ error: 'That code is not one this yard knows.' }, { status: 404 });
      }

      const packet = {
        yard_code: code,
        phone_key: phoneKey,
        driver: text(body.driver, 60),
        vehicle: text(body.vehicle, 20),
        job_no: text(body.job_no, 40),
        from: text(body.from, 60),
        to: text(body.to, 60),
        lamp: LAMPS.includes(body.lamp) ? body.lamp : 'off',
        pod: body.pod === true,
        invoiced: body.invoiced === true,
        paid: body.paid === true,
        jobs_today: count(body.jobs_today),
        seen_at: new Date().toISOString(),
      };

      const { items: held } = await base44.asServiceRole.entities.RoadrunnerRoad.filter(
        { yard_code: code, phone_key: phoneKey },
        { limit: 1 }
      ).then((page) => ({ items: rowsOf(page) }));

      const saved = held.length
        ? await base44.asServiceRole.entities.RoadrunnerRoad.update(held[0].id, packet)
        : await base44.asServiceRole.entities.RoadrunnerRoad.create(packet);

      return Response.json({ ok: true, seen_at: saved.seen_at });
    }

    // ── A PHONE SENDS A POD ───────────────────────────────────────────────────
    // The second thing a phone may push, and the only one that carries a picture. It is sent
    // by an explicit press on one job and never by itself, because podStore.js is right that a
    // signature should not wander — but it is also right that a paper which never reaches the
    // office cannot be invoiced, and a board reading ticks a driver typed is a comfortable lie.
    //
    // What travels is the paper and the few facts needed to know what it is. What does not
    // travel is the customer, the rate and the invoice: a phone left on a seat must still give
    // up nothing that would let a stranger price a load.
    //
    // Re-sending replaces rather than piles up, keyed on the yard, the phone and the job, so a
    // man who takes a better photograph at the gate does not leave the office two dockets to
    // choose between.
    if (action === 'send_pod') {
      const code = text(body.code, 12).toUpperCase();
      const phoneKey = text(body.phone_key, 60);
      const jobNo = text(body.job_no, 40);
      const fileUri = text(body.file_uri, 400);
      if (!code || !phoneKey) {
        return Response.json({ error: 'A code and a phone key are needed to send a paper.' }, { status: 400 });
      }
      if (!jobNo) return Response.json({ error: 'A paper needs the job it proves.' }, { status: 400 });
      if (!fileUri) return Response.json({ error: 'There is no paper to send.' }, { status: 400 });

      const { items: yards } = await base44.asServiceRole.entities.RoadrunnerYard.filter(
        { code, active: true },
        { limit: 1 }
      ).then((page) => ({ items: rowsOf(page) }));
      if (!yards.length) {
        return Response.json({ error: 'That code is not one this yard knows.' }, { status: 404 });
      }

      const paper = {
        yard_code: code,
        phone_key: phoneKey,
        driver: text(body.driver, 60),
        vehicle: text(body.vehicle, 20),
        job_no: jobNo,
        from: text(body.from, 60),
        to: text(body.to, 60),
        signed_by: text(body.signed_by, 80),
        condition: ['clean', 'damaged', 'short'].includes(body.condition) ? body.condition : '',
        note: text(body.note, 500),
        taken_on: text(body.taken_on, 40),
        received_on: new Date().toISOString(),
        file_uri: fileUri,
        file_name: text(body.file_name, 160),
        bytes: count(body.bytes),
      };

      const { items: already } = await base44.asServiceRole.entities.RoadrunnerPod.filter(
        { yard_code: code, phone_key: phoneKey, job_no: jobNo },
        { limit: 1 }
      ).then((page) => ({ items: rowsOf(page) }));

      const saved = already.length
        ? await base44.asServiceRole.entities.RoadrunnerPod.update(already[0].id, paper)
        : await base44.asServiceRole.entities.RoadrunnerPod.create(paper);

      return Response.json({ ok: true, received_on: saved.received_on, pod_id: saved.id });
    }

    // ── THE OFFICE END ────────────────────────────────────────────────────────
    const user = await base44.auth.me().catch((e) => (e.status === 401 ? null : Promise.reject(e)));
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    const myYard = async () => {
      const { items } = await base44.asServiceRole.entities.RoadrunnerYard.filter(
        { keeper_email: user.email },
        { limit: 1 }
      ).then((page) => ({ items: rowsOf(page) }));
      return items[0] || null;
    };

    if (action === 'open') {
      const held = await myYard();
      if (held) return Response.json({ yard: held });
      const yard = await base44.asServiceRole.entities.RoadrunnerYard.create({
        code: newCode(),
        name: text(body.name, 60) || 'The yard',
        keeper_email: user.email,
        active: true,
      });
      return Response.json({ yard });
    }

    // ── A MAN LEAVES ──────────────────────────────────────────────────────────
    // Brian, 30 December: "what if he only has two one week and 5 next". Men come and go, and a
    // code that cannot be changed is a code still sitting on the phone of the man who walked.
    // This is the only revoke there is, and it says so rather than pretending to be a roster:
    // the old code stops opening the yard the moment this returns, and every phone has to be
    // given the new link once. The board is cleared with it, because a frozen row for a man who
    // is no longer on the firm is noise and not history — his own sheet stays on his phone.
    if (action === 'rotate') {
      const yard = await myYard();
      if (!yard) return Response.json({ error: 'There is no yard on this account.' }, { status: 404 });
      const updated = await base44.asServiceRole.entities.RoadrunnerYard.update(yard.id, {
        code: newCode(),
      });
      await base44.asServiceRole.entities.RoadrunnerRoad.deleteMany({ yard_code: yard.code });
      return Response.json({ yard: updated });
    }

    if (action === 'read') {
      const yard = await myYard();
      if (!yard) return Response.json({ yard: null, roads: [], pods: [], now: new Date().toISOString() });
      const roads = rowsOf(
        await base44.asServiceRole.entities.RoadrunnerRoad.filter(
          { yard_code: yard.code },
          { sort: '-seen_at', limit: 40 }
        )
      );
      const pods = rowsOf(
        await base44.asServiceRole.entities.RoadrunnerPod.filter(
          { yard_code: yard.code },
          { sort: '-received_on', limit: 40 }
        )
      );
      return Response.json({ yard, roads, pods, now: new Date().toISOString() });
    }

    // ── SENDING A PAPER ON ────────────────────────────────────────────────────
    // A POD that cannot leave the office is only half a paper. This mails one to an address the
    // keeper types — a customer's accounts department, an insurer, a claim — with the file that
    // is already in the app's own private storage attached.
    //
    // Two doors are shut here on purpose, and both are about a keeper not being able to use this
    // as a way of mailing the app's files to a stranger. The paper must be one this yard
    // actually received: the pod is looked up by id and its yard_code must match the caller's own
    // yard, so no other yard's paper and no other file can be named. And the send is recorded on
    // the paper, so the same docket cannot quietly go out twice.
    if (action === 'email_pod') {
      const yard = await myYard();
      if (!yard) return Response.json({ error: 'There is no yard on this account.' }, { status: 404 });

      const podId = text(body.pod_id, 60);
      const to = text(body.to, 200);
      if (!podId || !to) return Response.json({ error: 'A paper and an address are needed.' }, { status: 400 });
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) {
        return Response.json({ error: 'That is not an email address.' }, { status: 400 });
      }

      const pod = await base44.asServiceRole.entities.RoadrunnerPod.get(podId).catch(() => null);
      if (!pod || pod.yard_code !== yard.code) {
        return Response.json({ error: 'That paper is not on this yard.' }, { status: 404 });
      }
      if (!pod.file_uri) return Response.json({ error: 'That paper has no file on it.' }, { status: 400 });

      const sent = await base44.asServiceRole.integrations.Core.SendEmail({
        to,
        subject: `Proof of delivery — job ${pod.job_no || ''}`.trim(),
        text: [
          `The signed proof of delivery for job ${pod.job_no || '(no number)'} is attached.`,
          pod.from || pod.to ? `Run: ${[pod.from, pod.to].filter(Boolean).join(' to ')}` : '',
          pod.signed_by ? `Signed by: ${pod.signed_by}` : 'No name was written at the gate.',
          pod.condition ? `The drop was recorded as: ${pod.condition}.` : '',
          pod.note ? `Driver's note: ${pod.note}` : '',
          pod.taken_on ? `Photographed: ${pod.taken_on}` : '',
          '',
          'Sent from the yard, with the paper the driver took at the gate.',
        ].filter(Boolean).join('\n'),
        attachments: [{ filename: pod.file_name || 'pod.jpg', file_url: pod.file_uri }],
        category: 'transactional',
      });

      if (sent && sent.success === false) {
        return Response.json({ error: sent.message || 'That address cannot be reached from this app.' }, { status: 400 });
      }

      const alreadySent = Array.isArray(pod.sent_to) ? pod.sent_to : [];
      await base44.asServiceRole.entities.RoadrunnerPod.update(pod.id, {
        sent_to: [...alreadySent, { to, sent_on: new Date().toISOString() }].slice(-20),
      });

      return Response.json({ ok: true, to });
    }

    return Response.json({ error: 'Unknown action.' }, { status: 400 });
  } catch (error) {
    if (error.status === 429) {
      const { headers } = error.originalError?.response ?? error.response ?? error;
      return Response.json(
        { error: error.message },
        { status: 429, headers: { 'Retry-After': headers?.get?.('retry-after') ?? '60' } }
      );
    }
    return Response.json({ error: error.message }, { status: 500 });
  }
}