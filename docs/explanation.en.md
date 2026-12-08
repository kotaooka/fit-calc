# About the Fit and Thread Tolerance Calculator

Limit deviations for fits between holes and shafts come from the tables of JIS B 0401-1 (ISO 286-1) and JIS B 0401-2 (ISO 286-2), and those for metric threads from JIS B 0209-1 (ISO 965-1:1998). Paint and plating thickness is treated as added to the size, and the tool calculates the clearance after assembly and the maximum coating thickness that fits.

The tolerance classes on a drawing (H7/g6, 6H/6g and so on) normally apply before painting or plating. A fit that is a clearance fit before coating can interfere after coating and no longer assemble, so the coating thickness is entered separately to check this.

## Fits (holes and shafts)

### How the limit deviations are found

- The standard tolerance IT is read from the table by nominal size range and tolerance grade
- For shafts a to h, the fundamental deviation is the upper limit deviation es; for j to zc it is the lower limit deviation ei. The other deviation is found by adding or subtracting IT
- For holes A to H, EI = −es (the shaft value with the same letter, with the sign reversed)
- For holes K, M and N (grade 8 and finer) and P to ZC (grade 7 and finer), ES = −ei + Δ. Δ depends on the nominal size range and the tolerance grade, and is set so that fits whose hole and shaft grades differ by one (such as H7/p6 and P7/h6) have the same clearance and interference
- Exceptions: for N in grade 9 and coarser, ES = 0, and for sizes up to 3 mm, ES = −4 µm. For J, the table values are used
- JS and js are ±IT/2
- A size on the boundary between ranges belongs to the lower range (10 mm is in "above 6 up to and including 10")

### Clearance and interference

- Minimum clearance = lower limit deviation of the hole − upper limit deviation of the shaft (smallest hole, largest shaft)
- Maximum clearance = upper limit deviation of the hole − lower limit deviation of the shaft (largest hole, smallest shaft)
- A negative value means interference
- If the minimum clearance is 0 or more, it is a clearance fit; if the maximum clearance is 0 or less, it is an interference fit; otherwise it is a transition fit

### Effect of coating (plain cylindrical fits)

A coating thickness t on a cylindrical surface changes the diameter by 2t. The shaft becomes 2t larger and the hole 2t smaller.

- Minimum clearance after coating = hole lower − 2 × maximum hole coating − shaft upper − 2 × maximum shaft coating
- Maximum clearance after coating = hole upper − 2 × minimum hole coating − shaft lower − 2 × minimum shaft coating
- Allowable total coating (hole + shaft, per side) = (minimum clearance before coating − required clearance) ÷ 2
- Allowable coating on the shaft alone = allowable total coating − maximum hole coating

### Example: H7/g6 at a nominal size of 25 mm

| | Upper limit deviation | Lower limit deviation |
|---|---|---|
| Hole H7 (IT7 = 21 µm) | +21 µm | 0 µm |
| Shaft g6 (IT6 = 13 µm) | −7 µm | −20 µm |

- Before coating: minimum clearance 0 − (−7) = 7 µm, maximum clearance 21 − (−20) = 41 µm (clearance fit)
- Allowable coating on the shaft: up to 7 ÷ 2 = 3.5 µm
- With 10 to 20 µm on the shaft, the minimum clearance is 7 − 2 × 20 = −33 µm (33 µm interference) and the maximum clearance is 41 − 2 × 10 = 21 µm. Depending on the actual sizes and coating, some parts assemble and some do not
- With an e6 shaft in the same grade 6 (−40 / −53 µm), the minimum clearance after coating is 0 − (−40) − 40 = 0 µm

## Threads (internal and external)

### Basic sizes

For a metric thread of pitch P, the sizes are based on the height of the fundamental triangle H = 0.866025 P.

- Pitch diameter d2 = D2 = d − 0.75 H = d − 0.649519 P
- Minor diameter of the internal thread D1 = d − 1.25 H = d − 1.082532 P
- Minor diameter of the external thread d3 = d − 1.25 H − H/6 = d − 1.226869 P (reference value; no minimum is specified)

### Tolerance classes

- Tolerance positions: e, f, g and h for external threads, G and H for internal threads. h and H have a fundamental deviation of 0; e, f, g and G provide an allowance, for example for coating
- Tolerance grades: the pitch diameter tolerance (TD2 for internal, Td2 for external threads), the minor diameter tolerance of the internal thread TD1 and the major diameter tolerance of the external thread Td are read from the tables. The pitch diameter tolerance depends on the nominal diameter range and the pitch; the minor and major diameter tolerances depend on the pitch only
- 5g6g means "5g for the pitch diameter and 6g for the major diameter"; 6g means "6g for both"
- JIS recommends tolerance classes by length of thread engagement (S, N, L) and tolerance quality (fine, medium, coarse). Choosing the tolerance quality, length of thread engagement and tolerance positions selects the internal and external thread classes from the table below. You can also select the internal and external thread classes directly

#### Recommended tolerance classes (JIS B 0209-1 (ISO 965-1:1998))

