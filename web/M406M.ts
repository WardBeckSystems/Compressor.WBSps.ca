/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The COMPRESSOR rack's M406M Meter, invented (user, 2026-12-06: "invent a M406M meter that goes right beside the
 * M406B"): the external GR / VU meter the M406B's manual asks for, on a panel of its own: a small square VU (square-vu.ts) that
 * reads as the M406B's VU / GR key says (VU: the output, 0 VU = −20 dBFS; GR: 0 = none, down as it compresses), and
 * a COMP lamp while it takes 1 dB or more. No DSP of its own: it reads the M406B it stands beside (InsertFace.follows).
 */

import type { InsertFace, Panel } from '../../src/modules/insert-rack';
import { maskingTape, tapeStore } from '../../src/modules/masking-tape';

/** the meters' tapes, by module id (the same store as the M466M's) */
const meterTapes = tapeStore('xtm.meters');

/** the square VU's width on the panel: 1.25 / 1.6 of the module, the panel 0.897 of the module */
const SQ = (55.49 * 1.25) / (1.6 * 0.897);

const M406M_PANEL: Panel = {
  // the M467's panel, so its VU draws the M467's size, not scaled up (user, 2026-12-06: "but not scaled")
  w: 55.49, top: 196, bottom: 20,
  items: [
    // the small square VU, 1.25" of the module's 1.6" (user, 2026-12-07: "a different VU meter … Small square", "it should
    // be 1.25" wide if the module is 1.6"): of the module, whose panel is 0.897 of it (inside its trims): 48.3 of 55.49
    { kind: 'vu', at: [27.75, 160], w: SQ, h: SQ, meter: 'vu', square: true },
    // the VU / GR key, moved here from the M406B (user, 2026-12-09): the M466's white key, GR left and VU right below it
    { kind: 'push', key: 'meter_vu', label: 'GR / VU (out: gain reduction, in: the output)', at: [27.75, 100], d: 9.2, colour: 'white' },
    { kind: 'text', at: [20.5, 92.8], s: 'GR', size: 2.2 },
    { kind: 'text', at: [35, 92.8], s: 'VU', size: 2.2 },
    { kind: 'led', label: 'COMP (1 dB or more)', at: [27.75, 66], colour: 'red', meter: 'comp' },
    { kind: 'text', at: [27.75, 59], s: 'COMP', size: 2.2 },
    // masking tape four rows tall, as the M466M's (user, 2026-12-12: "this needs masking tape as well"), by the bottom screw
    { kind: 'html', key: 'tape', at: [27.75, 29], w: 46 },
  ],
};

/** the M406M beside M406B `of` (M406B → M406M, M406B.2 → M406M.2) */
export const m406m = (of: string): InsertFace => ({
  id: of.replace('M406B', 'M406M'), label: 'GR / VU', groups: [], panel: M406M_PANEL, follows: of, local: { meter_vu: false },
  tapes: meterTapes, tapeMax: 48,
  html: () => ({ tape: maskingTape(meterTapes, of.replace('M406B', 'M406M'), '', { cls: 'ir-tape ir-tape-4' }) }),
  meters: (live, local) => {
    const gr = (live?.meters.gr_db as number) || 0;
    const out = (live?.meters.out_dbfs as number) ?? -120;
    return { vu: local.meter_vu ? out + 20 : -gr, comp: !!live?.meters.lamp && gr >= 1 };
  },
});
