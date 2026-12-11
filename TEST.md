# Test: COMPRESSOR rack

The M466 Compressor - Limiter and M467 Noise Gate (with the M406B and their meters) as inserts on router inputs.

## Automated

From the XTM ([XTM.WBSps.ca](https://github.com/WardBeckSystems/XTM.WBSps.ca), where this repo is a submodule):

```sh
node tools/module-test.mjs Compressor.WBSps.ca
```

It runs what [test/module-test.json](test/module-test.json) lists:

- links: every link in this repo's Markdown and HTML resolves, files tracked by git, `#anchors` on their headings
- browser: the XTM built and opened headless, PROCESSING → COMPRESSOR pressed: at least 10 modules; M466, M466M, M406B, M406M, M467 shown; no part spilling out of a module (but the M466M tape, which spans the seam onto its M466), no script error
- api (when the Tap answers on :8467, GET only): `/api/racks` answers 200 JSON with the listed keys

Exit 0: every part passed or was skipped. A failure says why under the summary table; the screenshot is in the scratch folder.

## By hand

Start the Audio Tap (`http://localhost:8467`) and open the XTM.

1. Open PROCESSING → COMPRESSOR. Pick a router input on the M466's RECEIVER: the IN bars move; it transmits `<source>.Compressed`.
2. Lower LIMIT THLD and press LIM: the LIMIT 12 / 6 lamps light on loud peaks. GR / VU switches the meter.
3. Press COMP, lower COMP THLD and change SLOPE: the gain reduction grows on the meter.
4. On the M467 raise THLD: the GATE lamp goes out in the quiet parts and the ATTEN closes the gate. Pick a KEY flow: the gate opens on it.
5. Hold a model number 0.6 s: the deep settings (IN VU, PREAMP, the 1 kHz transfer, SETTINGS, OUT VU). Hold again or Escape: back.

## Links

[.github/workflows/links.yml](.github/workflows/links.yml) checks every Markdown link on each push, pull request and weekly
(two at a time; a 429 counts as fine). Outside links from here: add `--external` to the command above.
