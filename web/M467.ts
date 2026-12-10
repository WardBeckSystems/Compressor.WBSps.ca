/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/** The COMPRESSOR rack's M467 Noise Gate (1976|9): THLD, ATTEN, RLS, COMP TIE, the GATE lamp and the edgewise VU. */

import type { InsertFace, Panel } from '../../src/modules/insert-rack';
import { across } from './kit';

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

export const M467: InsertFace = { id: 'M467', label: 'Noise Gate', groups: [], panel: M467_PANEL, keyed: true };
