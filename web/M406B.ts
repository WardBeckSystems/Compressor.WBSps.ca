/*! Copyright (c) 2016 Tony Kuzub. All rights reserved. Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). Distribution and reuse, in part or in any form, is strictly frowned upon; usage and permissions: 1@like.audio */
/**
 * The COMPRESSOR rack's M406B Compressor/Limiter (1969|2): THRESHOLD +8 … −12 dBm, COMPRESSION 2, 3, 5, 10:1 and L,
 * RECOVERY ¼ … 5 s, DE-ESS 0 … 8 dB at 6 kHz, the INSERT key and its lamp. The DSP is the module repo's own
 * (MODULES.DYNAMICS.M406B-Compressor-Limiter/SOFTWARE/plugin, the crate of its VST3 / CLAP); the face follows the
 * 1969 data sheet photograph top to bottom, each concentric pair side by side (the outer ring large, the small knob
 * on top of it beside it), as its plugin editor draws them.
 */

import type { InsertFace, Panel, PanelKnob } from '../../src/modules/insert-rack';

export const THRESHOLD = ['+8', '6', '4', '2', '0', '2', '4', '6', '8', '10', '−12'];
export const SLOPE = ['2', '3', '5', '10', 'L'];
export const RECOVERY = ['1', '2', '3', '4', '5'];
export const DE_ESS = ['0', '2', '4', '6', '8'];
const SAY_THLD = ['+8', '+6', '+4', '+2', '0', '−2', '−4', '−6', '−8', '−10', '−12'];
const SAY_SLOPE = ['2:1', '3:1', '5:1', '10:1', 'LIMIT'];
const SAY_REC = ['¼ s', '½ s', '1 s', '3 s', '5 s'];

/** a switch over its legends, the knob's readout `say` */
const sw = (key: string, label: string, legends: string[], say: string[], at: [number, number], d: number): PanelKnob => ({
  kind: 'knob', key, label, at, d, min: 0, max: legends.length - 1, step: 1, ticks: legends.length,
  scale: legends.map((l, i): [number, string] => [i, l]), fmt: (v) => say[Math.round(v)] ?? '',
});

/** 1.58 in wide (the panels of the FILTERS rack's narrow modules: 40.7 mm), y up from the bottom */
const M406B_PANEL: Panel = {
  w: 40.7, top: 172, bottom: 18,
  items: [
    { kind: 'text', at: [20.35, 165], s: 'THRESHOLD', size: 2.6 },
    sw('threshold', 'THRESHOLD dBm', THRESHOLD, SAY_THLD.map((s) => `${s} dBm`), [20.35, 146], 15),
    { kind: 'text', at: [20.35, 126], s: 'COMPRESSION', size: 2.6 },
    sw('slope', 'COMPRESSION', SLOPE, SAY_SLOPE, [26, 108], 15),
    { kind: 'push', key: 'meter_vu', label: 'VU / GR (the external meter)', at: [7.5, 114], d: 7, colour: 'white' },
    { kind: 'text', at: [7.5, 105.5], s: 'VU/GR', size: 2 },
    { kind: 'text', at: [20.35, 87], s: 'RECOVERY', size: 2.6 },
    sw('recovery', 'RECOVERY', RECOVERY, SAY_REC, [26, 69], 15),
    sw('de_ess', 'DE-ESS dB', DE_ESS, DE_ESS.map((s) => `${s} dB`), [8, 66], 9),
    { kind: 'text', at: [8, 57.5], s: 'DE-ESS', size: 2 },
    { kind: 'led', label: 'INSERT', at: [29, 34], colour: 'red', meter: 'lamp', when: ['insert'] },
    { kind: 'wire', from: [13, 34], to: [29, 34] },
    { kind: 'push', key: 'insert', label: 'INSERT', at: [13, 34], d: 10, colour: 'white' },
  ],
};

export const M406B: InsertFace = {
  id: 'M406B', label: 'Comp / De-ess', panel: M406B_PANEL,
  groups: [
    { title: 'THRESHOLD', ctls: [{ kind: 'steps', key: 'threshold', label: 'dBm', legends: SAY_THLD }] },
    { title: 'COMPRESSION', ctls: [
      { kind: 'steps', key: 'slope', label: 'ratio', legends: SAY_SLOPE },
      { kind: 'key', key: 'meter_vu', label: 'VU', title: 'VU / GR' },
    ] },
    { title: 'RECOVERY', ctls: [
      { kind: 'steps', key: 'recovery', label: 's', legends: SAY_REC },
      { kind: 'steps', key: 'de_ess', label: 'DE-ESS', legends: DE_ESS },
    ] },
    { title: 'INSERT', ctls: [{ kind: 'key', key: 'insert', label: 'IN' }] },
  ],
};
