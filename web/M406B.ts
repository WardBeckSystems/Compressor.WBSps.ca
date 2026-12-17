/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The face of the M406B Compressor/Limiter (1969|2) in the COMPRESSOR rack: THRESHOLD +8 … −12 dBm, COMPRESSION 2,
 * 3, 5, 10:1 and L, RECOVERY ¼ … 5 s, DE-ESS 0 … 8 dB at 6 kHz, the INSERT key and its lamp.
 *
 * The DSP is the crate of the module repo (MODULES.DYNAMICS.M406B-Compressor-Limiter/SOFTWARE/plugin), which is also
 * its VST3 / CLAP plugin. The face follows the 1969 data sheet photograph, from top to bottom. RECOVERY and DE-ESS are
 * concentric (user, 2026-12-07: "they do share a shaft"). They follow the 400-series style guide, as on the M402B:
 * - COMPRESSION is a winged ring.
 * - RECOVERY is a winged ring with its legends above it. DE-ESS is the small knob on it, with its legends below.
 *
 * Why a separate file: each module face has its own file. Used by: index.ts.
 */

import type { InsertFace, Panel, PanelKnob } from '../../src/modules/insert-rack';

/** The legends of the switches, as the panel prints them. Why: the panel and the step lists show the same positions. */
export const THRESHOLD = ['+8', '6', '4', '2', '0', '2', '4', '6', '8', '10', '−12'];
export const SLOPE = ['2', '3', '5', '10', 'L'];
export const RECOVERY = ['1', '2', '3', '4', '5'];
export const DE_ESS = ['0', '2', '4', '6', '8'];
/** The readouts of the switches, with signs and units. Why: the panel legends have no units. */
const SAY_THLD = ['+8', '+6', '+4', '+2', '0', '−2', '−4', '−6', '−8', '−10', '−12'];
const SAY_SLOPE = ['2:1', '3:1', '5:1', '10:1', 'LIMIT'];
const SAY_REC = ['¼ s', '½ s', '1 s', '3 s', '5 s'];

/** Makes a step switch over its legends, with the readout `say`. Why: each control of the M406B is a switch. */
const sw = (key: string, label: string, legends: string[], say: string[], at: [number, number], d: number, more: Partial<PanelKnob> = {}): PanelKnob => ({
  kind: 'knob', key, label, at, d, min: 0, max: legends.length - 1, step: 1, ticks: legends.length,
  scale: legends.map((l, i): [number, string] => [i, l]), fmt: (v) => say[Math.round(v)] ?? '', ...more,
});
/**
 * The place, the size (13 mm) and the legend radius of the RECOVERY ring. RECOVERY uses the top half of the dial and
 * DE-ESS uses the bottom half, on the same radius. Each turns clockwise, with a gap on each side.
 * Why: the user asked for a split dial (user, 2026-12-07: "this should be split").
 */
const REC: [number, number] = [20.35, 69], REC_D = 13, REC_R = +(1.5 * REC_D / 2 + 1).toFixed(2);

/** The M406B panel: 1.58 in wide (40.7 mm, as the narrow modules of the FILTERS rack), y up from the bottom. Why: the face copies the 1969 data sheet. */
const M406B_PANEL: Panel = {
  w: 40.7, top: 172, bottom: 18,
  items: [
    { kind: 'text', at: [20.35, 165], s: 'THRESHOLD', size: 2.6 },
    sw('threshold', 'THRESHOLD dBm', THRESHOLD, SAY_THLD.map((s) => `${s} dBm`), [20.35, 146], 15),
    { kind: 'text', at: [20.35, 126], s: 'COMPRESSION', size: 2.6 },
    sw('slope', 'COMPRESSION', SLOPE, SAY_SLOPE, [20.35, 108], 15, { wing: true }),
    // The VU / GR key is on the M406M, the meter that it switches (user, 2026-12-09: "the vu / gr button here needs to move to the M406M").
    { kind: 'text', at: [20.35, +(REC[1] + REC_R + 4).toFixed(2)], s: 'RECOVERY', size: 2.6 },
    sw('recovery', 'RECOVERY', RECOVERY, SAY_REC, REC, REC_D, { wing: true, arc: [-66, 66], scaleR: REC_R }),
    sw('de_ess', 'DE-ESS dB', DE_ESS, DE_ESS.map((s) => `${s} dB`), REC, +(0.523 * REC_D).toFixed(2), { onRing: true, arc: [114, 246], scaleR: REC_R }),
    { kind: 'text', at: [20.35, +(REC[1] - REC_R - 4).toFixed(2)], s: 'DE-ESS', size: 2.6 },
    // The lamp left, the key right, as on the module (its photograph); above the tape of the M406M, which spans the seam.
    { kind: 'led', label: 'INSERT', at: [10, 43], colour: 'red', meter: 'lamp', when: ['insert'] },
    { kind: 'wire', from: [10, 43], to: [29, 43] },
    { kind: 'push', key: 'insert', label: 'INSERT', at: [29, 43], d: 10, colour: 'white' },
  ],
};

/** The M406B face. Why: index.ts puts one at the end of racks 1 and 2, with its M406M. */
export const M406B: InsertFace = {
  id: 'M406B', label: 'Comp / De-ess', panel: M406B_PANEL,
  groups: [
    { title: 'THRESHOLD', ctls: [{ kind: 'steps', key: 'threshold', label: 'dBm', legends: SAY_THLD }] },
    { title: 'COMPRESSION', ctls: [
      { kind: 'steps', key: 'slope', label: 'ratio', legends: SAY_SLOPE },
    ] },
    { title: 'RECOVERY', ctls: [
      { kind: 'steps', key: 'recovery', label: 's', legends: SAY_REC },
      { kind: 'steps', key: 'de_ess', label: 'DE-ESS', legends: DE_ESS },
    ] },
    { title: 'INSERT', ctls: [{ kind: 'key', key: 'insert', label: 'IN' }] },
  ],
};
