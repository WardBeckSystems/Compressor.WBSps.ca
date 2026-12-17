# Compressor.WBSps.ca: the COMPRESSOR bucket

The COMPRESSOR bucket of the Ward-Beck XTM. It holds the Ward-Beck dynamics modules as inserts on the inputs of the
router. In the chain of an input, they come after the modules of the FILTERS bucket.

- The XTM shows it under **PROCESSING → COMPRESSOR**.
- The [Ward-Beck Audio Tap](https://github.com/WardBeckSystems/Ward-Beck-Audio-Tap) runs the DSP
  (`apps/inserts/src/racks.rs`, `/api/racks`).

| Module | Name | Face |
|---|---|---|
| **M466** | Compressor - Limiter (1976\|9) | LIMIT 12 / 6 lamps, LIMIT THLD, LIM key below its lamp, RLS, SENS, DS key, GR / VU key, DS-NG frequency, COMP THLD, SLOPE, COMP key below its lamp, RLS, INS |
| **M466M** | Meter (next to its M466) | Edgewise VU, six BUS keys (OUT, IN, GR, VU, GATE, KEY), GR lamp, masking tape. No DSP: it reads its M466. |
| **M467** | Noise Gate (1976\|9) | Edgewise VU, COMP TIE 2 / 1 / OFF, KEY level, GATE lamp, ATTEN (50 … 0), THLD, RLS, red NNG key with a wire to its lamp |
| **M406B** | Compressor/Limiter (1969\|2) | THRESHOLD +8 … −12 dBm, COMPRESSION 2, 3, 5, 10:1 and L, RECOVERY ¼ … 5 s with DE-ESS 0 … 8 dB on the same shaft, INSERT key and lamp |
| **M406M** | Meter (next to its M406B) | Vertical VU, yellow CP ON lamp key (in: gain reduction, out: the output), VU CAL and GR SCALE trims, masking tape. No DSP: it reads its M406B. |
| **M466C** | The compressor of the M466 | VU with GR / VU key, SENS, MAKEUP, COMP THLD, SLOPE, RLS, COMP key |
| **M466L** | The limiter of the M466 | VU on the output, LIMIT 12 / 6 lamps, SENS, MAKEUP, LIMIT THLD, RLS, LIM key; TRUE PEAK key (out by default): the look-ahead limiter on the true peak, CEILING −12 … 0 dBTP, AHEAD 0.5 … 5 ms (the latency), DRIVE, RLS ms, LINK. The retired M466P Peak Limiter (2026-12-13\|59), consolidated into it; ten stand in the LEVEL bucket (M466L.11 … .20, in TRUE PEAK) |
| **M466D** | The de-esser of the M466 | VU (what it takes off), SENS, MAKEUP, DS-NG, THLD, RANGE, RLS, DEESS key |

## Buckets

| Bucket | Modules |
|---|---|
| 1 | Four pairs M466 + M466M, then M406B + M406M |
| 2 | Four pairs M466 + M467 (M466.5 … M466.8), then M406B.2 + M406M.2 |
| 3 | Four M466C, three M466L, three M466D |

## Which one to use

| You want to | Use |
|---|---|
| Even out a voice or a mix, and stop its peaks | M466 |
| Only one job of the M466, with MAKEUP and a VU | M466C (compressor), M466L (limiter), M466D (de-esser) |
| Never pass a set true peak level | M466L with TRUE PEAK in. LIMIT THLD, SENS and MAKEUP then do nothing: DRIVE is the gain into it, CEILING is the top |
| Close a microphone in the pauses | M467 |
| Compress with switches, so that a setting is easy to repeat | M406B |
| See what an M466 or M406B does | M466M or M406M, at its right |

Make a chain: pick the output of one module at the RECEIVER of the next. The sound then goes from left to right.

## The faces

The faces are the panels of the modules. Each part is where `MECHANICAL/<Mxxx>.model.json` of the module repo puts
it. The legends and caps come from the front-panel drawing and the photos. The columns are on each side of the centre
line of the module.

## Controls

| Control | What it does |
|---|---|
| RECEIVER | Below each module. Picks the MXL flow that the module takes (1 … 64 channels). The output of another module makes a chain. |
| Output | The module transmits a new flow: `<source>.Compressed` (M466), `<source>.Gated` (M467) or `<source>.Limited` (M466L). |
| KEY (M467) | A second receiver: the flow that opens the gate (by default, the input). The KEY knob sets its level (−20 … +20 dB). |
| Bars | One bar for each channel, in and out. |
| Keys | Latch (wink switches). |
| Knobs | Turn with a drag, the wheel or the arrow keys. A double-click sets the default. |
| Lamps, VU | Follow the meters of the module. |
| Model number | Hold it (0.6 s): the module moves to the first place of the bucket. Its deep settings fill the rest: IN VU, PREAMP (GAIN, DRIVE, OUTPUT), the in → out transfer at 1 kHz (WebAssembly, Ward-Beck-Plugin-Core `web-dsp`), SETTINGS, OUT VU. Hold it again, push CLOSE or push Escape to go back. |

Rest the pointer on a control to see its `/api/racks` call. Without the Tap, the modules show idle, with a note that
they need the Tap. The meter modules (M466M, M406M) keep their keys in this browser.

## API

The XTM's `src/modules/insert-rack.ts` sends the calls. This repo holds only the faces.

```
GET  /api/racks    {modules, racks}
POST /api/racks    the settings of one module (see src/audio/engine/racks.ts in the XTM)
```

## Files

| File | Job |
|---|---|
| `web/index.ts` | The three buckets (`COMPRESSOR_FACES`) and `CompressorView` |
| `web/kit.ts` | `across`: moves the parts of a panel across |
| `web/M466.ts` | The M466 face |
| `web/M466M.ts` | The M466M meter face (`m466m`) |
| `web/M467.ts` | The M467 face |
| `web/M406B.ts` | The M406B face |
| `web/M406M.ts` | The M406M meter face (`m406m`) |
| `web/M466parts.ts` | The M466C, M466L and M466D faces |
| `docs/example.rs` | The M466 in your own Rust program |
| `test/module-test.json` | The view, the models and the API keys that `tools/module-test.mjs` checks |

The XTM's `src/modules/insert-rack.ts` draws and controls the faces. `src/modules/deep-panel.ts` draws the deep
settings. `web/M466parts.ts` gets `inY` from the shell (`src/modules/insert-kit.ts`). Other buckets get the M466,
M466M and M467 from the shell (`src/modules/insert-faces.ts`).

Test procedure and link check: [TEST.md](TEST.md).

## Licence

Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca).
