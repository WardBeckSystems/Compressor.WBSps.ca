/*! Copyright (c) 2026 Ward-Beck Systems (Ward-Beck.com - Ward-Beck.ca). All rights reserved. */
/**
 * The COMPRESSOR rack's M466M Meter (the M466's meter module, 1976|9): the M467's face stripped of the gate (user,
 * 2026-12-06: "an M467 be stripped of all the gate stuff and be duplicated as the M466 Meter and bus selector"), its
 * edgewise VU made tall, and the three interlocked keys (the M467's COMP TIE) the bus the meter reads: OUT (0 VU =
 * −20 dBFS), IN, or GR (the compressor's and the limiter's gain reduction together, 0 = none, down as it works).
 * No DSP of its own: it stands beside its M466 and reads it (InsertFace.follows); the keys are kept in this browser.
 */

import type { InsertFace, Panel } from '../../src/modules/insert-rack';

const loudest = (dbs: number[] | undefined) => (dbs?.length ? Math.max(...dbs) : -120);

const M466M_PANEL: Panel = {
  w: 55.49, top: 196, bottom: 20,
  items: [
    { kind: 'vu', at: [19, 112], w: 26, h: 150, meter: 'vu' },
    { kind: 'text', at: [43, 150], s: 'BUS', size: 2.6 },
    { kind: 'push', key: 'bus', label: 'BUS: the output', at: [43, 138], d: 8.6, colour: 'white', value: 2 },
    { kind: 'text', at: [43, 130.4], s: 'OUT', size: 2.2 },
    { kind: 'push', key: 'bus', label: 'BUS: the input', at: [43, 119], d: 8.6, colour: 'white', value: 1 },
    { kind: 'text', at: [43, 111.4], s: 'IN', size: 2.2 },
    { kind: 'push', key: 'bus', label: 'BUS: gain reduction', at: [43, 100], d: 8.6, colour: 'white', value: 0 },
    { kind: 'text', at: [43, 92.4], s: 'GR', size: 2.2 },
    { kind: 'led', label: 'GR (reducing 1 dB or more)', at: [43, 76], colour: 'red', meter: 'gr' },
  ],
};

/** the M466M beside M466 `of` (its id: M466 → M466M, M466.2 → M466M.2) */
export const m466m = (of: string): InsertFace => ({
  id: of.replace('M466', 'M466M'), label: 'Meter', groups: [], panel: M466M_PANEL, follows: of, local: { bus: 0 },
  meters: (live, local) => {
    const gr = ((live?.meters.comp_gr_db as number) || 0) + ((live?.meters.lim_gr_db as number) || 0);
    const vu = local.bus === 2 ? loudest(live?.out_dbfs) + 20 : local.bus === 1 ? loudest(live?.in_dbfs) + 20 : -gr;
    return { vu, gr: gr >= 1 };
  },
});
