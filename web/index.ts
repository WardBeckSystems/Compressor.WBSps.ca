/*! Copyright (c) 2026 Ward-Beck Systems (Ward-Beck.com - Ward-Beck.ca). All rights reserved. */
/**
 * The COMPRESSOR rack: the Ward-Beck dynamics modules as inserts on the router's inputs, each the module's
 * own Rust DSP (its MODULES.DYNAMICS.<Mxxx> repo, the same crate as its VST3 / CLAP plugin). They follow the
 * FILTERS rack's modules in an input's chain.
 *
 *   M466   Compressor - Limiter (1976): compressor, 50:1 limiter and de-esser; LIMIT 12 / 6, LIM and COMP lamps
 *   M467   Noise Gate (1976): THLD, ATTEN, RLS, COMP TIE, the GATE lamp and the edgewise VU
 *
 * One file per module (M466.ts, M467.ts), the panel parts they share in kit.ts.
 */

import { InsertRack, type InsertFace } from '../../src/modules/insert-rack';
import { M466 } from './M466';
import { M467 } from './M467';

/** Two racks of four pairs, eight modules a rack (user, 2026-12-06: "the compressors needs 2 racks of 4 so 8 modules
 * each rack"), each pair a comp / limiter then its noise gate: M466 M467, M466.2 M467.2 … M466.8 M467.8 */
export const COMPRESSOR_FACES: InsertFace[] = [1, 2, 3, 4, 5, 6, 7, 8].flatMap((n): InsertFace[] => {
  const at = n === 1 ? '' : `.${n}`;
  return [M466, M467].map((f, i) => ({ ...f, id: `${f.id}${at}`, rackBreak: n === 5 && i === 0 }));
});

export class CompressorView {
  constructor(private el: HTMLElement) {}
  build(): this {
    new InsertRack(this.el, COMPRESSOR_FACES).build();
    return this;
  }
}
