/*! Copyright (c) 2026 Ward-Beck Systems (Ward-Beck.com - Ward-Beck.ca). All rights reserved. */
/**
 * The COMPRESSOR rack: the Ward-Beck dynamics modules as inserts on the router's inputs, each the module's
 * own Rust DSP (its MODULES.DYNAMICS.<Mxxx> repo, the same crate as its VST3 / CLAP plugin). They follow the
 * FILTERS rack's modules in an input's chain.
 *
 *   M466   Compressor - Limiter (1976): compressor, 50:1 limiter and de-esser; LIMIT 12 / 6, LIM and COMP lamps
 *   M467   Noise Gate (1976): THLD, ATTEN, RLS, COMP TIE, the GATE lamp and the edgewise VU
 */

import { InsertRack, type InsertFace, type Panel, type PanelItem } from '../../src/modules/insert-rack';

/**
 * The panels as their repos draw them: every hole where MECHANICAL/<Mxxx>.model.json puts it (mm, x across from
 * the left edge, y up from the bottom), legends and caps from the front-panel drawing and the photos (PHOTOS/).
 * The M466 trace misses the LIM and COMP keys; they sit under their lamps as on the R002 drawing.
 */
/** Every part of a panel moved across by `dx` mm. */
const across = (items: PanelItem[], dx: number): PanelItem[] => items.map((i) => {
  const at = (p: [number, number]): [number, number] => [+(p[0] + dx).toFixed(2), p[1]];
  return i.kind === 'wire' ? { ...i, from: at(i.from), to: at(i.to) } : { ...i, at: at(i.at) };
});

