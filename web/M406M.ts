/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The face of the M406M Meter in the COMPRESSOR rack. It is next to the M406B (user, 2026-12-06).
 *
 * It copies the module on the bench (user, 2026-12-12: "this module here should be the template for the M406M
 * meter"; photo in PHOTOS/ of the M406M repo):
 * - The vertical VU in a black recessed bezel.
 * - The yellow CP ON lamp key below it. In: the VU shows the gain reduction of the M406B (0 = none, down while it
 *   compresses). Out: the VU shows the output (0 VU = the dBFS of the CAL knob). The key lights while the gain
 *   reduction is 1 dB or more.
 * - Two small black knobs.
 *
 * It has no DSP. It reads the M406B next to it (InsertFace.follows).
 *
 * Why a separate file: each module face has its own file. Used by: index.ts.
 */

import type { InsertFace, Panel, PanelKnob } from '../../src/modules/insert-rack';
import { maskingTape, tapeStore } from '../../src/modules/masking-tape';

/** The masking tapes of the meters, by module id. Why: the M406M uses the same store as the M466M. */
const meterTapes = tapeStore('xtm.meters');

/** The width of the panel and its centre line, mm. */
const W = 55.49, C = W / 2;
/** The size of the vertical VU on a 55.49 mm panel (insert-rack.ts vuSize). */
const [VW, VH] = [22, 80];
/** Makes one of the two trims below the key: a small knurled knob with no legends. Why: the module has these trims. */
const trim = (key: string, label: string, at: [number, number], min: number, max: number, fmt: (v: number) => string): PanelKnob => ({
  kind: 'knob', key, label, at, d: 8.5, min, max, scale: [], fmt,
});

/** The M406M panel. Why: the face copies the module on the bench. */
const M406M_PANEL: Panel = {
  w: W, top: 196, bottom: 20,
  items: [
    { kind: 'vu', at: [C, 146], w: VW, h: VH, meter: 'vu' },
    { kind: 'push', key: 'cp_on', label: 'CP ON (in: gain reduction, out: the output)', at: [C, 91], d: 16, colour: 'yellow', square: true, legend: ['CP', 'ON'], lamp: 'comp' },
    trim('cal', 'VU CAL (0 VU at dBFS)', [C, 71], -24, -14, (v) => `0 VU = ${v.toFixed(1)} dBFS`),
    trim('gr_scale', 'GR SCALE', [C, 55], 1, 2, (v) => `×${v.toFixed(2)}`),
    // Masking tape four rows tall, as on the M466M (user, 2026-12-12), near the bottom screw.
    { kind: 'html', key: 'tape', at: [C, 31], w: 46 },
  ],
};

/** Makes the M406M for M406B `of` (M406B → M406M, M406B.2 → M406M.2). Why: index.ts puts one next to each M406B. */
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
