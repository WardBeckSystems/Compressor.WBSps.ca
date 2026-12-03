/*! Copyright (c) 2026 Ward-Beck Systems (Ward-Beck.com - Ward-Beck.ca). All rights reserved. */
/**
 * The COMPRESSOR rack: the Ward-Beck dynamics modules as inserts on the router's inputs, each the module's
 * own Rust DSP (its MODULES.DYNAMICS.<Mxxx> repo, the same crate as its VST3 / CLAP plugin). They follow the
 * FILTERS rack's modules in an input's chain.
 *
 *   M466   Compressor - Limiter (1976): compressor, 50:1 limiter and de-esser; COMP, LIM, -6 and -12 lamps
 *   M467   Noise Gate (1976): threshold, attenuation, release, FAST; the gate lamp
 */

import { InsertRack, type InsertFace } from '../../src/modules/insert-rack';

export const COMPRESSOR_FACES: InsertFace[] = [
  {
    id: 'M466', label: 'Comp / Limiter', inKey: 'insert',
    lamps: [['comp_led', 'COMP', 'amber'], ['lim_led', 'LIM', 'red'], ['led6', '-6', 'green'], ['led12', '-12', 'amber']],
    groups: [
      { title: 'SECTIONS', ctls: [
        { kind: 'key', key: 'comp', label: 'COMP' },
        { kind: 'key', key: 'lim', label: 'LIM' },
        { kind: 'key', key: 'de_ess', label: 'DE-ESS' },
        { kind: 'knob', key: 'sens_db', label: 'SENS', min: -8, max: 10, step: 0.5, unit: 'dB' },
      ] },
      { title: 'COMPRESSOR', ctls: [
        { kind: 'knob', key: 'comp_thld_db', label: 'THLD', min: -20, max: 0, step: 0.5, unit: 'dB' },
        { kind: 'knob', key: 'slope', label: 'SLOPE', min: 1.5, max: 10, step: 0.1, fmt: (v) => `${v.toFixed(1)}:1` },
        { kind: 'knob', key: 'comp_rls_s', label: 'RLS', min: 0.1, max: 5, log: true, unit: 's' },
      ] },
      { title: 'LIMITER', ctls: [
        { kind: 'knob', key: 'lim_thld_db', label: 'THLD', min: 0, max: 20, step: 0.5, unit: 'dB' },
        { kind: 'knob', key: 'lim_rls_s', label: 'RLS', min: 0.1, max: 5, log: true, unit: 's' },
        { kind: 'knob', key: 'ds_hz', label: 'DE-ESS', min: 1000, max: 8000, log: true, unit: 'Hz' },
      ] },
    ],
  },
  {
    id: 'M467', label: 'Noise Gate', inKey: 'gate',
    lamps: [['open', 'GATE', 'green']],
    groups: [
      { title: 'GATE', ctls: [
        { kind: 'key', key: 'fast', label: 'FAST' },
        { kind: 'knob', key: 'thld_db', label: 'THLD', min: -50, max: 0, step: 0.5, unit: 'dB' },
        { kind: 'knob', key: 'atten_db', label: 'ATTEN', min: 0, max: 50, step: 0.5, unit: 'dB' },
        { kind: 'knob', key: 'rls_s', label: 'RLS', min: 0.1, max: 5, log: true, unit: 's' },
      ] },
    ],
  },
];

export class CompressorView {
  constructor(private el: HTMLElement) {}
  build(): this {
    new InsertRack(this.el, COMPRESSOR_FACES).build();
    return this;
  }
}
