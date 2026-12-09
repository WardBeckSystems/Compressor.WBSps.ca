/*! Copyright (c) 2016 Tony Kuzub. All rights reserved. Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). Distribution and reuse, in part or in any form, is strictly frowned upon; usage and permissions: 1@like.audio */
/**
 * The M466 exploded into three new modules (user, 2026-12-09: "explode the M466 into some sub modules M466L just
 * the limiter and VU meter needs makeup gain knob M466D is just the de esser", "M466C is just the compression
 * circuit", "they are all new modules that did not exist", "the DSP is the same as the M466 just split UI"). The
 * M466's own DSP, only its circuit in (Ward-Beck-Plugin-Core inserts m466parts.rs); its knobs and keys as the M466's.
 */

import type { InsertFace, Panel, PanelItem } from '../../src/modules/insert-rack';

const W = 57, C = W / 2, L = 15, R = 42;
const ins = (y: number): PanelItem[] => [
  { kind: 'push', key: 'insert', label: 'INS (in / out)', at: [C, y], d: 10, colour: 'white' },
  { kind: 'text', at: [C, y - 8.5], s: 'INS', size: 2.3 },
];
const makeup = (at: [number, number]): PanelItem[] => [
  { kind: 'knob', key: 'makeup_db', label: 'MAKEUP', at, d: 12, min: 0, max: 20, step: 0.5, unit: 'dB', scale: [[0, '0'], [10, '10'], [20, '+20']] },
  { kind: 'text', at: [at[0], at[1] - 11.5], s: 'MAKEUP', size: 2.3 },
];

/** M466L: the limiter and a VU on its output, MAKEUP after it */
const M466L_PANEL: Panel = {
  w: W, top: 199, bottom: 20,
  items: [
    { kind: 'led', label: 'LIMIT 12 dB', at: [L, 192.6], colour: 'amber', meter: 'led12' },
    { kind: 'text', at: [L - 7, 192.6], s: '12' },
    { kind: 'text', at: [L, 186.9], s: 'LIMIT', size: 2.3 },
    { kind: 'led', label: 'LIMIT 6 dB', at: [L, 181.2], colour: 'green', meter: 'led6' },
    { kind: 'text', at: [L - 7, 181.2], s: '6' },
    { kind: 'knob', key: 'sens_db', label: 'SENS', at: [R, 184], d: 11, cap: 'white', min: -8, max: 10, step: 0.5, unit: 'dB', scale: [[-8, '-8'], [0, '0'], [10, '+10']] },
    { kind: 'text', at: [R, 173.6], s: 'SENS' },
    { kind: 'knob', key: 'lim_thld_db', label: 'LIMIT THLD', at: [L, 160], d: 11, cap: 'yellow', min: 0, max: 20, step: 0.5, unit: 'dB', scale: [[0, '0'], [8, '8'], [12, '12'], [20, '+20']] },
    { kind: 'text', at: [L, 149.4], s: 'LIMIT THLD', size: 2.3 },
    { kind: 'knob', key: 'lim_rls_s', label: 'RLS', at: [R, 160], d: 11, cap: 'yellow', min: 0.1, max: 5, log: true, unit: 's', scale: [[0.1, '0.1'], [5, '5']] },
    { kind: 'text', at: [R, 149.4], s: 'RLS' },
    { kind: 'vu', at: [C, 100], w: 22, h: 80, meter: 'vu' },
    { kind: 'led', label: 'LIM', at: [L, 47], colour: 'red', meter: 'lim_led', when: ['insert'] },
    { kind: 'text', at: [L, 41], s: 'LIM', size: 2.3 },
    ...makeup([R, 47]),
    ...ins(31),
  ],
};

/** M466D: the de-esser, the compressor's detector through the DS-NG band; its knobs red (user, 2026-12-09: "the D esser
 *  should have red knobs") */
