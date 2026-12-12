/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The COMPRESSOR rack's M466M Meter (the M466's meter module, 1976|9): the M467's face stripped of the gate (user,
 * 2026-12-06: "an M467 be stripped of all the gate stuff and be duplicated as the M466 Meter and bus selector"), its
 * edgewise VU as the M467's, and six interlocked keys the bus the meter reads: OUT (0 VU = −20 dBFS), IN, GR (the
 * compressor's and the limiter's gain reduction together, 0 = none, down as it works), VU (as the M466's GR / VU key
 * says), GATE (the gate in: the input after GAIN and SENS) and KEY (the key in).
 * No DSP of its own: it stands beside its M466 and reads it (InsertFace.follows); the keys are kept in this browser.
 */

import type { InsertFace, Panel } from '../../src/modules/insert-rack';
import { maskingTape, tapeStore, type TapeStore } from '../../src/modules/masking-tape';

/** the meters' own tapes, by module id (a sub-group's M466M writes on the sub-group's name instead) */
const meterTapes = tapeStore('xtm.meters');

const loudest = (dbs: number[] | undefined) => (dbs?.length ? Math.max(...dbs) : -120);

/** the six BUS keys (user, 2026-12-06: "the GR input and output and VU and Gate in and key in as switched inputs"),
 *  top to bottom: [value, legend, what it reads] */
const BUS: [number, string, string][] = [
  [2, 'OUT', 'the output (0 VU = −20 dBFS)'],
  [1, 'IN', 'the input'],
  [0, 'GR', 'gain reduction (compressor + limiter)'],
  [3, 'VU', "as the M466's own GR / VU key says"],
  [4, 'GATE', 'the gate in: what the dynamics hear, after GAIN and SENS'],
  [5, 'KEY', 'the key in: the KEY flow (rests when the module has none)'],
];

const M466M_PANEL: Panel = {
  w: 55.49, top: 196, bottom: 20,
  items: [
    // the M467's VU where the M467 has it (user, 2026-12-06: "should not have been scaled so big"), six keys beside it
    { kind: 'vu', at: [17.2, 152], w: 22, h: 80, meter: 'vu' },
    { kind: 'text', at: [35.7, 186], s: 'BUS', size: 2.3 },
    ...BUS.flatMap(([value, s, what], i): Panel['items'] => [
      { kind: 'push', key: 'bus', label: `BUS: ${what}`, at: [35.7, 179 - i * 10.4], d: 7.4, colour: 'white', value },
      { kind: 'text', at: [46.6, 179 - i * 10.4], s, size: 2 },
    ]),
    { kind: 'led', label: 'GR (reducing 1 dB or more)', at: [17.2, 100], colour: 'red', meter: 'gr' },
    // a piece of masking tape four rows tall (user, 2026-12-10: "The M466M needs a piece of masking tape that is 4 rows tall"),
    // below the M466's RLS beside it, down by the bottom screw (user, 2026-12-11: "should be below the RLS … closer to the screw")
    { kind: 'html', key: 'tape', at: [27.75, 29], w: 46 },
  ],
};

/** the M466M beside M466 `of` (its id: M466 → M466M, M466.2 → M466M.2); `tape` the name it carries: its store, id
 *  and the words shown unwritten (default: its own, blank) */
export const m466m = (of: string, tape?: { store: TapeStore; id: string; fallback: () => string }): InsertFace => ({
  id: of.replace('M466', 'M466M'), label: 'Meter', groups: [], panel: M466M_PANEL, follows: of, local: { bus: 0 },
  tapes: tape?.store ?? meterTapes, tapeMax: 48,
  html: () => ({ tape: maskingTape(tape?.store ?? meterTapes, tape?.id ?? of.replace('M466', 'M466M'), tape?.fallback() ?? '', { cls: 'ir-tape ir-tape-4' }) }),
  meters: (live, local) => {
    const s = live?.settings ?? {};
    const gr = ((live?.meters.comp_gr_db as number) || 0) + ((live?.meters.lim_gr_db as number) || 0);
    const out = loudest(live?.out_dbfs) + 20, inp = loudest(live?.in_dbfs) + 20;
    const vu = [
      () => -gr,                                                                        // GR
      () => inp,                                                                        // IN
      () => out,                                                                        // OUT
      () => (s.meter_vu ? out : -gr),                                                   // VU: the M466's key
      () => inp + ((s.pre_gain_db as number) || 0) + ((s.sens_db as number) || 0),     // GATE IN
      () => loudest(live?.key_dbfs) + 20,                                               // KEY IN
    ][Number(local.bus) || 0]?.() ?? -30;
    return { vu, gr: gr >= 1 };
  },
});
