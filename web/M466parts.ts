/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The M466 exploded into three new modules (user, 2026-12-09: "explode the M466 into some sub modules M466L just
 * the limiter and VU meter needs makeup gain knob M466D is just the de esser", "M466C is just the compression
 * circuit", "they are all new modules that did not exist", "the DSP is the same as the M466 just split UI"). The
 * M466's own DSP, only its circuit in (Ward-Beck-Plugin-Core inserts m466parts.rs); its knobs and keys as the M466's.
 */

import type { InsertFace, Panel, PanelItem } from '../../src/modules/insert-rack';
import { inY } from '../../Filters.WBSps.ca/web/kit';

/**
 * Every one on the M467's panel (user, 2026-12-09: "the 466 L C D need the meter in the same location as the M467 and
 * the knobs below it", "INS should be like the COMP button ... COMP then LIM then DEESS", "this should be across the
 * board the same location and styling"): the VU where the M467's is (top left), what it reads keyed to the right of
 * it, the knobs below in the M467's two columns (16.5 and 39 mm), and at the foot the module's own key as every
 * module has it: its name set letter over letter, the red key, a wire across, the lamp (lit: it is working).
 */
const W = 55.49, L = 16.5, R = 39, C = (L + R) / 2;
const P = { top: 196, bottom: 20 };
const FOOT = inY(P);
const vu: PanelItem = { kind: 'vu', at: [17.2, 152], w: 22, h: 80, meter: 'vu' };
const foot = (name: string, lamp: string): PanelItem[] => [
  { kind: 'text', at: [8, FOOT], s: name, size: 2.3, down: true },
  { kind: 'wire', from: [L, FOOT], to: [R, FOOT] },
  { kind: 'push', key: 'insert', label: `${name} (in / out)`, at: [L, FOOT], d: 8.8, colour: 'red' },
  { kind: 'led', label: name, at: [R, FOOT], colour: 'red', meter: lamp, when: ['insert'] },
];
const knob = (k: PanelItem, label: string): PanelItem[] => { const a = (k as { at: [number, number] }).at, d = (k as { d?: number }).d ?? 11; return [k, { kind: 'text', at: [a[0], +(a[1] - d - (d > 11 ? -2.4 : 0)).toFixed(2)], s: label, size: 2.3 }]; };
const makeup = (at: [number, number]): PanelItem[] =>
  knob({ kind: 'knob', key: 'makeup_db', label: 'MAKEUP', at, d: 11, min: 0, max: 20, step: 0.5, unit: 'dB', scale: [[0, '0'], [10, '10'], [20, '+20']] }, 'MAKEUP');
const sens = (at: [number, number]): PanelItem[] =>
  knob({ kind: 'knob', key: 'sens_db', label: 'SENS', at, d: 11, cap: 'white', min: -8, max: 10, step: 0.5, unit: 'dB', scale: [[-8, '-8'], [-4, '-4'], [0, '0'], [4, '+4'], [10, '+10']] }, 'SENS');

/** what every one has to the right of its VU, in the same places: SENS on top, its own key or lamps, MAKEUP */
/** every knob 1:1 where the M466 has it (user, 2026-12-09: "the position of the knobs on these M466 to be just 1:1 to
 *  where they are on the M466", "the SENS needs to be 1:1 from the 466"): the M466's places (M466.ts) moved across as
 *  it is (+5 mm); the LIM's two lower, where the COMP's are, as the VU stands where they were ("but lower in the case
 *  of the LIM"). MAKEUP (not on the M466) between SENS and the knobs, in the same place on all three. */
const X = 5, at = (x: number, y: number): [number, number] => [+(x + X).toFixed(2), y];
const SENS_AT = at(33.53, 181.17), MAKEUP_AT: [number, number] = [R, 140];
const THLD_AT = at(11.64, 73.35), SLOPE_AT = at(33.77, 85.85), RLS_AT = at(34, 51.93), DSNG_AT = at(33.77, 115.04);

/** M466L: the limiter, its VU on the output, LIMIT 12 / 6 lamps */
const M466L_PANEL: Panel = {
  w: W, ...P,
  items: [
    vu,
    ...sens(SENS_AT),
    { kind: 'led', label: 'LIMIT 12 dB', at: [R - 4, 164], colour: 'amber', meter: 'led12' },
    { kind: 'text', at: [R + 4, 164], s: '12' },
    { kind: 'led', label: 'LIMIT 6 dB', at: [R - 4, 158], colour: 'green', meter: 'led6' },
    { kind: 'text', at: [R + 4, 158], s: '6' },
    { kind: 'text', at: [R, 152.5], s: 'LIMIT', size: 2.3 },
    ...makeup(MAKEUP_AT),
    ...knob({ kind: 'knob', key: 'lim_thld_db', label: 'LIMIT THLD', at: THLD_AT, d: 11, cap: 'yellow', min: 0, max: 20, step: 0.5, unit: 'dB', scale: [[0, '0'], [4, '4'], [8, '8'], [12, '12'], [16, '16'], [20, '+20']] }, 'LIMIT THLD'),
    ...knob({ kind: 'knob', key: 'lim_rls_s', label: 'RLS', at: RLS_AT, d: 11, cap: 'yellow', min: 0.1, max: 5, log: true, unit: 's', scale: [[0.1, '0.1'], [5, '5']] }, 'RLS'),
    ...foot('LIM', 'lim_led'),
  ],
};

/** M466D: the de-esser (the compressor's detector through the DS-NG band), its knobs red; its VU what it takes off */
const M466D_PANEL: Panel = {
  w: W, ...P,
  items: [
    vu,
    ...sens(SENS_AT),
    ...makeup(MAKEUP_AT),
    ...knob({ kind: 'knob', key: 'ds_hz', label: 'DS-NG', at: DSNG_AT, d: 15, cap: 'red', min: 1000, max: 8000, log: true, unit: 'Hz', ticks: 13, scale: [[1000, '1kHz'], [8000, '8kHz']] }, 'DS-NG'),
    ...knob({ kind: 'knob', key: 'comp_thld_db', label: 'THLD', at: THLD_AT, d: 11, cap: 'red', min: -20, max: 0, step: 0.5, unit: 'dB', scale: [[-20, '-20'], [-16, '16'], [-12, '12'], [-8, '8'], [-4, '4'], [0, '0']] }, 'THLD'),
    ...knob({ kind: 'knob', key: 'slope', label: 'RANGE', at: SLOPE_AT, d: 11, cap: 'red', min: 1.5, max: 10, log: true, reverse: true, step: 0.1, fmt: (v) => `${v.toFixed(1)}:1`,
      scale: [[10, '10'], [5, '5'], [3, '3'], [2, '2'], [1.5, '1.5']] }, 'RANGE'),
    ...knob({ kind: 'knob', key: 'comp_rls_s', label: 'RLS', at: RLS_AT, d: 11, cap: 'red', min: 0.1, max: 5, log: true, unit: 's', scale: [[0.1, '0.1'], [5, '5']] }, 'RLS'),
    ...foot('DEESS', 'comp_led'),
  ],
};

/** M466C: the compressor; its VU with the GR / VU key (out: gain reduction, in: the output); SLOPE and RLS side by side */
const M466C_PANEL: Panel = {
  w: W, ...P,
  items: [
    vu,
    ...sens(SENS_AT),
    { kind: 'push', key: 'meter_vu', label: 'GR / VU (out: gain reduction, in: the output)', at: at(10.87, 99.51), d: 9.2, colour: 'white' },
    { kind: 'text', at: at(4.2, 92.3), s: 'GR', size: 2.2 },
    { kind: 'text', at: at(17.6, 92.3), s: 'VU', size: 2.2 },
    ...makeup(MAKEUP_AT),
    ...knob({ kind: 'knob', key: 'comp_thld_db', label: 'COMP THLD', at: THLD_AT, d: 11, min: -20, max: 0, step: 0.5, unit: 'dB', scale: [[-20, '-20'], [-16, '16'], [-12, '12'], [-8, '8'], [-4, '4'], [0, '0']] }, 'COMP THLD'),
    ...knob({ kind: 'knob', key: 'slope', label: 'SLOPE', at: SLOPE_AT, d: 11, cap: 'green', min: 1.5, max: 10, log: true, reverse: true, step: 0.1, fmt: (v) => `${v.toFixed(1)}:1`,
      scale: [[10, '10'], [5, '5'], [3, '3'], [2, '2'], [1.5, '1.5']] }, 'SLOPE'),
    ...knob({ kind: 'knob', key: 'comp_rls_s', label: 'RLS', at: RLS_AT, d: 11, cap: 'green', min: 0.1, max: 5, log: true, unit: 's', scale: [[0.1, '0.1'], [5, '5']] }, 'RLS'),
    ...foot('COMP', 'comp_led'),
  ],
};

export const M466L: InsertFace = { id: 'M466L', label: 'LIMITER', groups: [], panel: M466L_PANEL };
export const M466D: InsertFace = { id: 'M466D', label: 'DE-ESSER', groups: [], panel: M466D_PANEL };
export const M466C: InsertFace = { id: 'M466C', label: 'COMP', groups: [], panel: M466C_PANEL };
