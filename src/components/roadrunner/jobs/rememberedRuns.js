// ── THE RUNS YOU HAVE ALREADY DONE ────────────────────────────────────────────
// Taking in a job meant typing the same seven things again for a run the man does every
// week: the customer, the collection, the delivery, the way round, the wagon, the trailer
// and the hand. That is the screen he meets with a phone in one hand at the back of a
// trailer, and it was the slowest thing in the book.
//
// So the sheet remembers the runs already written on it, by the pair of places they went
// between. Nothing is stored twice and nothing is sent anywhere: this is a reading of the
// jobs the book already holds, and the newest one speaks for the run — a customer's address
// and a man's usual motor both change, and the newest is the one he last used.
//
// The rule the whole book keeps: it fills blanks only. A route he is halfway through
// correcting stays exactly as he corrected it, and a wagon that has since been taken off
// the fleet is never put back on a job.

const clean = (value) => String(value ?? '').trim();
const keyOf = (from, to) => `${from.toLowerCase()}|${to.toLowerCase()}`;

export function rememberedRuns(jobs) {
  const map = new Map();

  for (const job of jobs || []) {
    const from = clean(job.from);
    const to = clean(job.to);
    if (!from || !to) continue;

    const key = keyOf(from, to);
    const held = map.get(key) || {
      key, from, to,
      customer: '', via: '',
      vehicle_id: '', vehicle_reg: '',
      trailer_id: '', trailer_reg: '',
      driver_id: '', driver: '',
      last: '', count: 0,
    };
    held.count += 1;

    const written = clean(job.date_accepted) || clean(job.created_date);
    if (written >= held.last) {
      held.last = written;
      if (clean(job.customer)) held.customer = clean(job.customer);
      if (clean(job.via)) held.via = clean(job.via);
      if (job.vehicle_id) {
        held.vehicle_id = job.vehicle_id;
        held.vehicle_reg = clean(job.vehicle_reg);
      }
      if (job.trailer_id) {
        held.trailer_id = job.trailer_id;
        held.trailer_reg = clean(job.trailer_reg);
      }
      if (job.driver_id) {
        held.driver_id = job.driver_id;
        held.driver = clean(job.driver);
      }
    }

    map.set(key, held);
  }

  return [...map.values()].sort((a, b) => String(b.last).localeCompare(String(a.last)));
}

// What tapping a remembered run would write — blanks only. `fleet` is the ids of the wagons
// and trailers still on the book, so a motor sold in March is not put back on a job in April.
export function fillFromRun(draft, run, fleet = {}) {
  const blank = (value) => clean(value) === '';
  const patch = {};
  if (blank(draft.from)) patch.from = run.from;
  if (blank(draft.to)) patch.to = run.to;
  if (blank(draft.customer) && run.customer) patch.customer = run.customer;
  if (blank(draft.via) && run.via) patch.via = run.via;

  const onBook = (id, ids) => !ids || !ids.size || ids.has(id);
  if (blank(draft.vehicle_id) && run.vehicle_id && onBook(run.vehicle_id, fleet.vehicles)) {
    patch.vehicle_id = run.vehicle_id;
    patch.vehicle_reg = run.vehicle_reg;
  }
  if (blank(draft.trailer_id) && run.trailer_id && onBook(run.trailer_id, fleet.vehicles)) {
    patch.trailer_id = run.trailer_id;
    patch.trailer_reg = run.trailer_reg;
  }
  if (blank(draft.driver_id) && run.driver_id && onBook(run.driver_id, fleet.drivers)) {
    patch.driver_id = run.driver_id;
    patch.driver = run.driver;
  }

  return patch;
}