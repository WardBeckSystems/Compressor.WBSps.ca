/*! Copyright (c) 2016 Tony Kuzub. All rights reserved. Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). Distribution and reuse, in part or in any form, is strictly frowned upon; usage and permissions: 1@like.audio */
/**
 * The COMPRESSOR rack's M406M Meter, invented (user, 2026-12-06: "invent a M406M meter that goes right beside the
 * M406B"): the external GR / VU meter the M406B's manual asks for, on a panel of its own: the M467's edgewise VU, centred, that
 * reads as the M406B's VU / GR key says (VU: the output, 0 VU = −20 dBFS; GR: 0 = none, down as it compresses), and
 * a COMP lamp while it takes 1 dB or more. No DSP of its own: it reads the M406B it stands beside (InsertFace.follows).
 */

import type { InsertFace, Panel } from '../../src/modules/insert-rack';

const M406M_PANEL: Panel = {
  // the M467's panel, so its VU draws the M467's size, not scaled up (user, 2026-12-06: "but not scaled")
  w: 55.49, top: 196, bottom: 20,
  items: [
    { kind: 'vu', at: [27.75, 152], w: 22, h: 80, meter: 'vu' }, // the M467's VU size, centred (user, 2026-12-06: "should not have been scaled so big")
    { kind: 'led', label: 'COMP (1 dB or more)', at: [27.75, 40], colour: 'red', meter: 'comp' },
    { kind: 'text', at: [27.75, 33], s: 'COMP', size: 2.2 },
  ],
};

/** the M406M beside M406B `of` (M406B → M406M, M406B.2 → M406M.2) */
export const m406m = (of: string): InsertFace => ({
  id: of.replace('M406B', 'M406M'), label: 'GR / VU', groups: [], panel: M406M_PANEL, follows: of,
  meters: (live) => {
    const gr = (live?.meters.gr_db as number) || 0;
    const out = (live?.meters.out_dbfs as number) ?? -120;
    return { vu: live?.settings.meter_vu ? out + 20 : -gr, comp: !!live?.meters.lamp && gr >= 1 };
  },
});