// the M466, its two columns moved 5 mm across onto the M467's (16 and 39 mm), either side of the module's centre line
// (user, 2026-12-04: "the m466 needs to have the centerline moved rightwards")
const M466_PANEL: Panel = {
  w: 57, top: 199, bottom: 20,
  items: across([
    // LIMIT 12 / 6 lamps
    { kind: 'led', label: 'LIMIT 12 dB', at: [10.94, 192.58], colour: 'amber', meter: 'led12' },
    { kind: 'text', at: [4.2, 192.58], s: '12' },
    { kind: 'text', at: [11, 186.9], s: 'LIMIT', size: 2.3 },
    { kind: 'led', label: 'LIMIT 6 dB', at: [10.87, 181.17], colour: 'green', meter: 'led6' },
    { kind: 'text', at: [4.2, 181.17], s: '6' },
    // limiter: LIMIT THLD (yellow), lamp over the red LIM key, RLS (yellow)
    { kind: 'knob', key: 'lim_thld_db', label: 'LIMIT THLD', at: [11.95, 165.11], d: 11, cap: 'yellow', min: 0, max: 20, step: 0.5, unit: 'dB',
      scale: [[0, '0'], [4, '4'], [8, '8'], [12, '12'], [16, '16'], [20, '+20']] },
    { kind: 'text', at: [12, 154.4], s: 'LIMIT THLD', size: 2.3 },
    { kind: 'led', label: 'LIM', at: [10.94, 146.24], colour: 'red', meter: 'lim_led', when: ['lim', 'insert'] },
    { kind: 'wire', from: [10.94, 146.24], to: [10.94, 133] },
    { kind: 'push', key: 'lim', label: 'LIM', at: [10.94, 133], d: 9.2, colour: 'red' },
    { kind: 'text', at: [3, 133], s: 'LIM', size: 2.3, down: true },
    { kind: 'knob', key: 'lim_rls_s', label: 'RLS', at: [34.08, 144.69], d: 11, cap: 'yellow', min: 0.1, max: 5, log: true, unit: 's', scale: [[0.1, '0.1'], [5, '5']] },
    { kind: 'text', at: [34, 134.4], s: 'RLS' },
    // SENS (white)
    { kind: 'knob', key: 'sens_db', label: 'SENS', at: [33.53, 181.17], d: 11, cap: 'white', min: -8, max: 10, step: 0.5, unit: 'dB',
      scale: [[-8, '-8'], [-4, '-4'], [0, '0'], [4, '+4'], [10, '+10']] },
    { kind: 'text', at: [34, 170.8], s: 'SENS' },
    // DS key (black), GR / VU key (white), the DS-NG frequency (the big black knob)
    { kind: 'push', key: 'de_ess', label: 'DS (de-esser)', at: [10.79, 115.58], d: 9.2, colour: 'black' },
    { kind: 'text', at: [3, 115.58], s: 'DS', size: 2.3, down: true },
    { kind: 'push', key: 'meter_vu', label: 'GR / VU (the M466M meter)', at: [10.87, 99.51], d: 9.2, colour: 'white' },
    { kind: 'text', at: [4.2, 92.3], s: 'GR', size: 2.2 },
    { kind: 'text', at: [17.6, 92.3], s: 'VU', size: 2.2 },
    { kind: 'knob', key: 'ds_hz', label: 'DS-NG', at: [33.77, 115.04], d: 15, min: 1000, max: 8000, log: true, unit: 'Hz', ticks: 13, scale: [[1000, '1kHz'], [8000, '8kHz']] },
    { kind: 'text', at: [34, 102.4], s: 'DS-NG' },
    // compressor: COMP THLD (black), lamp over the red COMP key, SLOPE and RLS (green), INS (white)
    { kind: 'knob', key: 'comp_thld_db', label: 'COMP THLD', at: [11.64, 73.35], d: 11, min: -20, max: 0, step: 0.5, unit: 'dB',
      scale: [[-20, '-20'], [-16, '16'], [-12, '12'], [-8, '8'], [-4, '4'], [0, '0']] },
    { kind: 'text', at: [12, 62.6], s: 'COMP THLD', size: 2.3 },
    { kind: 'knob', key: 'slope', label: 'SLOPE', at: [33.77, 85.85], d: 11, cap: 'green', min: 1.5, max: 10, log: true, reverse: true, step: 0.1, fmt: (v) => `${v.toFixed(1)}:1`,
      scale: [[10, '10'], [5, '5'], [3, '3'], [2, '2'], [1.5, '1.5']] },
    { kind: 'text', at: [34, 75.4], s: 'SLOPE' },
    { kind: 'led', label: 'COMP', at: [11.18, 56.82], colour: 'red', meter: 'comp_led', when: ['comp', 'insert'] },
    { kind: 'wire', from: [11.18, 56.82], to: [11.18, 45] },
    { kind: 'push', key: 'comp', label: 'COMP', at: [11.18, 45], d: 9.2, colour: 'red' },
    { kind: 'text', at: [3, 45], s: 'COMP', size: 2.3, down: true },
    { kind: 'knob', key: 'comp_rls_s', label: 'RLS', at: [34, 51.93], d: 11, cap: 'green', min: 0.1, max: 5, log: true, unit: 's', scale: [[0.1, '0.1'], [5, '5']] },
    { kind: 'text', at: [34, 41.6], s: 'RLS' },
    { kind: 'push', key: 'insert', label: 'INS (in / out)', at: [11.33, 28.41], d: 10, colour: 'white' },
    { kind: 'text', at: [3, 28.41], s: 'INS', size: 2.3, down: true },
  ], 5),
};

/** The M467, its parts centred on the module (user, 2026-12-04: "center center that up"): they span 3 … 46 mm of
 *  the 55.5 mm panel, so all move 3 mm across. */
