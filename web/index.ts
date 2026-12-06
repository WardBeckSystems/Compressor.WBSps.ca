/*! Copyright (c) 2026 Ward-Beck Systems (Ward-Beck.com - Ward-Beck.ca). All rights reserved. */
/**
 * The COMPRESSOR rack: the Ward-Beck dynamics modules as inserts on the router's inputs, each the module's
 * own Rust DSP (its MODULES.DYNAMICS.<Mxxx> repo, the same crate as its VST3 / CLAP plugin). They follow the
 * FILTERS rack's modules in an input's chain.
 *
 *   M466   Compressor - Limiter (1976): compressor, 50:1 limiter and de-esser; LIMIT 12 / 6, LIM and COMP lamps
 *   M406B  Compressor/Limiter (1969): THRESHOLD, 2 … 10:1 and limit, RECOVERY, DE-ESS, the INSERT lamp
 *   M467   Noise Gate (1976): THLD, ATTEN, RLS, COMP TIE, the GATE lamp and the edgewise VU
 *
 * One file per module (M466.ts, M467.ts, M406B.ts), the panel parts they share in kit.ts.
 */

import { InsertRack, type InsertFace } from '../../src/modules/insert-rack';
import { M466 } from './M466';
import { M467 } from './M467';
import { M406B } from './M406B';

/** Two racks of four pairs, eight modules a rack (user, 2026-12-06: "the compressors needs 2 racks of 4 so 8 modules
 * each rack"), each pair a comp / limiter then its noise gate: M466 M467, M466.2 M467.2 … M466.8 M467.8 */
const pairs = (from: number): InsertFace[] => [0, 1, 2, 3].flatMap((k): InsertFace[] => {
  const n = from + k, at = n === 1 ? '' : `.${n}`;
  return [M466, M467].map((f, i) => ({ ...f, id: `${f.id}${at}`, rackBreak: n === 5 && i === 0 }));
});
/** and two M406B compressor / de-essers end each rack, ten wide (user, 2026-12-06: "an M406B compressors and
 * de-essers brought in") */
const m406b = (n: number): InsertFace => ({ ...M406B, id: n === 1 ? M406B.id : `${M406B.id}.${n}` });
export const COMPRESSOR_FACES: InsertFace[] = [...pairs(1), m406b(1), m406b(2), ...pairs(5), m406b(3), m406b(4)];

export class CompressorView {
  constructor(private el: HTMLElement) {}
  build(): this {
    new InsertRack(this.el, COMPRESSOR_FACES).build();
    return this;
  }
}
