<div align="center">

<img src="icons/icon-512.png" width="112" alt="">

<h1>Fit and Thread Tolerance Calculator (fit-calc)</h1>

<p><b>A web tool that draws the tolerance zones of fits (holes and shafts) and metric threads (internal and external) and finds the clearance and interference.</b><br>
Enter the paint or plating thickness, and it shows how many µm the parts interfere when assembled and how much coating thickness the fit can take.</p>

<p>
<a href="https://kotaooka.github.io/fit-calc/en/"><b>Open the web app</b></a> ·
<a href="https://kotaooka.github.io/qc-workbench/en/"><b>QC Workbench</b></a> ·
<a href="#features"><b>Features</b></a> ·
<a href="#verification"><b>Verification</b></a> ·
<a href="README.md" lang="ja"><b>日本語</b></a>
</p>

<p>
<a href="https://github.com/kotaooka/fit-calc/actions/workflows/test.yml"><img src="https://img.shields.io/github/actions/workflow/status/kotaooka/fit-calc/test.yml?branch=main&style=flat&label=tests" alt="tests"></a>
<img src="https://img.shields.io/badge/PWA-offline-1d5c96?style=flat" alt="PWA offline">
<a href="LICENSE"><img src="https://img.shields.io/github/license/kotaooka/fit-calc?style=flat&color=1d5c96" alt="License"></a>
</p>

<p>
<img src="docs/screenshots/en-main.png" width="800" alt="Screen: tolerance zones of H7/g6 at 25 mm with 10 to 20 µm of coating on the shaft, showing 33 µm of interference">
</p>

</div>

- No installation needed: open it in your browser.
- **Your data and files never leave this device.** All calculations run in your browser.
- The fonts (BIZ UDPGothic, IBM Plex Mono) are loaded from Google Fonts, so opening the page connects to Google's servers.
- Your inputs are saved in this browser and restored the next time you open it.
- Once opened, it **works offline**. You can also add it to your phone or PC as an app.

## Features

### Why coating thickness needs its own check

The tolerance classes on a drawing (H7/g6, 6H/6g and so on) normally apply before painting or plating. Coating adds to the size, so a fit that is a clearance fit before coating can interfere after coating and no longer assemble.

- **Plain cylindrical fits** (holes and shafts): a coating thickness t changes the diameter by **2t**
- **Threads**: a coating t on the flank of a 60° thread grows the thread radially by t ÷ sin 30° = 2t, so the pitch diameter changes by **4t** over both sides. For an M8 6g external thread (es = −28 µm) mated with an H internal thread, the coating on the external thread can be up to 28 ÷ 4 = **7 µm**. 6h has no allowance for coating

### Fits (holes and shafts)

#### Inputs

- **Nominal size** [mm] (above 0 up to and including 500)
- **Hole and shaft tolerance classes**: the letter (holes C to U, shafts c to u, including JS and js) and the tolerance grade (IT4 to IT12). You can also pick from common fits
- **Coating thickness** (per side): a minimum-to-maximum range for the hole bore and for the shaft surface. 0 for an uncoated part
- **Minimum clearance to keep for assembly** (diameter): 0 means "no interference"

#### Outputs

- **Tolerance zones**: the hole and shaft tolerance zones drawn as deviations from the zero line (nominal size). Zones after coating are filled, zones before coating are dashed, and the overlap (interference) is shown as a band
- **Coating thickness and clearance graph**: the maximum clearance and the worst-case minimum clearance against the coating thickness on one part. Where the minimum clearance line crosses 0 (or the required clearance) is the maximum coating thickness
- **Combinations**: with the hole fixed, the clearance range after coating for each shaft letter (or each hole letter with the shaft fixed). Combinations that interfere after coating are marked ✕. Click a row to switch to that combination
- **Results**: upper and lower limit deviations and maximum and minimum sizes of the hole and shaft (before and after coating), type of fit, minimum and maximum clearance, maximum interference, allowable coating (total for hole + shaft, shaft only, hole only) and whether the entered coating fits (○ Fits / ✕ over)
- If the parts interfere, it shows the maximum coating thickness and a shaft tolerance class of the same grade that still assembles after coating (for example g6 → e6)

![Coating thickness and clearance graph](docs/screenshots/en-sweep.png)

### Threads (internal and external)

#### Inputs

- **Thread**: metric coarse threads M1.6 to M64 and common fine threads (ISO 261 / JIS B 0205, JIS B 0207). For other threads, enter the nominal diameter and pitch (limited to combinations in the tables of ISO 965-1)
- **Standard combinations**: choosing the tolerance quality (fine, medium, coarse), length of thread engagement (S, N, L) and tolerance positions (H/g, H/h, G/h, H/f, H/e) selects the internal and external thread classes from the recommended tolerance classes of JIS B 0209-1 (ISO 965-1:1998). Combinations not in the recommended table cannot be chosen, and grades not defined for the pitch of the thread show the reason
- **Tolerance classes**: internal 4H to 8H and 5G to 8G, external 3h4h to 9g8g (everything in the recommended table) (5g6g means 5g for the pitch diameter and 6g for the major diameter). You can also choose them directly
- **Coating thickness** (on one flank): a minimum-to-maximum range for the internal and external threads
- **Pitch-diameter clearance to keep for assembly**

