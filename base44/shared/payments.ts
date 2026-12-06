// ── THE APP DOES NOT TAKE MONEY YET ────────────────────────────────────────────
// Brian, 6 December 2026: "we won't ever take payment like that... the app is not ready
// to take payment yet."
//
// So it does not. Every door to Stripe comes through a function, and every one of those
// functions reads this first. While it is shut, nothing on the site can start a payment:
// not a gift, not a supporter tier, not a subscription — and the person trying is told
// plainly that nothing has been charged, rather than meeting a broken button.
//
// One switch, in one place, on purpose. Opening it is a single word here, and every door
// works again exactly as it did before — no screen has to be found and edited, and no
// door can be left open by accident because somebody missed a page.
//
// The products' own paywalls are already closed on the site itself (the PetSounds51 wall,
// the CTRL51 pricing page and SORTED all have no checkout call at all). This is the
// server's own word on it, which is the only one that cannot be argued with.
export const PAYMENTS_OPEN = false;

// Said the same way everywhere: what has happened, and what has not.
export function paymentsShut() {
  return Response.json(
    {
      error: 'Payments are not open yet. Nothing has been charged, and no card details were taken.',
      payments_open: false,
    },
    { status: 503 }
  );
}