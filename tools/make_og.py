from qcw_og import EN, K, SOFT, render

OUT = "og.png"
NAME = ["はめあい・ねじ", "公差計算機"]
SUBTITLE = ["公差域を図にして、すきま・", "しめしろと許容膜厚を求める"]
CHIPS = [["JIS B 0401", "JIS B 0209"], ["すきま / しめしろ", "許容膜厚"]]
FIG_W = 400
if EN:
    OUT = "og-en.png"
    NAME = ["Fit and Thread", "Tolerance", "Calculator"]
    SUBTITLE = ["Shows tolerance zones and finds", "clearance and allowable coating"]
    CHIPS = [["ISO 286", "ISO 965"], ["Clearance", "Coating limit"]]


def figure(d, font):
    zero, u = 250, 5.5
    zones = [("H7", 24, 120, 0, 21, 70), ("g6", 168, 64, -20, -7, 34), ("k6", 252, 64, 2, 15, 34), ("p6", 336, 64, 22, 35, 34)]
    lf = font("Regular", 20)
    d.line([(0, zero * K), (FIG_W * K, zero * K)], fill=(255, 255, 255, 150), width=2 * K)
    for name, x, w, lo, hi, a in zones:
        top, bot = zero - hi * u, zero - lo * u
        d.rectangle([x * K, top * K, (x + w) * K, bot * K], fill=(255, 255, 255, a), outline=(225, 235, 246), width=3 * K)
        ly = top - 18 if hi > 0 else bot + 18
        d.text(((x + w / 2) * K, ly * K), name, font=lf, fill=SOFT, anchor="mm")
    d.text((0, (zero - 14) * K), "0", font=lf, fill=SOFT, anchor="ls")


render(OUT, NAME, SUBTITLE, CHIPS, figure)