const M466D_PANEL: Panel = {
  w: W, top: 199, bottom: 20,
  items: [
    { kind: 'knob', key: 'ds_hz', label: 'DS-NG', at: [C, 172], d: 15, cap: 'red', min: 1000, max: 8000, log: true, unit: 'Hz', ticks: 13, scale: [[1000, '1kHz'], [8000, '8kHz']] },
    { kind: 'text', at: [C, 159], s: 'DS-NG' },
    { kind: 'knob', key: 'comp_thld_db', label: 'THLD', at: [L, 132], d: 11, cap: 'red', min: -20, max: 0, step: 0.5, unit: 'dB', scale: [[-20, '-20'], [-10, '10'], [0, '0']] },
    { kind: 'text', at: [L, 121.4], s: 'THLD' },
    { kind: 'knob', key: 'slope', label: 'RANGE', at: [R, 132], d: 11, cap: 'red', min: 1.5, max: 10, log: true, reverse: true, step: 0.1, fmt: (v) => `${v.toFixed(1)}:1`,
      scale: [[10, '10'], [3, '3'], [1.5, '1.5']] },
    { kind: 'text', at: [R, 121.4], s: 'RANGE' },
    { kind: 'knob', key: 'comp_rls_s', label: 'RLS', at: [C, 98], d: 11, cap: 'red', min: 0.1, max: 5, log: true, unit: 's', scale: [[0.1, '0.1'], [5, '5']] },
    { kind: 'text', at: [C, 87.4], s: 'RLS' },
    { kind: 'led', label: 'DS (taking the esses off)', at: [C, 66], colour: 'red', meter: 'comp_led', when: ['insert'] },
    { kind: 'text', at: [C, 59.5], s: 'DS', size: 2.3 },
    ...ins(36),
  ],
};

/** M466C: the compressor, and a VU with its GR / VU key (user, 2026-12-09: "each the m466C need a meter as well the
 *  meter needs a switch for gain reductions and VU"): out, gain reduction; in, the output */
const M466C_PANEL: Panel = {
  w: W, top: 199, bottom: 20,
  items: [
    { kind: 'knob', key: 'comp_thld_db', label: 'COMP THLD', at: [L, 184], d: 11, min: -20, max: 0, step: 0.5, unit: 'dB', scale: [[-20, '-20'], [-12, '12'], [-4, '4'], [0, '0']] },
    { kind: 'text', at: [L, 173.4], s: 'COMP THLD', size: 2.3 },
    { kind: 'knob', key: 'sens_db', label: 'SENS', at: [R, 184], d: 11, cap: 'white', min: -8, max: 10, step: 0.5, unit: 'dB', scale: [[-8, '-8'], [0, '0'], [10, '+10']] },
    { kind: 'text', at: [R, 173.4], s: 'SENS' },
    { kind: 'knob', key: 'slope', label: 'SLOPE', at: [L, 158], d: 11, cap: 'green', min: 1.5, max: 10, log: true, reverse: true, step: 0.1, fmt: (v) => `${v.toFixed(1)}:1`,
      scale: [[10, '10'], [5, '5'], [3, '3'], [2, '2'], [1.5, '1.5']] },
    { kind: 'text', at: [L, 147.4], s: 'SLOPE' },
    { kind: 'knob', key: 'comp_rls_s', label: 'RLS', at: [R, 158], d: 11, cap: 'green', min: 0.1, max: 5, log: true, unit: 's', scale: [[0.1, '0.1'], [5, '5']] },
    { kind: 'text', at: [R, 147.4], s: 'RLS' },
    { kind: 'led', label: 'COMP', at: [C - 5, 142], colour: 'red', meter: 'comp_led', when: ['insert'] },
    { kind: 'text', at: [C + 5, 142], s: 'COMP', size: 2.1 },
    { kind: 'vu', at: [C, 96], w: 22, h: 80, meter: 'vu' },
    // the meter's key: out GR, in VU (as the M466's GR / VU)
    { kind: 'push', key: 'meter_vu', label: 'GR / VU (out: gain reduction, in: the output)', at: [L, 50], d: 9.2, colour: 'white' },
    { kind: 'text', at: [L - 6.5, 43], s: 'GR', size: 2.2 },
    { kind: 'text', at: [L + 6.5, 43], s: 'VU', size: 2.2 },
    ...makeup([R, 50]),
    ...ins(31),
  ],
};

export const M466L: InsertFace = { id: 'M466L', label: 'LIMITER', groups: [], panel: M466L_PANEL };
export const M466D: InsertFace = { id: 'M466D', label: 'DE-ESSER', groups: [], panel: M466D_PANEL };
export const M466C: InsertFace = { id: 'M466C', label: 'COMP', groups: [], panel: M466C_PANEL };