| Quality | Internal G (S / N / L) | Internal H | External e | External f | External g | External h |
|---|---|---|---|---|---|---|
| Fine | ― / ― / ― | 4H / 5H / 6H | ― / ― / ― | ― / ― / ― | ― / 4g / 5g4g | 3h4h / 4h / 5h4h |
| Medium | 5G / 6G / 7G | 5H / 6H / 7H | ― / 6e / 7e6e | ― / 6f / ― | 5g6g / 6g / 7g6g | 5h6h / 6h / 7h6h |
| Coarse | ― / 7G / 8G | ― / 7H / 8H | ― / 8e / 9e8e | ― / ― / ― | ― / 8g / 9g8g | ― / ― / ― |

- General bolts and nuts use 6H/6g, "Medium, Normal (N)". If unsure, choose this
- Any internal thread class in the table may be combined with any external thread class, but H/g, H/h and G/h are recommended to ensure sufficient thread overlap. e and f are used to allow for plating or coating thickness (in this tool they can be chosen as H/e and H/f)
- Some grades in the table are not defined for small pitches (for example, the grade 8 major diameter tolerance from P 0.8 mm, and e from P 0.5 mm). In that case the tool shows the reason and does not calculate
- The boundaries between the lengths of thread engagement S, N and L (which depend on the nominal diameter and pitch) are not checked automatically. Ordinary bolts and nuts with a nut height of about 0.8d are N

### The pitch diameter determines the fit

Internal and external threads engage where their flanks touch. The major and minor diameters (the crests and roots) have more clearance than the pitch diameter, so whether the threads assemble depends on the pitch-diameter clearance.

- Minimum pitch-diameter clearance = EI − es
- Maximum pitch-diameter clearance = (EI + TD2) − (es − Td2)

### Effect of coating (threads)

<div class="figure" id="howtoFig"></div>

When a coating thickness t is applied normal to the flank of a 60° thread, the thread grows radially by t ÷ sin 30° = 2t. The pitch diameter becomes 4t larger over both sides (4t smaller for an internal thread). The crests and roots (major and minor diameters) are close to cylindrical, so they change by 2t.

- Minimum pitch-diameter clearance after coating = EI − es − 4 × (maximum internal thread coating + maximum external thread coating)
- Allowable total coating (internal + external) = (minimum pitch-diameter clearance before coating − required clearance) ÷ 4
- With an H internal thread, the coating on the external thread can be up to |es| ÷ 4. An h external thread has no allowance for coating

The clearance between the flanks (normal to the surface) is 1/4 of the pitch-diameter clearance. The enlarged circle in the "Thread profile" figure shows, without distortion, how both coatings fit into this clearance.

### Example: 6H / 6g on M8 (P 1.25)

- 6H: EI = 0, TD2 = 160 µm → pitch diameter 7.188 to 7.348 mm
- 6g: es = −28 µm, Td2 = 118 µm → pitch diameter 7.042 to 7.160 mm
- Pitch-diameter clearance: minimum 0 − (−28) = 28 µm, maximum 160 − (−28 − 118) = 306 µm
- Allowable coating on the external thread: up to 28 ÷ 4 = 7 µm. With 5 to 8 µm, the minimum clearance is 28 − 4 × 8 = −4 µm (4 µm interference)
- With a 6e external thread (es = −63 µm), the allowable coating increases to 63 ÷ 4 = 15.75 µm

### Typical coating allowance by pitch

The maximum coating thickness (per flank) on the external thread when mated with an H internal thread. It does not depend on the tolerance grade.

| Pitch | g | f | e |
|---|---|---|---|
| 1 mm | 6.5 µm | 10 µm | 15 µm |
| 1.25 mm | 7 µm | 10.5 µm | 15.75 µm |
| 1.5 mm | 8 µm | 11.25 µm | 16.75 µm |
| 1.75 mm | 8.5 µm | 12 µm | 17.75 µm |
| 2 mm | 9.5 µm | 13 µm | 17.75 µm |

Typical spray paint (20 to 40 µm) does not fit on a coarse-pitch thread as it is. The threads need to be masked, or the pitch diameter needs to be made smaller by the amount of plating or coating.

### Inspecting plated threads

Plated threads are usually inspected by checking that a GO gauge for tolerance position h (H for internal threads) passes after plating (JIS B 1044 (ISO 4042)). The "allowable coating" in this tool is the maximum at which the pitch diameter after coating does not enter the mating tolerance zone, which follows the same idea.

## What is not included

- The coating is assumed to be uniform. Electroplating builds up at crests and edges, and spray paint tends to collect in roots and corners, so if you know the distribution, enter the thickest value as the maximum
- The increase in the virtual pitch diameter (the effective size measured with gauges) caused by pitch and flank angle errors is not included
- The dimensions of threads for hot-dip galvanizing (JIS B 0209-4 (ISO 965-4:1998) and JIS B 0209-5 (ISO 965-5:1998)) are not covered
- If the drawing or specification gives other limit deviations, those take precedence