#### Outputs

- **Cross-section of bolt and nut**: an axial section in true proportions showing the threads of the nut (internal thread) and bolt (external thread), the coating and any overlap (interference). It is drawn in the tightest condition (smallest internal pitch diameter, largest external pitch diameter, maximum coating), with the outline at the opposite pitch-diameter limits shown dashed. One flank is enlarged in a circle with a scale bar, so you can see the clearance or overlap in µm
- **Tolerance zones** (switchable): the pitch diameter alone, or the major, pitch and minor diameters, before and after coating
- **Coating thickness and pitch-diameter clearance graph** and **combinations** (internal thread fixed, external thread classes listed)
- **Coating allowance by tolerance position**: the maximum coating for external e, f, g, h and internal G, H at the pitch
- **Results**: maximum and minimum of the internal thread major diameter D, pitch diameter D2 and minor diameter D1, and of the external thread major diameter d, pitch diameter d2 and minor diameter d3; minimum clearance at the pitch, major and minor diameters (before and after coating); allowable coating and whether the entered coating fits

The formulas and worked examples (H7/g6, M8 6H/6g) are in the "Explanation" tab.

"Copy results (for Excel)" copies the results together with the inputs in a form you can paste into Excel.

![Thread screen](docs/screenshots/en-thread.png)

## Calculation definitions

### Fits

1. The upper and lower limit deviations of the hole and shaft are found from the standard tolerances IT and the fundamental deviations in JIS B 0401-1 (ISO 286-1) and JIS B 0401-2 (ISO 286-2). Δ is added for holes K, M and N (grade 8 and finer) and P to U (grade 7 and finer). JS and js are ±IT/2
2. Deviations after coating: both deviations of the hole go down by 2 × coating thickness, and those of the shaft go up by 2 × coating thickness. The minimum clearance uses the maximum coating on both parts, and the maximum clearance uses the minimum coating on both
3. Minimum clearance = lower limit deviation of the hole − upper limit deviation of the shaft; maximum clearance = upper limit deviation of the hole − lower limit deviation of the shaft
4. Allowable total coating (per side) = (minimum clearance before coating − required clearance) ÷ 2. The allowable coating on the shaft alone is this minus the maximum hole coating

### Threads

1. Basic sizes: fundamental triangle height H = 0.866025 P, pitch diameter d2 = d − 0.75 H, minor diameter D1 = d − 1.25 H, minor diameter of the external thread d3 = d − 1.25 H − H/6
2. The fundamental deviations (es, EI) and tolerances (TD1, Td, TD2, Td2) come from Tables 1 to 5 of JIS B 0209-1 (ISO 965-1:1998)
3. Minimum pitch-diameter clearance = EI − es; maximum = (EI + TD2) − (es − Td2). After coating, each decreases by 4 times the internal and external coating thickness
4. The major diameter side (maximum major diameter of the external thread and minimum major diameter of the internal thread) and the minor diameter side (minimum minor diameter of the internal thread and maximum minor diameter of the external thread) use 2 times the coating thickness
5. Allowable total coating = (minimum pitch-diameter clearance − required clearance) ÷ 4

### Not included

- The coating is assumed to be uniform. Electroplating builds up at crests and edges, and spray paint tends to collect in roots and corners, so if you know the distribution, enter the thickest value as the maximum
- The increase in the virtual pitch diameter (the effective size measured with gauges) caused by pitch and flank angle errors
- Choosing the tolerance grade by length of thread engagement (S, N, L). The values of the tolerance classes you enter are used as they are
- The dimensions of threads for hot-dip galvanizing (JIS B 0209-4 (ISO 965-4:1998) and JIS B 0209-5 (ISO 965-5:1998))

## Notes on use

- The table values are copied from the tables of JIS B 0401-2 (ISO 286-2) and JIS B 0209-1 (ISO 965-1:1998). If the drawing or specification gives other values, those take precedence
- Plated threads are usually accepted if a GO gauge for tolerance position h (H for internal threads) passes after plating (JIS B 1044 (ISO 4042)). The "allowable coating" in this tool follows the same idea: it is the maximum at which the pitch diameter after coating does not enter the mating tolerance zone

## Verification

The calculations are implemented without external libraries and come with verification tests (run by GitHub Actions on every push).

- Agreement with the tables of ISO 286-2 (more than 40 classes, including H7, g6, k6, p6, s6, u6, K7, M7, N7, P7 and U7, sizes up to 3 mm and range boundaries)
- Undefined combinations (t up to 24 mm, J9 and so on) are returned as errors
- Clearance, interference and type of fit for H7/g6, H7/k6 and H7/p6, and the clearance and allowable coating with coating entered
- Agreement with the 6H and 6g dimensions in ISO 965-2 (M3, M5, M6, M8, M10, M10×1.25, M12)
- Allowable coating of 7 µm for M8 6H/6g and 0 for 6h, the minimum clearance of 6G/6g, the tolerance of 5g6g, and the handling of threads not in the tables
- The English version is checked by tests for missing translations, and by a browser check that the Japanese and English versions show the same numbers for the same inputs

## For developers

File structure, tests and publishing steps are in [docs/development.md](docs/development.md) (Japanese).

## License

[MIT License](LICENSE)
