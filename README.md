# Compressor.WBSps.ca

The COMPRESSOR rack of the Ward-Beck XTM: M466 Compressor - Limiter and M467 Noise Gate. A rack of ten: five pairs,
each an M466 then its M467 (M466, M467, M466.2, M467.2 … M467.5).

| Module | | Face |
|---|---|---|
| **M466** | Compressor - Limiter (1976\|9) | LIMIT 12 / 6 lamps, LIMIT THLD, LIM key under its lamp, RLS, SENS, DS key, GR / VU key, DS-NG frequency, COMP THLD, SLOPE, COMP key under its lamp, RLS, INS |
| **M467** | Noise Gate (1976\|9) | the edgewise VU, COMP TIE 2 / 1 / OFF, KEY level, GATE lamp, ATTEN (50 … 0), THLD, RLS, NG key wired to its lamp |

The faces are the modules' panels: every part where the module repo's `MECHANICAL/<Mxxx>.model.json` puts it, legends
and caps from the front-panel drawing and photos, the columns either side of the module's centre line.

Each module is an MXL receiver, its own Rust DSP (the same crate as its VST3 / CLAP plugin, MODULES.DYNAMICS.<Mxxx>
repos) and an MXL transmitter, run by the [Ward-Beck Audio Tap](https://github.com/WardBeckSystems/Ward-Beck-Audio-Tap)
(`apps/inserts/src/racks.rs`, `/api/racks`). Under each module, its RECEIVER: any MXL flow, 1 … 64 channels (another
module's output chains them); under that what it transmits, `<source>.Compressed` (M466) or `<source>.Gated` (M467),
and a bar per channel in and out. The M467 has a second receiver, KEY: the flow that opens the gate (itself by
default), heard through its KEY level (−20 … +20 dB). Without the TAP the modules are drawn idle, with a note that
they need it.

On a module: the keys latch (wink switches), knobs turn by drag, wheel or arrows (double-click: the default), the
lamps and the VU follow its meters; rest the pointer on a control for its `/api/racks` call. Hold the model number
(0.6 s): the module moves to the rack's first place and its deep settings fill the rest, as PCB-green modules: IN VU,
PREAMP (GAIN, DRIVE, OUTPUT), the in → out transfer at 1 kHz measured from the module's DSP (WebAssembly,
Ward-Beck-Plugin-Core `web-dsp`), SETTINGS (every control, its exact value on a red dot-matrix screen), OUT VU. Hold
it again, CLOSE or Escape: back to the rack.

One file per module describes its face (`InsertFace`): `web/M466.ts`, `web/M467.ts`; the panel parts they share in `web/kit.ts`, the five pairs in `web/index.ts`; the XTM's `src/modules/insert-rack.ts` draws and drives them,
`src/modules/deep-panel.ts` the deep settings.

Test procedure and link check: [TEST.md](TEST.md).

Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca).
