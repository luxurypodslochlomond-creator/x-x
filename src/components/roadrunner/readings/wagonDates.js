// ── EVERY DATE ON EVERY MOTOR, IN THE ORDER THEY WILL STOP SOMETHING ──────────
// James's third note, 15 December: "look at integration of other data such as tachograph
// records, truck maintenance, trailer maintenance and compliance documents."
//
// The room read two of them. It asked the wagons for anything labelled like an inspection or
// like an MOT, and it read only those — so a trailer's test, an insurance renewal, an
// O-licence, a tacho calibration or a waste carrier registration could all lapse on a book
// whose whole job is to say what will stop a wagon first, and the room would not mention one
// of them. A trailer two days off its test is not a footnote: it is the load that does not go,
// and it is the paper a border asks for before it asks for anything else.
//
// So this reads every dated line off every wagon and trailer on the phone and puts them in the
// order a man needs them. Nothing is stored, nothing is invented and no interval is assumed: a
// line is a name he typed and a date he typed, and the book counts days from it.
import { daysUntil, lampFor } from '@/components/roadrunner/trucks/vehicleLamps';

const ORDER = { now: 0, soon: 1, unset: 2, clear: 3 };

export const datedLines = (vehicles = []) =>
  vehicles
    .flatMap((vehicle) =>
      (vehicle.lines || [])
        .filter((line) => line && line.due_on)
        .map((line) => ({
          id: `${vehicle.id}:${line.id || line.label || line.due_on}`,
          vehicle_id: vehicle.id,
          reg: vehicle.reg || vehicle.name || '',
          kind: vehicle.kind === 'trailer' ? 'trailer' : 'unit',
          label: line.label || '',
          due_on: line.due_on,
          days: daysUntil(line.due_on),
          lamp: lampFor(line.due_on).key,
        }))
    )
    .filter((row) => row.days !== null);

// Worst first. A line with no date is left out on purpose: it is already said on the wagon it
// belongs to, and repeating it here would bury the one that has actually run out.
export const worstDates = (vehicles = [], limit = 0) => {
  const rows = datedLines(vehicles).sort(
    (a, b) => ORDER[a.lamp] - ORDER[b.lamp] || a.days - b.days
  );
  return limit ? rows.slice(0, limit) : rows;
};

// The single date that will stop something first, which is what the verdict is built on.
export const nextDate = (vehicles = []) => worstDates(vehicles, 1)[0] || null;

// A fortnight is the point at which a slot can still be booked — the same judgement the lamps
// already make, counted here so the room can say it in one figure.
export const insideAFortnight = (rows = []) => rows.filter((row) => row.lamp === 'now').length;