const M467_PANEL: Panel = {
  w: 55.49, top: 196, bottom: 20,
  items: across([
    // the edgewise VU on the output, the COMP TIE keys (2 / 1 / OFF) beside it
    { kind: 'vu', at: [14.2, 152], w: 22, h: 80, meter: 'vu' }, // larger than the panel's, to fill its space (user, 2026-12-03)
    { kind: 'text', at: [32.7, 174.6], s: 'COMP TIE', size: 2.3 },
    { kind: 'push', key: 'comp_tie', label: 'COMP TIE 2', at: [32.66, 165.47], d: 8.6, colour: 'white', value: 2 },
    { kind: 'text', at: [43.5, 165.47], s: '2' },
    { kind: 'push', key: 'comp_tie', label: 'COMP TIE 1', at: [32.5, 153.42], d: 8.6, colour: 'white', value: 1 },
    { kind: 'text', at: [43.5, 153.42], s: '1' },
    { kind: 'push', key: 'comp_tie', label: 'COMP TIE OFF', at: [32.74, 142.07], d: 8.6, colour: 'white', value: 0 },
    { kind: 'text', at: [44, 142.07], s: 'OFF', size: 2.2, down: true },
    // the two columns either side of the module's centre line (user, 2026-12-04: "center all that stuff to the center
    // line of the module"): 16.5 and 39 mm of the 55.5 (these x are before the 3 mm `across` below)
    // KEY level over ATTEN (user, 2026-12-04: "a KEY level above the Atten"): the key heard −20 … +20 dB
    { kind: 'knob', key: 'key_db', label: 'KEY', at: [36, 123], d: 10, min: -20, max: 20, step: 0.5, unit: 'dB', scale: [[-20, '-20'], [0, '0'], [20, '+20']] },
    { kind: 'text', at: [36, 112.4], s: 'KEY' },
    // GATE lamp and ATTEN (50 … 0), THLD, RLS
    { kind: 'led', label: 'GATE (open)', at: [13.5, 92], colour: 'green', meter: 'open', when: ['gate'] },
    { kind: 'text', at: [13.5, 85.6], s: 'GATE' },
    { kind: 'knob', key: 'atten_db', label: 'ATTEN', at: [36, 92], d: 12, min: 0, max: 50, step: 0.5, unit: 'dB', reverse: true, scale: [[50, '50'], [0, '0']] },
    { kind: 'text', at: [36, 80.8], s: 'ATTEN' },
    { kind: 'knob', key: 'thld_db', label: 'THLD', at: [13.5, 66], d: 12, min: -50, max: 0, step: 0.5, unit: 'dB', scale: [[-50, '-50'], [0, '0']] },
    { kind: 'text', at: [13.5, 54.8], s: 'THLD' },
    // RLS a little higher than the drawing's hole, off the NG key's line (user, 2026-12-04: "the Release can move up a bit")
    { kind: 'knob', key: 'rls_s', label: 'RLS', at: [36, 52], d: 12, min: 0.1, max: 5, log: true, unit: 's', scale: [[0.1, '0.1'], [5, '5']] },
    { kind: 'text', at: [36, 40.4], s: 'RLS' },
    // the red NG key, its lamp lit while it is in
    { kind: 'push', key: 'gate', label: 'NG (in / out)', at: [13.5, 26.9], d: 8.8, colour: 'red' },
    { kind: 'wire', from: [13.5, 26.9], to: [36, 26.9] },
    { kind: 'led', label: 'NG in', at: [36, 26.9], colour: 'red', when: ['gate'] },
  ], 3),
};

/** Five pairs, a rack of ten (user, 2026-12-03), each a comp / limiter then its noise gate: M466 M467, M466.2 M467.2 … */
export const COMPRESSOR_FACES: InsertFace[] = [1, 2, 3, 4, 5].flatMap((n): InsertFace[] => {
  const at = n === 1 ? '' : `.${n}`;
  return [
    { id: `M466${at}`, label: 'Comp / Limiter', groups: [], panel: M466_PANEL },
    { id: `M467${at}`, label: 'Noise Gate', groups: [], panel: M467_PANEL, keyed: true },
  ];
});

export class CompressorView {
  constructor(private el: HTMLElement) {}
  build(): this {
    new InsertRack(this.el, COMPRESSOR_FACES).build();
    return this;
  }
}
