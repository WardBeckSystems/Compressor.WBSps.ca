/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The panel kit of the COMPRESSOR rack: the parts that the module faces share.
 *
 * The panels are as their repos draw them. Each hole is where MECHANICAL/<Mxxx>.model.json puts it (mm, x across
 * from the left edge, y up from the bottom). The legends and caps come from the front-panel drawing and the photos
 * (PHOTOS/). The M466 trace does not have the LIM and COMP keys. They are below their lamps, as on the R002 drawing.
 *
 * Why a separate file: the M466, the M467 and the M466S (Filters) use `across`.
 *
 * Used by: M466.ts, M467.ts, and src/modules/insert-kit.ts (the shell's re-export for the M466S).
 */

import type { PanelItem } from '../../src/modules/insert-rack';

/** Moves each part of a panel across by `dx` mm. Why: the M466 and M467 parts move onto the centre line of the module (user, 2026-12-04). */
export const across = (items: PanelItem[], dx: number): PanelItem[] => items.map((i) => {
  const at = (p: [number, number]): [number, number] => [+(p[0] + dx).toFixed(2), p[1]];
  return i.kind === 'wire' ? { ...i, from: at(i.from), to: at(i.to) } : { ...i, at: at(i.at) };
});
