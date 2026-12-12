/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The COMPRESSOR rack's M406M Meter, beside the M406B (user, 2026-12-06), drawn from the module on the bench (user,
 * 2026-12-12: "this module here should be the template for the M406M meter"; photo in the M406M repo's PHOTOS/): the
 * vertical VU in a black recessed bezel, the yellow CP ON lamp key under it and two small black knobs. CP ON in: the VU
 * reads the M406B's gain reduction (0 = none, down as it compresses), out: its output (0 VU = the CAL knob's dBFS); the
 * key lights while it takes 1 dB or more. No DSP of its own: it reads the M406B it stands beside (InsertFace.follows).
 */

import type { InsertFace, Panel, PanelKnob } from '../../src/modules/insert-rack';
import { maskingTape, tapeStore } from '../../src/modules/masking-tape';

/** the meters' tapes, by module id (the same store as the M466M's) */
const meterTapes = tapeStore('xtm.meters');

const W = 55.49, C = W / 2;
/** the vertical VU, its one size on a 55.49 mm panel (insert-rack.ts vuSize) */
const [VW, VH] = [22, 80];
/** the two trims under the key, small knurled knobs with no legends, as on the module */
const trim = (key: string, label: string, at: [number, number], min: number, max: number, fmt: (v: number) => string): PanelKnob => ({
  kind: 'knob', key, label, at, d: 8.5, min, max, scale: [], fmt,
});

const M406M_PANEL: Panel = {
  w: W, top: 196, bottom: 20,
  items: [
    { kind: 'vu', at: [C, 146], w: VW, h: VH, meter: 'vu' },
    { kind: 'push', key: 'cp_on', label: 'CP ON (in: gain reduction, out: the output)', at: [C, 91], d: 16, colour: 'yellow', square: true, legend: ['CP', 'ON'], lamp: 'comp' },
    trim('cal', 'VU CAL (0 VU at dBFS)', [C, 71], -24, -14, (v) => `0 VU = ${v.toFixed(1)} dBFS`),
    trim('gr_scale', 'GR SCALE', [C, 55], 1, 2, (v) => `×${v.toFixed(2)}`),
    // masking tape four rows tall, as the M466M's (user, 2026-12-12), by the bottom screw
    { kind: 'html', key: 'tape', at: [C, 31], w: 46 },
  ],
};

/** the M406M beside M406B `of` (M406B → M406M, M406B.2 → M406M.2) */
export const m406m = (of: string): InsertFace => ({
  id: of.replace('M406B', 'M406M'), label: 'CP ON', groups: [], panel: M406M_PANEL, follows: of, local: { cp_on: true, cal: -20, gr_scale: 1 },
  tapes: meterTapes, tapeMax: 48,
  html: () => ({ tape: maskingTape(meterTapes, of.replace('M406B', 'M406M'), '', { cls: 'ir-tape ir-tape-4' }) }),
  meters: (live, local) => {
    const gr = (live?.meters.gr_db as number) || 0;
    const out = (live?.meters.out_dbfs as number) ?? -120;
    return { vu: local.cp_on ? -gr * +(local.gr_scale ?? 1) : out - +(local.cal ?? -20), comp: !!live?.meters.lamp && gr >= 1 };
  },
});
