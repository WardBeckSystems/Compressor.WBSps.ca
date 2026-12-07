/*! Copyright (c) 2016 Tony Kuzub. All rights reserved. Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). Distribution and reuse, in part or in any form, is strictly frowned upon; usage and permissions: 1@like.audio */
/** The COMPRESSOR rack's panel kit: the parts every module face shares. */

import type { PanelItem } from '../../src/modules/insert-rack';

/**
 * The panels as their repos draw them: every hole where MECHANICAL/<Mxxx>.model.json puts it (mm, x across from
 * the left edge, y up from the bottom), legends and caps from the front-panel drawing and the photos (PHOTOS/).
 * The M466 trace misses the LIM and COMP keys; they sit under their lamps as on the R002 drawing.
 */
/** Every part of a panel moved across by `dx` mm. */
export const across = (items: PanelItem[], dx: number): PanelItem[] => items.map((i) => {
  const at = (p: [number, number]): [number, number] => [+(p[0] + dx).toFixed(2), p[1]];
  return i.kind === 'wire' ? { ...i, from: at(i.from), to: at(i.to) } : { ...i, at: at(i.at) };
});
