// Question bank.
// Text markup: V_{CE} is a subscript, 10^{16} is a superscript.
// mcq(id, question, options, index of the right option, working, explanation, extras)
// num(id, question, answer, unit, working, explanation, extras)
// Working is written one step per line. Numerical answers accept 1% either side unless `tol` is set.
// extras: at = topic time in the lecture, fig = circuit drawn by circuits.js, source = original paper.
(() => {
  const bank = {}, byLecture = {};
  const add = q => { if (bank[q.id]) throw new Error("Duplicate question " + q.id); bank[q.id] = q; return q.id; };
  const mcq = (id, q, options, answer, work, why, x) => add({ id, type: "mcq", q, options, answer, work, why, ...x });
  const num = (id, q, answer, unit, work, why, x) => add({ id, type: "num", q, answer, unit, work, why, ...x });
  // A lecture quiz: question ids, or "id@seconds" to attach a review time.
  const lecture = (video, ...ids) => { byLecture[video] = ids.map(s => { const [id, at] = s.split("@"); return { id, at: at === undefined ? bank[id].at : +at }; }); };

  const bjt = "Silicon BJT, V_{BE} = 0.7 V, V_{CE(sat)} = 0.2 V.";
  const S = (set, n) => ({ source: `Practice Test Set ${set}, Q${n}` });

  /* ================= Practice Test Set A ================= */
  num("A1", `For the fixed-bias circuit shown, β = 100. Calculate the quiescent collector-emitter voltage V_{CEQ}. ${bjt}`, 6.71, "V",
    "I_B = (12 − 0.7) / 470 kΩ = 24.04 µA\nI_C = βI_B = 100 × 24.04 µA = 2.404 mA\nV_{CEQ} = 12 − 2.404 mA × 2.2 kΩ = 6.71 V",
    "In fixed bias the base loop alone sets I_B. Work in the order I_B, I_C, V_{CE}, then confirm V_{CE} is above 0.2 V so that I_C = βI_B is valid.",
    { ...S("A", 1), fig: { t: "fixed", rb: "470 kΩ", rc: "2.2 kΩ", v: "12 V" } });
  mcq("A2", "A fixed-bias circuit has V_{CC} = 12 V, R_B = 470 kΩ, R_C = 2.2 kΩ and β = 100. The transistor is replaced by one with β = 200, with nothing else changed. Which statement is correct?",
    ["The transistor saturates and V_{CE} = 0.2 V.", "I_C ≈ 4.81 mA and V_{CE} ≈ 1.42 V; it is still in the active region.", "I_C stays at 2.40 mA because I_B is fixed, so V_{CE} is unchanged.", "The transistor goes into cutoff."], 1,
    "I_B is still 24.04 µA, because it does not depend on β\nI_C = 200 × 24.04 µA = 4.81 mA\nV_{CE} = 12 − 4.81 × 2.2 = 1.42 V, which is above 0.2 V",
    "Fixed bias fixes I_B, not I_C. Doubling β doubles I_C and pushes the Q-point close to saturation. This is the main weakness of the circuit.",
    { ...S("A", 2), fig: { t: "fixed", rb: "470 kΩ", rc: "2.2 kΩ", v: "12 V" } });
  mcq("A3", "In the fixed-bias circuit shown, the Q-point is set at I_{CQ} = 3 mA. Take V_{CE(sat)} ≈ 0. What is the maximum symmetrical peak swing in the collector current about the Q-point without clipping?",
    ["1 mA", "2 mA", "3 mA", "5 mA"], 1,
    "I_{C(sat)} = 10 / 2 kΩ = 5 mA\nRoom below Q: 3 − 0 = 3 mA\nRoom above Q: 5 − 3 = 2 mA\nSymmetrical swing = smaller of the two = 2 mA",
    "A symmetrical swing needs equal room on both sides, so the nearer limit decides. Here saturation is reached first. A Q-point at 2.5 mA would give the largest swing.",
    { ...S("A", 3), fig: { t: "fixed", rb: "R_B", rc: "2 kΩ", v: "10 V" } });
  num("A4", `For the collector-to-base feedback circuit shown, β = 100. Using the exact base-current loop equation, find V_{CEQ}. ${bjt}`, 7.45, "V",
    "I_B = (12 − 0.7) / (330 kΩ + 101 × 2.2 kΩ) = 20.46 µA\nCurrent in R_C = I_C + I_B = 101 × 20.46 µA = 2.067 mA\nV_{CEQ} = 12 − 2.067 mA × 2.2 kΩ = 7.45 V",
    "R_C carries I_C + I_B = (β + 1)I_B because the base current is also drawn through it. Using only I_C here gives a slightly wrong answer.",
    { ...S("A", 4), fig: { t: "feedback", rb: "330 kΩ", rc: "2.2 kΩ", v: "12 V" } });
  mcq("A5", "A collector-to-base feedback circuit has V_{CC} = 12 V, R_B = 330 kΩ and R_C = 2.2 kΩ. β doubles from 100 to 200. The approximate percentage increase in I_C is",
    ["100%", "43%", "20%", "0%"], 1,
    "β = 100: I_B = 11.3 / 552.2 kΩ = 20.46 µA, I_C = 2.05 mA\nβ = 200: I_B = 11.3 / 772.2 kΩ = 14.63 µA, I_C = 2.93 mA\nIncrease = (2.93 − 2.05) / 2.05 ≈ 43%",
    "When I_C rises, V_C falls, so less current flows through R_B into the base. The feedback reduces the change to 43%, where fixed bias would show 100%.",
    { ...S("A", 5), fig: { t: "feedback", rb: "330 kΩ", rc: "2.2 kΩ", v: "12 V" } });
  num("A6", `For the voltage-divider bias circuit shown, β = 100. Use the exact Thevenin-equivalent method (do not neglect base-current loading) and find V_{CEQ}. ${bjt}`, 7.05, "V",
    "V_{TH} = 16 × 20 / 80 = 4 V, R_{TH} = 60 kΩ ∥ 20 kΩ = 15 kΩ\nI_B = (4 − 0.7) / (15 kΩ + 101 × 1.5 kΩ) = 19.82 µA\nI_C = 1.982 mA, I_E = 2.002 mA\nV_{CEQ} = 16 − 1.982 × 3 − 2.002 × 1.5 = 7.05 V",
    "R_E appears as (β + 1)R_E in the base loop because it carries the emitter current. Since 151.5 kΩ is much larger than R_{TH}, I_C hardly depends on β.",
    { ...S("A", 6), fig: { t: "divider", r1: "60 kΩ", r2: "20 kΩ", rc: "3 kΩ", re: "1.5 kΩ", v: "16 V" } });
  mcq("A7", "In a voltage-divider bias circuit with an emitter resistor R_E, temperature rises and I_C tends to increase. Which sequence correctly describes how R_E restores the bias?",
    ["I_C ↑ ⇒ V_E ↑ ⇒ V_{BE} ↓ ⇒ I_B ↓ ⇒ I_C is reduced", "I_C ↑ ⇒ V_E ↓ ⇒ V_{BE} ↑ ⇒ I_B ↑ ⇒ I_C is reduced", "I_C ↑ ⇒ V_{CE} ↑ ⇒ I_B ↑ ⇒ I_C is reduced", "Nothing happens, because V_B is fixed by the divider and R_E plays no role"], 0,
    "V_E = I_E R_E, so V_E rises with I_C\nV_{BE} = V_B − V_E, and V_B is held by the divider, so V_{BE} falls\nA smaller V_{BE} gives a smaller I_B, which pulls I_C back down",
    "This is negative feedback: the change produces an effect that opposes it. It works because V_B stays nearly constant while V_E moves.",
    { ...S("A", 7), fig: { t: "divider", r1: "60 kΩ", r2: "20 kΩ", rc: "3 kΩ", re: "1.5 kΩ", v: "16 V" } });
  num("A8", "The n-channel JFET has I_{DSS} = 8 mA and V_P = −4 V. Using Shockley's equation, find V_{DS}. (Reject any root that violates V_P ≤ V_{GS} ≤ 0.)", 10, "V",
    "Gate current is zero, so V_{GS} = −I_D R_S = −I_D (I_D in mA)\nI_D = 8(1 − I_D/4)² gives I_D² − 10I_D + 16 = 0\nI_D = 2 mA or 8 mA. At 8 mA, V_{GS} = −8 V is beyond V_P, so reject it\nV_{DS} = 20 − 2 mA × (4 + 1) kΩ = 10 V",
    "Shockley's equation is a parabola, so the algebra gives two roots. Only the one with V_{GS} between V_P and 0 lies on the real transfer curve.",
    { ...S("A", 8), fig: { t: "jfet", rd: "4 kΩ", rs: "1 kΩ", rg: "1 MΩ", v: "20 V" } });
  num("A9", "The enhancement n-MOSFET has V_{th} = 1 V and k = 2 mA/V². In saturation, I_D = ½k(V_{GS} − V_{th})². Find V_{DS} at the Q-point. (Reject the root that gives V_{GS} < V_{th}.)", 5.21, "V",
    "V_G = 12 × 1 / 3 = 4 V, so V_{GS} = 4 − I_D (I_D in mA)\nI_D = ½ × 2 × (3 − I_D)² gives I_D² − 7I_D + 9 = 0\nI_D = 1.697 mA (the root 5.30 mA gives V_{GS} < 0)\nV_{DS} = 12 − 1.697 × (3 + 1) = 5.21 V",
    "Check the region at the end: V_{GS} − V_{th} = 1.30 V and V_{DS} = 5.21 V is larger, so the saturation equation was the right one to use.",
    { ...S("A", 9), fig: { t: "nmos", r1: "2 MΩ", r2: "1 MΩ", rd: "3 kΩ", rs: "1 kΩ", v: "12 V" } });
  mcq("A10", "The enhancement p-MOSFET has |V_{tp}| = 1 V and k_p = 1 mA/V² (saturation: I_D = ½k_p(V_{SG} − |V_{tp}|)²). Which statement is correct?",
    ["Saturation region, I_D = 2 mA, V_{SD} = 3 V", "Triode region, I_D < 2 mA", "Saturation region, I_D = 4.5 mA", "Cutoff, because the gate voltage is positive"], 0,
    "V_{SG} = 5 − 2 = 3 V, so the overdrive is 3 − 1 = 2 V\nI_D = ½ × 1 × 2² = 2 mA\nV_D = 2 mA × 1 kΩ = 2 V, so V_{SD} = 5 − 2 = 3 V\n3 V ≥ 2 V, so saturation is confirmed",
    "A p-MOSFET turns on when its gate is lower than its source by more than |V_{tp}|. What matters is V_{SG}, not whether V_G itself is positive.",
    { ...S("A", 10), fig: { t: "pmos", vg: "2 V", rd: "1 kΩ", v: "5 V" } });

  /* ================= Practice Test Set B ================= */
  num("B1", `Design the fixed-bias circuit shown so that I_{CQ} = 2 mA and V_{CEQ} = 6 V with V_{CC} = 12 V and β = 150. Find R_B. ${bjt}`, 847.5, "kΩ",
    "I_B = I_C / β = 2 mA / 150 = 13.33 µA\nR_B = (12 − 0.7) / 13.33 µA = 847.5 kΩ\nAlso, R_C = (12 − 6) / 2 mA = 3 kΩ",
    "Design runs analysis backwards. Start from the wanted I_C, find the I_B it needs, then choose R_B to supply that current.",
    { ...S("B", 1), fig: { t: "fixed", rb: "?", rc: "?", v: "12 V" } });
  mcq("B2", `In the circuit shown, β = 150. Which statement is correct? ${bjt}`,
    ["Active region with I_C = 8.94 mA", "Saturation, with I_C ≈ 4.49 mA and V_{CE} = 0.2 V", "Cutoff, with I_C = 0", "Active region with I_C = 4.49 mA and V_{CE} = 0.2 V"], 1,
    "I_B = 14.3 / 240 kΩ = 59.58 µA, so βI_B = 8.94 mA\nI_{C(sat)} = (15 − 0.2) / 3.3 kΩ ≈ 4.48 mA\nβI_B is larger than I_{C(sat)}, so the transistor is saturated",
    "The collector circuit cannot supply more than I_{C(sat)}. When βI_B asks for more, the transistor saturates and I_C = βI_B no longer applies.",
    { ...S("B", 2), fig: { t: "fixed", rb: "240 kΩ", rc: "3.3 kΩ", v: "15 V" } });
  num("B3", "The DC load line and Q-point of a fixed-bias amplifier (V_{CC} = 12 V, β = 100, V_{BE} = 0.7 V) are shown. Read the values from the graph and find R_B.", 282.5, "kΩ",
    "From the graph, I_{CQ} = 4 mA\nI_B = 4 mA / 100 = 40 µA\nR_B = (12 − 0.7) / 40 µA = 282.5 kΩ",
    "The intercepts give the collector circuit: V_{CC} = 12 V and R_C = 12 V / 6 mA = 2 kΩ. The Q-point gives I_C, which leads to I_B and then R_B.",
    { ...S("B", 3), fig: { t: "loadline" } });
  mcq("B4", "In a fixed-bias circuit (active region), R_C is doubled while V_{CC} and I_B are unchanged. Which statement is correct?",
    ["Both intercepts of the DC load line double.", "The V_{CE} intercept is unchanged, the I_C intercept halves, and the Q-point moves toward saturation.", "The I_C intercept is unchanged, the V_{CE} intercept doubles, and the Q-point moves toward cutoff.", "The load line shifts parallel to itself and I_{CQ} halves."], 1,
    "V_{CE} intercept = V_{CC}, which does not involve R_C\nI_C intercept = V_{CC} / R_C, which halves\nI_C = βI_B is unchanged, so V_{CE} = V_{CC} − I_C R_C falls",
    "The line pivots about the V_{CC} point and becomes flatter. The Q-point stays on the same I_B curve and slides left toward saturation.",
    S("B", 4));
  num("B5", `Design the collector-to-base feedback circuit shown for V_{CC} = 12 V, I_{CQ} = 2 mA, V_{CEQ} = 6 V and β = 100. Using the exact loop equation, find R_B. ${bjt}`, 265, "kΩ",
    "I_B = 2 mA / 100 = 20 µA\nR_B connects collector to base, so V_{CE} = I_B R_B + V_{BE}\nR_B = (6 − 0.7) / 20 µA = 265 kΩ",
    "R_B sits between the collector (6 V) and the base (0.7 V), so its voltage is V_{CE} − V_{BE}, not V_{CC} − V_{BE}. That is the usual slip here.",
    { ...S("B", 5), fig: { t: "feedback", rb: "?", rc: "?", v: "12 V" } });
  mcq("B6", "For the collector-to-base feedback circuit, the correct base-current expression (from KVL through V_{CC}, R_C, R_B and the base-emitter junction) is",
    ["I_B = (V_{CC} − V_{BE}) / (R_B + R_C)", "I_B = (V_{CC} − V_{BE}) / (R_B + (β + 1)R_C)", "I_B = (V_{CC} − V_{BE}) / (R_B + βR_B)", "I_B = (V_{CC} + V_{BE}) / (R_B + (β + 1)R_C)"], 1,
    "KVL: V_{CC} = (I_C + I_B)R_C + I_B R_B + V_{BE}\nSubstitute I_C + I_B = (β + 1)I_B\nI_B = (V_{CC} − V_{BE}) / (R_B + (β + 1)R_C)",
    "The current in R_C is (β + 1) times the current in R_B, so seen from the base, R_C counts as (β + 1)R_C. That β in the denominator is what gives the stability.",
    { ...S("B", 6), fig: { t: "feedback", rb: "R_B", rc: "R_C", v: "V_{CC}" } });
  num("B7", `For the emitter-bias circuit shown, β = 100. Find V_{CE} = V_C − V_E. ${bjt}`, 7.62, "V",
    "Base loop: 0 − I_B R_B − 0.7 − (β + 1)I_B R_E = −10\nI_B = 9.3 / (47 kΩ + 101 × 4.7 kΩ) = 17.83 µA\nV_E = −17.83 µA × 47 kΩ − 0.7 = −1.54 V\nV_C = 10 − 1.783 mA × 2.2 kΩ = 6.08 V\nV_{CE} = 6.08 − (−1.54) = 7.62 V",
    "The base sits close to ground, so the emitter is slightly negative. Keep the sign of V_E when subtracting, or you will be out by about 3 V.",
    { ...S("B", 7), fig: { t: "emitter", rb: "47 kΩ", rc: "2.2 kΩ", re: "4.7 kΩ", v: "10 V" } });
  num("B8", `For the voltage-divider bias circuit shown, β = 80. Including the base-current loading effect, find the actual base voltage V_B. ${bjt}`, 2.79, "V",
    "V_{TH} = 15 × 10 / 50 = 3 V, R_{TH} = 40 kΩ ∥ 10 kΩ = 8 kΩ\nI_B = (3 − 0.7) / (8 kΩ + 81 × 1 kΩ) = 25.84 µA\nV_B = 3 − 25.84 µA × 8 kΩ = 2.79 V",
    "The base draws current from the divider, so V_B drops a little below the unloaded value of 3 V. The drop is small when R_{TH} is much less than (β + 1)R_E.",
    { ...S("B", 8), fig: { t: "divider", r1: "40 kΩ", r2: "10 kΩ", rc: "2.2 kΩ", re: "1 kΩ", v: "15 V" } });
  num("B9", "The n-channel JFET has I_{DSS} = 9 mA and V_P = −3 V. Find the transconductance g_m at the Q-point. (Reject any root with V_{GS} < V_P.)", 4, "mS",
    "V_{GS} = −0.25 I_D (I_D in mA)\nI_D = 9(1 − I_D/12)² gives I_D² − 40I_D + 144 = 0\nI_D = 4 mA (reject 36 mA), so V_{GS} = −1 V\ng_m = (2I_{DSS}/|V_P|)(1 − V_{GS}/V_P) = 6 × (1 − 1/3) = 4 mS",
    "g_m is the slope of the transfer curve. It is largest at V_{GS} = 0 (6 mS here) and falls to zero at pinch-off, so you must find the Q-point first.",
    { ...S("B", 9), fig: { t: "jfet", rd: "2 kΩ", rs: "250 Ω", rg: "1 MΩ", v: "15 V" } });
  mcq("B10", "The enhancement p-MOSFET has |V_{tp}| = 1.5 V and k_p = 2 mA/V² (triode: I_D = k_p[(V_{SG} − |V_{tp}|)V_{SD} − ½V_{SD}²]). Which statement is correct?",
    ["Saturation, I_D = 1 mA, V_{SD} = 0 V", "Triode region, V_{SD} ≈ 0.67 V, I_D ≈ 0.89 mA", "Triode region, V_{SD} = 1.5 V, I_D = 0.75 mA", "Cutoff, because V_G > 0"], 1,
    "V_{SG} = 6 − 3.5 = 2.5 V, so the overdrive is 1 V\nAssume saturation: I_D = 1 mA gives V_{SD} = 6 − 6 = 0 V, which is below 1 V, so the assumption fails\nTriode with I_D = (6 − V_{SD})/6: 6V_{SD}² − 13V_{SD} + 6 = 0\nV_{SD} = 0.67 V and I_D = 0.89 mA",
    "Assume saturation, calculate, then check V_{SD} against the overdrive. If the check fails, redo the problem with the triode equation. The other root, 1.5 V, is not in the triode region.",
    { ...S("B", 10), fig: { t: "pmos", vg: "3.5 V", rd: "6 kΩ", v: "6 V" } });

  /* ================= Practice Test Set C ================= */
  num("C1", "In the fixed-bias circuit shown, β varies from unit to unit. What is the maximum value of β for which the transistor stays in the active region (V_{CE} ≥ V_{CE(sat)} = 0.2 V)? Take V_{BE} = 0.7 V and give the nearest integer.", 188, "",
    "I_B = 11.3 / 360 kΩ = 31.39 µA\nI_{C(sat)} = (12 − 0.2) / 2 kΩ = 5.9 mA\nβ_{max} = 5.9 mA / 31.39 µA = 187.96 ≈ 188",
    "At the edge of saturation, βI_B just equals I_{C(sat)}. Any transistor with a higher β would saturate in this circuit. Strictly, 187 is the last whole number inside the limit, so it is accepted too.",
    { ...S("C", 1), tol: 1, fig: { t: "fixed", rb: "360 kΩ", rc: "2 kΩ", v: "12 V" } });
  mcq("C2", "For the voltage-divider bias circuit shown, taking V_{CE(sat)} ≈ 0 and I_E ≈ I_C, the DC load-line intercepts (I_{C(sat)} and V_{CE(cutoff)}) are",
    ["4.80 mA and 24 V", "6.15 mA and 24 V", "4.80 mA and 12 V", "21.8 mA and 24 V"], 0,
    "I_{C(sat)} = V_{CC} / (R_C + R_E) = 24 / 5 kΩ = 4.80 mA\nAt cutoff no current flows, so V_{CE} = V_{CC} = 24 V",
    "Both R_C and R_E are in the collector-emitter path, so both belong in the saturation current. Leaving out R_E gives the wrong answer 6.15 mA.",
    { ...S("C", 2), fig: { t: "divider", r1: "110 kΩ", r2: "22 kΩ", rc: "3.9 kΩ", re: "1.1 kΩ", v: "24 V" } });
  num("C3", "Design the voltage-divider bias circuit shown for a Q-point at the middle of the DC load line. Take V_{CC} = 20 V, R_C = 4 kΩ, R_E = 1 kΩ, V_{BE} = 0.7 V, V_{CE(sat)} ≈ 0 and I_E ≈ I_C. Choose the divider current as 1 mA and neglect I_B. Find R_1.", 17.3, "kΩ",
    "I_{C(sat)} = 20 / 5 kΩ = 4 mA, so I_{CQ} = 2 mA\nV_E = 2 mA × 1 kΩ = 2 V, so V_B = 2.7 V\nR_1 = (20 − 2.7) / 1 mA = 17.3 kΩ (and R_2 = 2.7 kΩ)",
    "Fix the Q-point first, then work back: I_C gives V_E, V_E gives V_B, and V_B with the divider current gives R_1 and R_2.",
    { ...S("C", 3), fig: { t: "divider", r1: "?", r2: "?", rc: "4 kΩ", re: "1 kΩ", v: "20 V" } });
  mcq("C4", "The stability factor of a BJT bias circuit is S = (1 + β)(1 + R_{TH}/R_E) / (1 + β + R_{TH}/R_E). For the circuit shown with β = 100, S is approximately",
    ["101", "10", "1", "11"], 1,
    "R_{TH} = 50 kΩ ∥ 12.5 kΩ = 10 kΩ, so R_{TH}/R_E = 10\nS = 101 × 11 / 111 = 10.01",
    "The ideal S is 1 and fixed bias gives 1 + β = 101. A smaller R_{TH} or a larger R_E brings S closer to 1.",
    { ...S("C", 4), fig: { t: "divider", r1: "50 kΩ", r2: "12.5 kΩ", rc: "2 kΩ", re: "1 kΩ", v: "12 V" } });
  num("C5", "For the collector-to-base feedback circuit shown, β = 100 and V_{BE} = 0.7 V. Using the exact loop equation, find I_{CQ}.", 4.63, "mA",
    "I_B = (10 − 0.7) / (100 kΩ + 101 × 1 kΩ) = 46.27 µA\nI_{CQ} = 100 × 46.27 µA = 4.63 mA",
    "Here (β + 1)R_C is as large as R_B, so the feedback is strong. Using fixed-bias working would give 9.3 mA, about twice the real value.",
    { ...S("C", 5), fig: { t: "feedback", rb: "100 kΩ", rc: "1 kΩ", v: "10 V" } });
  mcq("C6", `A BJT is used as a switch to drive a 1 kΩ load, as shown. The transistor has a minimum β = 50. What is the largest value of R_B that still drives it into saturation? ${bjt}`,
    ["44.8 kΩ", "43.0 kΩ", "448 kΩ", "89.6 kΩ"], 0,
    "I_{C(sat)} = (5 − 0.2) / 1 kΩ = 4.8 mA\nI_{B(min)} = 4.8 mA / 50 = 96 µA\nR_{B(max)} = (5 − 0.7) / 96 µA = 44.8 kΩ",
    "Design for the smallest β, because that transistor needs the most base current. In practice R_B is made well below this limit so the switch saturates firmly.",
    { ...S("C", 6), fig: { t: "fixed", rb: "R_B", rc: "1 kΩ", v: "5 V" } });
  mcq("C7", "The JFET (I_{DSS} = 8 mA, V_P = −4 V) is analysed assuming saturation, which gives I_D = 2 mA and V_{GS} = −2 V. Which conclusion is correct?",
    ["It is in saturation, because V_{DS} > 0.", "V_{DS} = 1 V < V_{GS} − V_P = 2 V, so the saturation assumption is invalid and the JFET is in the ohmic region.", "It is in cutoff, because V_{GS} < 0.", "Gate current flows, because V_{GS} < 0."], 1,
    "V_{DS} = 9 − 2 mA × (3 + 1) kΩ = 1 V\nSaturation needs V_{DS} ≥ V_{GS} − V_P = −2 − (−4) = 2 V\n1 V is less than 2 V, so the channel is not pinched off",
    "An assumed region must always be checked. Here the true I_D has to be found again using the ohmic-region equation. A negative V_{GS} is normal and keeps the gate current near zero.",
    { ...S("C", 7), fig: { t: "jfet", rd: "3 kΩ", rs: "1 kΩ", rg: "1 MΩ", v: "9 V" } });
  num("C8", "In the diode-connected enhancement n-MOSFET circuit shown, V_{th} = 2 V, k = 1 mA/V² and I_D = ½k(V_{GS} − V_{th})² in saturation. Find V_{DS}. (Reject the root with V_{GS} < V_{th}.)", 3.77, "V",
    "The gate is tied to the drain, so V_{GS} = V_{DS} = 10 − 4I_D\nI_D = ½(8 − 4I_D)² gives 8I_D² − 33I_D + 32 = 0\nI_D = 1.559 mA (the other root gives V_{GS} < 2 V)\nV_{DS} = 10 − 4 × 1.559 = 3.77 V",
    "With gate and drain joined, V_{DS} = V_{GS}, which is always more than V_{GS} − V_{th}. A diode-connected enhancement MOSFET that is on is therefore always in saturation.",
    { ...S("C", 8), fig: { t: "diodemos", rd: "4 kΩ", v: "10 V" } });
  num("C9", "The enhancement p-MOSFET has |V_{tp}| = 1.2 V and k_p = 1 mA/V², with I_D = ½k_p(V_{SG} − |V_{tp}|)² in saturation. Verify that it is in saturation and find I_D.", 1.62, "mA",
    "V_{SG} = 8 − 5 = 3 V, so the overdrive is 1.8 V\nI_D = ½ × 1 × 1.8² = 1.62 mA\nV_{SD} = 8 − 1.62 × 2 = 4.76 V ≥ 1.8 V, so saturation is confirmed",
    "For a p-MOSFET, use V_{SG} and V_{SD} so every quantity is positive. The steps are then the same as for an n-MOSFET.",
    { ...S("C", 9), fig: { t: "pmos", vg: "5 V", rd: "2 kΩ", v: "8 V" } });
  mcq("C10", "Which statement about temperature effects and thermal stability of BJTs and power MOSFETs is correct?",
    ["In a BJT, V_{BE} falls by about 2 mV/°C and β rises with temperature, so I_C tends to increase (thermal-runaway risk); in a MOSFET, mobility falls with temperature, which tends to limit I_D.", "In a BJT, I_C falls as temperature rises; in a MOSFET, I_D always rises without limit.", "Both devices have a strong positive temperature coefficient of current, so both are prone to thermal runaway.", "Neither device parameter depends on temperature."], 0,
    "BJT: V_{BE} ↓, β ↑ and leakage ↑ with temperature, so I_C ↑, power ↑ and temperature ↑ again\nMOSFET at high current: mobility ↓ with temperature, so I_D ↓",
    "The BJT has positive thermal feedback, which can run away. The MOSFET at high current has negative thermal feedback, which protects it.",
    S("C", 10));

  /* ================= Module II: Diodes and diode circuits ================= */
  mcq("d1a", "Why does the depletion layer contain almost no free carriers?",
    ["The battery removes them", "Electrons and holes that diffuse across recombine, leaving fixed ions behind", "The junction is not doped", "The electric field destroys the atoms there"], 1,
    "Electrons diffuse from n to p, and holes from p to n\nThey recombine near the junction\nFixed donor (+) and acceptor (−) ions remain",
    "Those fixed ions create the electric field and barrier potential that stop further diffusion. No battery is needed for this to happen.", { at: 225 });
  mcq("d1b", "A PN junction is forward biased. What happens?",
    ["The p side goes to the negative terminal and the barrier rises", "The depletion layer widens and only leakage current flows", "The p side goes to the positive terminal, the depletion layer narrows and the barrier falls", "The barrier stays the same but carriers gain charge"], 2,
    "Positive terminal to p, negative terminal to n\nThe applied field opposes the built-in field\nThe barrier falls, so majority carriers can cross",
    "Forward current is a flow of majority carriers. It becomes large once the applied voltage has nearly cancelled the barrier.", { at: 600 });
  num("d1c", "A silicon diode (barrier voltage 0.7 V) is forward biased by a 5 V battery through a 1 kΩ resistor. Find the current.", 4.3, "mA",
    "Voltage across the resistor = 5 − 0.7 = 4.3 V\nI = 4.3 V / 1 kΩ = 4.3 mA",
    "Once the diode conducts, its voltage stays near 0.7 V. The series resistor takes the rest of the supply and sets the current.", { at: 900 });
  mcq("d2a", "The small current in a reverse-biased diode is nearly independent of the reverse voltage because it",
    ["is limited by how fast heat generates minority carriers", "is carried by majority carriers", "flows only through the battery", "is limited by the size of the depletion ions"], 0,
    "Reverse bias blocks majority carriers\nThe field sweeps across any minority carriers that reach the junction\nTheir supply depends on temperature, not on voltage",
    "Raising the voltage cannot create more minority carriers, so the current saturates. Raising the temperature does increase it.", { at: 750 });
  num("d2b", "A junction has a built-in potential of 0.7 V. A reverse voltage of 5 V is applied. What is the new barrier height?", 5.7, "V",
    "Reverse bias adds to the built-in potential\nBarrier = 0.7 + 5 = 5.7 V",
    "The higher barrier needs more exposed ions on each side, which is why the depletion layer also becomes wider.", { at: 600 });
  num("d2c", "The reverse saturation current of a diode is 5 nA at 25 °C and doubles for every 10 °C rise. What is it at 55 °C?", 40, "nA",
    "Temperature rise = 30 °C, which is 3 doublings\nI = 5 × 2³ = 40 nA",
    "Heat breaks more bonds and produces more minority carriers. This leakage is also what starts thermal runaway in transistors.", { at: 750 });
  num("d3a", "On the forward curve, the diode voltage rises from 0.70 V to 0.74 V as the current rises from 10 mA to 20 mA. Find the average dynamic resistance.", 4, "Ω",
    "r_d = ΔV / ΔI = 0.04 V / 10 mA = 4 Ω",
    "Dynamic resistance is the slope between two points, not V/I at one point. The steep forward curve makes it small.", { at: 300 });
  num("d3b", "By how much must the forward voltage of an ideal-exponential diode (η = 1, V_T = 26 mV) increase to make the current 10 times larger?", 59.87, "mV",
    "I ∝ e^{V/V_T} in forward bias\nΔV = V_T ln 10 = 26 mV × 2.303 = 59.87 mV",
    "Only about 60 mV gives ten times the current. That is why the forward voltage is treated as nearly constant at 0.7 V.", { at: 300 });
  mcq("d3c", "Which description of the reverse characteristic is correct?",
    ["Current rises linearly from zero volts", "Current is zero at every reverse voltage", "Current is large until breakdown, then stops", "Current stays tiny until the breakdown voltage, then rises sharply"], 3,
    "Below breakdown, only leakage flows\nAt breakdown, carriers multiply or tunnel and the current rises steeply",
    "Breakdown itself does not have to damage the diode. Overheating does, so a series resistor must limit the current.", { at: 675 });
  num("d4a", "An ideal diode is forward biased by a 10 V supply through a 2 kΩ resistor. Find the current.", 5, "mA",
    "An ideal forward-biased diode is a short circuit, so it drops 0 V\nI = 10 V / 2 kΩ = 5 mA",
    "The ideal model ignores the 0.7 V drop, so it slightly overestimates the current.", { at: 75 });
  mcq("d4b", "The diode in the same circuit (10 V, 2 kΩ) is reversed. For an ideal diode, what are the current and the voltage across the diode?",
    ["5 mA and 0 V", "0 mA and 0 V", "0 mA and 10 V", "5 mA and 10 V"], 2,
    "A reverse-biased ideal diode is an open circuit, so I = 0\nNo current means no drop across the resistor\nThe full 10 V appears across the diode",
    "An open circuit has zero current but not zero voltage. This idea is the basis of peak inverse voltage in rectifiers.", { at: 375 });
  num("d5a", "A diode (0.7 V barrier, 10 Ω bulk resistance) is in series with a 5 V source and a 420 Ω resistor. Using the third approximation, find the total voltage across the diode.", 0.8, "V",
    "I = (5 − 0.7) / (420 + 10) = 10 mA\nV_D = 0.7 + 10 mA × 10 Ω = 0.8 V",
    "The third approximation models the diode as a 0.7 V source in series with a small resistance, so its voltage rises slightly with current.", { at: 300 });
  num("d5b", "A silicon diode is in series with 10 V and 1 kΩ. By what percentage does the ideal model overestimate the current compared with the 0.7 V model?", 7.53, "%",
    "Ideal: 10 mA. With 0.7 V: 9.3 mA\nError = (10 − 9.3) / 9.3 = 7.53%",
    "The error is roughly 0.7 V compared with the supply. At 100 V it would be under 1%, but at 2 V it would be more than 50%.", { at: 450 });
  mcq("d5c", "In which case is the ideal diode model a reasonable choice?",
    ["A 1.5 V battery circuit", "A quick estimate in a 200 V rectifier", "Designing a 0.7 V reference", "Finding the drop across the diode"], 1,
    "0.7 V out of 200 V is 0.35%, which is negligible\n0.7 V out of 1.5 V is nearly half the supply",
    "Choose the simplest model whose error you can accept. The larger the supply, the less the 0.7 V matters.", { at: 0 });
  num("d6a", "A Zener regulator has V_{in} = 12 V, series resistor 200 Ω, V_Z = 6 V and a 1 kΩ load. Find the Zener current.", 24, "mA",
    "I_S = (12 − 6) / 200 Ω = 30 mA\nI_L = 6 / 1 kΩ = 6 mA\nI_Z = 30 − 6 = 24 mA",
    "The series resistor sets the total current. The load takes what it needs and the Zener carries the rest.", { at: 825 });
  mcq("d6b", "Breakdown in a heavily doped diode at about 3 V is mainly due to",
    ["avalanche multiplication in a wide depletion layer", "melting of the junction", "forward injection", "the Zener effect: a strong field in a thin depletion layer pulls electrons out of their bonds"], 3,
    "Heavy doping gives a thin depletion layer\nA small voltage across a thin layer gives a very strong field\nBonds break directly: the Zener effect",
    "Below about 5 V the Zener effect dominates. Above about 6 V, in lightly doped diodes with wider layers, avalanche dominates.", { at: 375 });
  mcq("d6c", "The load is disconnected from a working Zener regulator. What happens to the Zener current?",
    ["It increases by the current the load was taking", "It falls to zero", "It stays the same", "It reverses direction"], 0,
    "I_S = (V_{in} − V_Z) / R_S does not change\nI_Z = I_S − I_L, and I_L is now zero, so I_Z = I_S",
    "No load is the worst case for Zener heating, so the power rating is chosen for this condition.", { at: 975 });
  num("d37a", "A 5 V Zener has a 200 Ω series resistor. The input varies from 9 V to 15 V and the load may be disconnected. Find the maximum power dissipated in the Zener.", 250, "mW",
    "Worst case: highest input, no load\nI_Z = (15 − 5) / 200 Ω = 50 mA\nP = 5 V × 50 mA = 250 mW",
    "Always check a Zener at maximum input and minimum load current. A 500 mW part would leave a safe margin.", { at: 825 });
  num("d37b", "A regulator has V_{in} = 12 V, R_S = 300 Ω, V_Z = 6 V and needs at least 2 mA in the Zener. Find the smallest load resistance it can supply.", 333.33, "Ω",
    "I_S = (12 − 6) / 300 Ω = 20 mA\nI_{L(max)} = 20 − 2 = 18 mA\nR_{L(min)} = 6 / 18 mA = 333.33 Ω",
    "If the load takes more than this, the Zener drops out of breakdown and the output is no longer held at 6 V.", { at: 975 });
  mcq("d37c", "The input to a Zener regulator rises by 2 V while the load is unchanged. Where does the extra 2 V appear?",
    ["Across the load", "Across the Zener", "Across the series resistor", "It is shared equally by the load and the resistor"], 2,
    "V_Z stays nearly constant, and so does the load voltage\nV_{RS} = V_{in} − V_Z rises by 2 V\nThe extra current goes through the Zener",
    "The Zener keeps its voltage by changing its current, and the series resistor absorbs the difference.", { at: 975 });
  num("d8a", "The peak input to an ideal half wave rectifier is 20 V. Find the average (DC) output voltage.", 6.37, "V",
    "V_{dc} = V_m / π = 20 / 3.1416 = 6.37 V",
    "Only one half cycle in each period reaches the load, so the average is about 32% of the peak.", { at: 600 });
  num("d8b", "A transformer secondary gives 12 V rms to a half wave rectifier with a silicon diode (0.7 V). Find the peak output voltage.", 16.27, "V",
    "V_m = 12 × √2 = 16.97 V\nV_{out(peak)} = 16.97 − 0.7 = 16.27 V",
    "Transformer ratings are rms values. Convert to peak first, then subtract the diode drop.", { at: 375 });
  mcq("d8c", "In a half wave rectifier with no filter capacitor and peak input V_m, the peak inverse voltage across the diode is",
    ["V_m / π", "V_m", "2V_m", "V_m / 2"], 1,
    "In the negative half cycle the diode is open and no current flows\nThe load has no drop, so the full V_m appears across the diode",
    "The diode's reverse rating must be higher than this. With a filter capacitor the figure doubles, because the capacitor holds the output near +V_m.", { at: 525 });
  mcq("d9a", "The input to a full wave rectifier is 50 Hz. The frequency of its output ripple is",
    ["25 Hz", "50 Hz", "100 Hz", "200 Hz"], 2,
    "Each input cycle gives two output pulses\nRipple frequency = 2 × 50 = 100 Hz",
    "Higher ripple frequency means the filter capacitor discharges for less time, so full wave output is easier to smooth.", { at: 750 });
  num("d9b", "Each half of a centre-tapped secondary has a peak of 20 V. For ideal diodes, find the peak inverse voltage on each diode.", 40, "V",
    "When one diode conducts, the output is at +20 V\nThe other diode's anode is at −20 V\nPIV = 20 + 20 = 2V_m = 40 V",
    "The non-conducting diode sees the whole secondary. This doubled PIV is a drawback of the centre-tapped circuit.", { at: 600 });
  num("d9c", "Find the average output voltage of the same ideal full wave rectifier, with V_m = 20 V.", 12.73, "V",
    "V_{dc} = 2V_m / π = 40 / 3.1416 = 12.73 V",
    "Both half cycles contribute, so the average is exactly twice that of a half wave rectifier with the same peak.", { at: 750 });
  num("d10a", "A bridge rectifier with silicon diodes (0.7 V each) has a 15 V peak secondary. Find the peak output voltage.", 13.6, "V",
    "Two diodes conduct in series in each half cycle\nV_{out(peak)} = 15 − 2 × 0.7 = 13.6 V",
    "The current always passes through two diodes on its way round the bridge, so two drops are lost.", { at: 675 });
  mcq("d10b", "What is an advantage of the bridge rectifier over the centre-tapped type?",
    ["It uses fewer diodes", "Only one diode drop is lost", "Its ripple frequency is lower", "It needs no centre tap, and each diode sees a PIV of only V_m"], 3,
    "Bridge: 4 diodes, 2 drops, PIV = V_m, ordinary transformer\nCentre-tapped: 2 diodes, 1 drop, PIV = 2V_m, special transformer",
    "The bridge uses more diodes and loses one extra drop. In return it has half the PIV and a simpler transformer.", { at: 75 });
  mcq("d10c", "One diode in a bridge rectifier fails and becomes an open circuit. The output becomes",
    ["a half wave rectified voltage", "zero", "a pure DC voltage", "an unchanged full wave voltage"], 0,
    "One conducting pair is broken, so its half cycle is lost\nThe other pair still conducts in its own half cycle",
    "The average voltage halves and the ripple frequency drops from 100 Hz to 50 Hz. That is a useful sign when fault finding.", { at: 525 });
  num("d11a", "Find the reactance of a 5 H choke to the 100 Hz ripple from a full wave rectifier.", 3.14, "kΩ",
    "X_L = 2πfL = 2π × 100 × 5 = 3141.6 Ω = 3.14 kΩ",
    "The choke's DC resistance is only a few ohms, so DC passes easily while ripple meets thousands of ohms.", { at: 375 });
  mcq("d11b", "How are the parts of a choke input filter connected, and why?",
    ["L in parallel with the load to short out DC", "L in series to oppose ripple, C across the load to bypass what remains", "C in series to pass DC, L across the load", "Both in parallel with the load"], 1,
    "Series L: high reactance to ripple, low resistance to DC\nShunt C: low reactance to ripple, open circuit to DC",
    "Each part does the job its frequency behaviour suits. Swapping them would block the DC you want to keep.", { at: 225 });
  mcq("d11c", "For pure DC, an ideal inductor and an ideal capacitor behave as",
    ["open circuit and short circuit", "both open circuits", "short circuit and open circuit", "both short circuits"], 2,
    "f = 0\nX_L = 2πfL = 0, a short circuit\nX_C = 1 / (2πfC) → ∞, an open circuit",
    "This result is used again in transistor amplifiers, where coupling and bypass capacitors are opened for DC analysis.", { at: 450 });
  num("d12a", "A full wave rectifier (100 Hz ripple) with a 1000 µF capacitor supplies 50 mA. Estimate the peak-to-peak ripple voltage.", 0.5, "V",
    "V_r ≈ I_L / (fC)\n= 0.05 / (100 × 1000 × 10^{−6}) = 0.5 V",
    "Between peaks the capacitor alone feeds the load, so it loses a charge of about I_L/f in each ripple period.", { at: 300 });
  mcq("d12b", "The load resistance on a capacitor filter is reduced. The ripple",
    ["decreases, because the output voltage falls", "stays the same", "disappears", "increases, because the capacitor discharges faster"], 3,
    "Smaller R_L means a larger load current\nV_r ≈ I_L / (fC), so the ripple increases",
    "The time constant R_LC should be much longer than the time between peaks. A heavier load needs a larger capacitor.", { at: 300 });
  mcq("d12c", "The same capacitor and load current are used with a half wave rectifier instead of a full wave one. The ripple is about",
    ["twice as large", "half as large", "the same", "four times as large"], 0,
    "Half wave ripple frequency is 50 Hz, not 100 Hz\nV_r ≈ I_L / (fC), so halving f doubles the ripple",
    "The capacitor has to supply the load for twice as long between recharges.", { at: 375 });
  num("d14a", "A shunt clipper has a silicon diode (0.7 V) in series with a 5 V battery across the output, arranged to clip positive peaks. The input is 12 sin ωt volts. Find the maximum output voltage.", 5.7, "V",
    "The diode conducts when the output reaches 5 + 0.7 V\nAbove this, the extra voltage drops across the series resistor\nV_{out(max)} = 5.7 V",
    "The battery sets the clipping level and the diode adds its own drop. Change the battery and the level moves with it.", { at: 525 });
  num("d14b", "For the same clipper with no load connected, what is the output at the instant the input is −8 V?", -8, "V",
    "At −8 V the diode is reverse biased, so it is open\nNo current flows, so the series resistor drops nothing\nV_{out} = V_{in} = −8 V",
    "A clipper changes only the part of the waveform beyond its clipping level. Everywhere else the output follows the input.", { at: 900 });
  mcq("d14c", "In a series clipper, an ideal diode conducts only during positive half cycles. The output across the load is",
    ["the negative half cycles only", "a constant DC voltage", "the positive half cycles only", "the full sine wave shifted up"], 2,
    "Positive half: diode is a short, so output = input\nNegative half: diode is open, so output = 0",
    "This is the same circuit as a half wave rectifier. The name depends on the purpose: shaping a signal or making DC.", { at: 75 });
  num("d15a", "A sine wave of ±10 V is applied to an ideal positive clamper with no bias battery. Find the maximum output voltage.", 20, "V",
    "The capacitor charges to the input peak, 10 V\nOutput = input + 10 V, so it runs from 0 V to 20 V\nMaximum = 20 V",
    "The charged capacitor acts like a battery in series with the signal and shifts the whole wave up.", { at: 300 });
  mcq("d15b", "Which property of the waveform does a clamper leave unchanged?",
    ["The DC level", "The maximum value", "The minimum value", "The peak-to-peak value"], 3,
    "Every point is shifted by the same amount\nMaximum and minimum both move, but their difference does not",
    "If the peak-to-peak value or the shape has changed, the circuit is a clipper, not a clamper.", { at: 75 });
  mcq("d15c", "For good clamping, the RC time constant compared with the signal period should be",
    ["much larger", "much smaller", "equal", "zero"], 0,
    "The capacitor must hold its charge while the diode is off\nSlow discharge requires RC ≫ T",
    "If RC is too small, the capacitor loses charge in each cycle and the output waveform tilts.", { at: 150 });
  mcq("d16a", "The input is ±10 V and the output runs from 0 V to 20 V with the same shape. The circuit is a",
    ["positive clipper", "clamper", "half wave rectifier", "Zener regulator"], 1,
    "Peak-to-peak in = 20 V, peak-to-peak out = 20 V\nOnly the DC level has moved, by +10 V",
    "Compare peak-to-peak values first. If they are equal, the wave was shifted and not cut.", { at: 75 });
  mcq("d16b", "The input is ±10 V and the output runs from −10 V to +3.7 V with a flat top. The circuit is a",
    ["negative clamper", "voltage doubler", "shunt clipper with a silicon diode and a 3 V battery", "bridge rectifier"], 2,
    "The top is cut off, so it is a clipper\nClipping level = 3 + 0.7 = 3.7 V",
    "A flat top shows that part of the wave has been removed. The clipping level then tells you the battery voltage.", { at: 0 });

  /* ================= Module II: Special purpose diodes ================= */
  mcq("s42a", "The reverse voltage on a varactor diode is increased. Its capacitance",
    ["increases, because more charge is stored", "stays constant", "becomes zero", "decreases, because the depletion layer widens"], 3,
    "The depletion layer acts as the dielectric between p and n\nC = εA / d, and d increases with reverse voltage\nSo C decreases",
    "The junction behaves like a parallel-plate capacitor whose plates move apart as the reverse voltage grows.", { at: 375 });
  num("s42b", "A varactor tunes an LC circuit to 1 MHz. The reverse voltage is raised until its capacitance is one quarter of the original value. Find the new frequency (all of the circuit's capacitance is the varactor).", 2, "MHz",
    "f = 1 / (2π√(LC)), so f ∝ 1/√C\nC/4 gives f × √4 = 2 × 1 MHz = 2 MHz",
    "This is electronic tuning: a DC voltage selects the frequency, with no moving parts.", { at: 75 });
  num("s35a", "An LED material has a band gap of 1.9 eV. Find the wavelength of the light it emits. (Use λ in nm = 1240 / E_g in eV.)", 652.63, "nm",
    "λ = 1240 / 1.9 = 652.63 nm, which is red",
    "The electron releases roughly the band gap energy as a photon when it recombines, so the material fixes the colour.", { at: 600 });
  num("s35b", "An LED with a 2 V forward drop is to run at 15 mA from a 5 V supply. Find the series resistor.", 200, "Ω",
    "Voltage across the resistor = 5 − 2 = 3 V\nR = 3 V / 15 mA = 200 Ω",
    "LED current rises very steeply with voltage, so a resistor must set the current. Without it the LED burns out.", { at: 150 });
  mcq("s35c", "Why is GaAs used for LEDs but not plain silicon?",
    ["GaAs is cheaper", "GaAs has a direct band gap, so recombination gives light instead of mostly heat", "Silicon cannot form a PN junction", "Silicon has no conduction band"], 1,
    "Direct gap: the electron drops straight down and emits a photon\nIndirect gap (Si, Ge): it must also change momentum, so most energy becomes heat",
    "This links to the direct and indirect semiconductors in Module I. Efficient light emission needs a direct gap.", { at: 450 });
  mcq("s38a", "What separates the electrons and holes created by light in a solar cell?",
    ["An external battery", "The metal contacts alone", "The built-in electric field of the depletion layer", "Heat from the sun"], 2,
    "Photons create electron-hole pairs\nThe junction's built-in field sweeps electrons to n and holes to p\nThis charge separation produces a voltage",
    "A solar cell works without external bias. It supplies power, while a photodiode is usually given reverse bias to sense light.", { at: 300 });
  num("s38b", "A 2 m² solar panel in sunlight of 1000 W/m² delivers 360 W. Find its efficiency.", 18, "%",
    "Input power = 1000 × 2 = 2000 W\nη = 360 / 2000 = 18%",
    "The remaining energy is lost as heat, by reflection, and as photons the cell cannot use.", { at: 600 });
  mcq("s38c", "A photon with energy less than the band gap strikes a solar cell. It",
    ["does not create an electron-hole pair", "creates two pairs", "creates one pair and extra voltage", "reverses the current"], 0,
    "An electron needs at least E_g to reach the conduction band\nA photon with less energy cannot provide it",
    "This is one reason a single-junction cell cannot use all of the sun's light.", { at: 150 });
  mcq("s36a", "Why is a photodiode normally operated in reverse bias?",
    ["To make it emit light", "To produce a large current in the dark", "To reduce its sensitivity", "The wide depletion layer collects light-generated carriers quickly, and the dark current is tiny"], 3,
    "Reverse bias widens the depletion layer\nMore pairs form inside it, and the strong field sweeps them out quickly\nWith little dark current, the light signal stands out",
    "In forward bias, the small photocurrent would be lost in the large forward current.", { at: 300 });
  num("s36b", "A photodiode has a responsivity of 0.5 A/W and a dark current of 0.1 µA. Find the total reverse current when 20 µW of light falls on it.", 10.1, "µA",
    "Photocurrent = 0.5 × 20 µW = 10 µA\nTotal = 10 + 0.1 = 10.1 µA",
    "Photocurrent is proportional to light power. The dark current is a small offset that is present even without light.", { at: 600 });
  mcq("s36c", "The dark current of a photodiode is caused by",
    ["thermally generated minority carriers", "light leaking through the case", "forward bias", "recombination that emits photons"], 0,
    "No light, so no photogenerated pairs\nHeat still breaks some bonds and creates pairs\nReverse bias sweeps them across as leakage",
    "It is ordinary reverse saturation current, so it increases with temperature and limits the weakest light you can detect.", { at: 375 });
  mcq("s43a", "What allows electrons to tunnel in a tunnel diode?",
    ["A very light doping level", "A metal contact in place of the p region", "A very thin depletion layer caused by heavy doping", "A high reverse voltage"], 2,
    "Doping is far heavier than in an ordinary diode\nThe depletion layer becomes extremely thin\nElectrons pass through the barrier instead of climbing over it",
    "Tunnelling is a quantum effect and is very fast, so tunnel diodes suit microwave circuits.", { at: 150 });
  num("s43b", "A tunnel diode has a peak point of 0.1 V, 5 mA and a valley point of 0.4 V, 1 mA. Find the average resistance between these points, including its sign.", -75, "Ω",
    "ΔV = 0.4 − 0.1 = 0.3 V\nΔI = 1 − 5 = −4 mA\nR = 0.3 / (−4 mA) = −75 Ω",
    "Current falls while voltage rises, so the slope is negative. This negative resistance can cancel losses and sustain an oscillator.", { at: 525 });
  num("s39a", "A supply delivers 10 A through one diode. How much power is saved by replacing a 0.7 V silicon diode with a 0.3 V Schottky diode?", 4, "W",
    "Silicon: 0.7 × 10 = 7 W\nSchottky: 0.3 × 10 = 3 W\nSaving = 4 W",
    "At high current even a few tenths of a volt matter. This is why power supplies often use Schottky rectifiers.", { at: 150 });
  mcq("s39b", "Why does a Schottky diode switch off faster than a PN diode?",
    ["It has a higher barrier", "Only majority carriers carry its current, so there is no stored minority charge to remove", "It has a wider depletion layer", "It conducts in both directions"], 1,
    "PN diode: injected minority carriers must be cleared before it blocks\nMetal-semiconductor junction: electrons only, with almost no storage",
    "Almost no charge storage means almost no reverse recovery time, so it works well at high frequency.", { at: 450 });

  /* ================= Module III: BJTs ================= */
  mcq("b19a", "Which set of doping levels and sizes is correct for a BJT?",
    ["Emitter light, base heavy, collector thin", "All three regions equal", "Emitter light, base thick, collector heavy", "Emitter heavy, base thin and light, collector large and moderate"], 3,
    "Emitter: heavily doped to supply carriers\nBase: thin and lightly doped so few carriers recombine\nCollector: moderately doped and largest, to handle heat",
    "This is why a transistor works poorly if the collector and emitter are swapped, although both are the same type.", { at: 375 });
  mcq("b19b", "For an NPN transistor to amplify, its junctions must be",
    ["both forward biased", "both reverse biased", "emitter junction forward biased, collector junction reverse biased", "emitter junction reverse biased, collector junction forward biased"], 2,
    "Active: EB forward, CB reverse\nSaturation: both forward\nCutoff: both reverse",
    "The forward-biased emitter junction injects carriers, and the reverse-biased collector junction collects them.", { at: 600 });
  num("b19c", "A silicon NPN transistor is in the active region with its emitter at 1.3 V. What is the base voltage?", 2, "V",
    "V_B = V_E + V_{BE} = 1.3 + 0.7 = 2.0 V",
    "The collector must be higher than the base here, so that the collector junction stays reverse biased.", { at: 600 });
  num("b20a", "In an NPN transistor, I_E = 5 mA and 2% of the emitted electrons recombine in the base. Find the base current.", 0.1, "mA",
    "I_B = 2% of 5 mA = 0.1 mA\nThe remaining 4.9 mA is I_C",
    "I_E = I_B + I_C always holds. The base current replaces the holes used up by recombination.", { at: 600 });
  mcq("b20b", "Most electrons entering the base of an NPN transistor reach the collector because the",
    ["base is thin and lightly doped, so few recombine", "base is thick", "collector junction is forward biased", "base repels holes"], 0,
    "A thin base means a short crossing time\nLight doping means few holes to recombine with\nThe collector junction field then sweeps the electrons across",
    "If the base were thick, the two junctions would act as separate back-to-back diodes and there would be no transistor action.", { at: 375 });
  num("b21a", "In a common base circuit, I_E = 5 mA and I_C = 4.9 mA. Find α.", 0.98, "",
    "α = I_C / I_E = 4.9 / 5 = 0.98",
    "Alpha is the fraction of emitter current that reaches the collector. Typical values are 0.95 to 0.995.", { at: 225, tol: 0.005 });
  mcq("b21b", "In the common base configuration, the input and output are taken at the",
    ["base and collector", "emitter and collector", "base and emitter", "collector and base"], 1,
    "The base is common to both sides\nInput: emitter to base. Output: collector to base",
    "The configuration is named after the terminal shared by input and output. The other two are the input and output terminals.", { at: 75 });
  mcq("b21c", "Why can α never reach 1 in a normal transistor?",
    ["The collector is lightly doped", "The supply voltage is limited", "The emitter current is too small", "Some carriers always recombine in the base"], 3,
    "I_C = I_E − I_B\nI_B is never zero while the transistor conducts\nSo I_C < I_E and α < 1",
    "Even so, a CB stage can still give voltage gain, because its output resistance is much larger than its input resistance.", { at: 450 });
  num("b22a", "A transistor has α = 0.99. Find β.", 99, "",
    "β = α / (1 − α) = 0.99 / 0.01 = 99",
    "To derive it, put I_B = I_E − I_C into β = I_C / I_B and divide through by I_E.", { at: 300 });
  num("b22b", "A transistor with β = 150 has I_B = 20 µA. Find the emitter current.", 3.02, "mA",
    "I_C = 150 × 20 µA = 3.00 mA\nI_E = I_C + I_B = 3.00 + 0.02 = 3.02 mA",
    "I_E = (β + 1)I_B. For quick work I_E ≈ I_C is fine, but exact bias problems need the (β + 1).", { at: 225, tol: 0.005 });
  mcq("b22c", "α increases from 0.98 to 0.99, a change of about 1%. What happens to β?",
    ["It also changes by about 1%", "It stays at 49", "It roughly doubles, from 49 to 99", "It halves"], 2,
    "α = 0.98: β = 0.98 / 0.02 = 49\nα = 0.99: β = 0.99 / 0.01 = 99",
    "Small manufacturing differences in α become large differences in β. That is why bias circuits should not depend on β.", { at: 300 });
  num("b23a", "A transistor has β = 120. Find its common collector current gain γ = I_E / I_B.", 121, "",
    "γ = I_E / I_B = (I_C + I_B) / I_B = β + 1 = 121",
    "The common collector stage has the largest current gain of the three configurations, although only just more than CE.", { at: 375, tol: 0.5 });
  mcq("b23b", "Why is the common collector circuit also called an emitter follower?",
    ["The emitter current equals the base current", "The output at the emitter follows the base voltage, only about 0.7 V lower", "The emitter is grounded", "The emitter follows the collector voltage"], 1,
    "V_E = V_B − 0.7 V\nA change in V_B gives almost the same change in V_E\nVoltage gain ≈ 1",
    "It gives no voltage gain, but it has a high input resistance and a low output resistance. It is therefore used as a buffer.", { at: 0 });
  num("b24a", "A transistor circuit has V_{CC} = 10 V, R_C = 1 kΩ, I_B = 50 µA and β = 100. Assuming the active region, find V_{CE}.", 5, "V",
    "I_C = 100 × 50 µA = 5 mA\nV_{CE} = 10 − 5 mA × 1 kΩ = 5 V\nI_{C(sat)} ≈ 9.8 mA is larger than 5 mA, so the active region is valid",
    "Always compare βI_B with I_{C(sat)}. If I_B were 120 µA, βI_B would be 12 mA, which this circuit cannot supply, so the transistor would saturate.", { at: 1050, source: "Tutorial 2a, Q3" });
  mcq("b24b", "On the CE output characteristics, I_B is held constant while V_{CE} is increased within the active region. The collector current",
    ["rises in proportion to V_{CE}", "falls to zero", "becomes equal to I_B", "stays almost constant, rising only slightly"], 3,
    "In the active region I_C ≈ βI_B\nI_B is fixed, so the curve is nearly flat\nThe slight rise comes from the base narrowing (Early effect)",
    "The flat curve means the collector behaves like a current source controlled by the base. That is what makes amplification possible.", { at: 900 });

  /* ================= Module IV: FETs ================= */
  mcq("f57a", "A BJT is called current controlled and an FET voltage controlled. The reason is that",
    ["an FET has no output current", "an FET needs a very large gate current", "the gate draws almost no current, and its voltage sets the channel conductivity", "a BJT has no input voltage"], 2,
    "BJT: I_C = βI_B, so base current must flow\nFET: V_{GS} changes the channel through an electric field\nGate current ≈ 0",
    "Because the input takes almost no current, an FET has a very high input resistance and barely loads the signal source.", { at: 150 });
  mcq("f57b", "An FET is called a unipolar device because",
    ["it has one terminal", "only one type of carrier (electrons or holes) carries its current", "it works with one polarity of supply", "it has a single PN junction"], 1,
    "n channel: electrons only. p channel: holes only\nA BJT uses both types, so it is bipolar",
    "With no minority carriers to store, an FET can switch quickly and has less noise.", { at: 300 });
  num("f58a", "An n-channel JFET has I_{DSS} = 12 mA and V_P = −6 V. Find I_D at V_{GS} = −2 V using Shockley's equation.", 5.33, "mA",
    "I_D = I_{DSS}(1 − V_{GS}/V_P)²\n= 12 × (1 − 2/6)² = 12 × 0.444 = 5.33 mA",
    "One third of the pinch-off voltage cuts the current by more than half, because the relationship is a square law.", { at: 900, source: "Tutorial 2a, Q14" });
  mcq("f58b", "V_{GS} is fixed and V_{DS} is increased past pinch-off. The drain current",
    ["stays nearly constant", "drops to zero, because the channel is closed", "keeps rising linearly", "reverses"], 0,
    "Extra V_{DS} drops across the pinched-off region near the drain\nThe voltage along the rest of the channel stays the same\nSo I_D stays nearly constant",
    "Pinch-off does not stop the current. The current is cut off only when V_{GS} reaches V_P.", { at: 825 });
  mcq("f59a", "A sensor can supply only a few nanoamperes. Which input stage is the better choice, and why?",
    ["BJT, because it has higher gain", "BJT, because its base needs no current", "Either, because they are the same", "FET, because its gate takes almost no current"], 3,
    "BJT base current is typically in microamperes\nFET gate current is in picoamperes to nanoamperes\nOnly the FET avoids loading the sensor",
    "The BJT usually gives a higher transconductance, so it often wins on gain when the source can supply enough current.", { at: 0 });
  mcq("f59b", "Several power MOSFETs can be connected in parallel to share a large current. This works because",
    ["a hotter MOSFET takes more current", "MOSFETs do not heat up", "a hotter MOSFET has a higher on resistance, so its share of the current falls", "their gates need no voltage"], 2,
    "Temperature ↑ ⇒ mobility ↓ ⇒ on resistance ↑\nThe hottest device passes less current and cools",
    "BJTs behave the other way: the hottest one takes more current, so each needs its own emitter resistor to share safely.", { at: 150 });
  num("f60a", "The drain current of a JFET changes from 5 mA to 3 mA when V_{GS} changes from −1 V to −2 V. Find the average transconductance.", 2, "mS",
    "g_m = ΔI_D / ΔV_{GS} = (5 − 3) mA / 1 V = 2 mS",
    "Transconductance tells you how strongly the gate controls the drain current. A larger g_m gives more amplifier gain.", { at: 225, source: "Tutorial 2a, Q18" });
  num("f60b", "An n-channel JFET has I_{DSS} = 10 mA and V_P = −5 V. Find the V_{GS} needed for I_D = 2.5 mA.", -2.5, "V",
    "√(I_D / I_{DSS}) = √0.25 = 0.5\n1 − V_{GS}/V_P = 0.5, so V_{GS} = 0.5 × (−5) = −2.5 V",
    "The answer must lie between V_P and 0, so the gate is negative with respect to the source. Half of V_P gives a quarter of I_{DSS}.", { at: 300, source: "Tutorial 2a, Q15" });
  mcq("f61a", "Which MOSFET conducts when V_{GS} = 0 and V_{DS} is applied?",
    ["Enhancement type only", "Depletion type, because its channel already exists", "Both types", "Neither type"], 1,
    "Depletion type: channel is built in, so it conducts at V_{GS} = 0\nEnhancement type: V_{GS} must exceed V_{th} to form a channel",
    "An enhancement MOSFET is normally off, which suits switches and logic. A depletion MOSFET is normally on.", { at: 900 });
  mcq("f70a", "In a CMOS inverter with a high input, the state is",
    ["PMOS on, NMOS off, output high", "both on, output high", "both off, output floating", "NMOS on, PMOS off, output low"], 3,
    "High input: NMOS V_{GS} is above threshold, so it is on\nPMOS V_{SG} ≈ 0, so it is off\nThe output is connected to ground through the NMOS",
    "The two transistors always do opposite jobs. The PMOS pulls the output up and the NMOS pulls it down.", { at: 150 });
  mcq("f70b", "Why does CMOS logic use almost no power when its output is not changing?",
    ["One of the two series transistors is always off, so there is no path from supply to ground", "It uses no supply voltage", "Both transistors are always off", "Its resistors are very large"], 0,
    "Input high: PMOS off. Input low: NMOS off\nIn both states the supply-to-ground path is broken\nOnly a tiny leakage current flows",
    "Power is used mainly while switching, to charge and discharge capacitance. This is why CMOS dominates digital ICs.", { at: 375 });
  num("f70c", "A CMOS gate drives 10 pF from a 5 V supply at 10 MHz. Find its dynamic power, P = CV²f.", 2.5, "mW",
    "P = 10 × 10^{−12} × 5² × 10 × 10^{6}\n= 2.5 × 10^{−3} W = 2.5 mW",
    "Power depends on the square of the supply voltage, so lowering the voltage is the most effective way to save power.", { at: 375 });

  /* ================= Preparation for EC102: biasing ================= */
  num("p25a", "A DC load line meets the axes at V_{CE} = 18 V and I_C = 6 mA. The collector resistance is then doubled with the same supply. Find the new current-axis intercept.", 3, "mA",
    "R_C = 18 V / 6 mA = 3 kΩ\nDoubled: 6 kΩ\nNew intercept = 18 / 6 kΩ = 3 mA",
    "The voltage intercept depends only on V_{CC}, so it stays at 18 V. The slope, −1/R_C, becomes half as steep.", { at: 375, source: "Tutorial 2a, Q6" });
  num("p26a", "Find the stability factor S of a fixed-bias circuit that uses a transistor with β = 100.", 101, "",
    "S = ΔI_C / ΔI_{CO} = 1 + β for fixed bias\nS = 101",
    "I_B is held fixed, so nothing opposes the leakage, and it is amplified by 1 + β. This is the worst case.", { at: 375, tol: 0.5 });
  mcq("p26b", "Three circuits have stability factors of 5, 25 and 101. Which one keeps its Q-point steadiest with temperature?",
    ["S = 101", "S = 25", "S = 5", "They are all equally stable"], 2,
    "S is the change in I_C for each unit change in leakage current\nA smaller S means a smaller shift\nThe ideal value is 1",
    "The word stability factor is misleading: a high value means poor stability.", { at: 525 });
  num("p29a", "A transistor is biased from V_{BB} = 5 V through R_B = 220 kΩ, with R_E = 1 kΩ, β = 100 and V_{BE} = 0.7 V. Find I_C.", 1.34, "mA",
    "I_B = (5 − 0.7) / (220 kΩ + 101 × 1 kΩ) = 13.40 µA\nI_C = 100 × 13.40 µA = 1.34 mA",
    "Here R_B is larger than (β + 1)R_E, so I_C still depends noticeably on β. A smaller R_B or a larger R_E would improve it.", { at: 675, source: "Tutorial 2a, Q11" });
  mcq("p31a", "Arrange these circuits from the most to the least sensitive to changes in β.",
    ["Fixed bias, collector-to-base bias, voltage-divider bias", "Voltage-divider bias, fixed bias, collector-to-base bias", "Collector-to-base bias, voltage-divider bias, fixed bias", "All three are equally sensitive"], 0,
    "Fixed: no feedback, so I_C ∝ β\nCollector-to-base: some feedback through R_C\nVoltage divider: V_B is nearly constant and R_E gives strong feedback",
    "Fixed bias is suitable for switches, where the exact I_C does not matter. Amplifiers normally use a voltage divider.", { at: 0 });
  mcq("p31b", "A voltage-divider circuit has V_{CC} = 15 V, R_1 = 47 kΩ, R_2 = 10 kΩ and R_E = 1 kΩ. β changes from 100 to 200. I_C rises by about",
    ["100%", "60%", "25%", "4%"], 3,
    "V_{TH} = 2.63 V, R_{TH} = 8.25 kΩ\nβ = 100: I_C = 100 × 1.93 / 109.2 kΩ = 1.77 mA\nβ = 200: I_C = 200 × 1.93 / 209.2 kΩ = 1.85 mA\nChange ≈ 4%",
    "Because (β + 1)R_E is much larger than R_{TH}, I_C ≈ (V_{TH} − 0.7)/R_E, which does not contain β at all.", { at: 225, source: "Tutorial 2a, Q12" });
  mcq("p32a", "Which sequence describes thermal runaway?",
    ["Temperature ↑ ⇒ leakage ↓ ⇒ I_C ↓ ⇒ power ↓", "Temperature ↑ ⇒ leakage ↑ ⇒ I_C ↑ ⇒ power ↑ ⇒ temperature ↑", "I_C ↑ ⇒ V_E ↑ ⇒ V_{BE} ↓ ⇒ I_C ↓", "Power ↑ ⇒ β ↓ ⇒ I_C ↓ ⇒ temperature ↓"], 1,
    "Heat breaks more bonds in the collector junction, so leakage rises\nThe transistor multiplies it into a larger I_C\nMore I_C means more heat, and the cycle repeats",
    "Each step strengthens the next, so this is positive feedback. The third option is the emitter-resistor action that prevents it.", { at: 450 });
  num("p32b", "A transistor has V_{CE} = 10 V and I_C = 50 mA. Its thermal resistance is 100 °C/W and the surroundings are at 25 °C. Find the junction temperature.", 75, "°C",
    "P = 10 V × 50 mA = 0.5 W\nTemperature rise = 0.5 × 100 = 50 °C\nT_J = 25 + 50 = 75 °C",
    "Most of the heat appears at the collector junction. A heat sink helps by lowering the thermal resistance.", { at: 225 });

  /* ================= Preparation for EC102: small-signal ================= */
  num("p50a", "Find the reactance of a 10 µF coupling capacitor at 1 kHz.", 15.92, "Ω",
    "X_C = 1 / (2πfC) = 1 / (2π × 1000 × 10 × 10^{−6}) = 15.92 Ω",
    "This is negligible beside an input resistance of a few kΩ, so the signal passes almost unchanged.", { at: 225 });
  mcq("p50b", "Why is a coupling capacitor placed between two amplifier stages?",
    ["To increase the DC current", "To convert AC to DC", "To pass the signal while keeping each stage's DC bias separate", "To reduce the supply voltage"], 2,
    "DC: f = 0, so X_C is infinite and the capacitor is open\nSignal: X_C is small, so it passes",
    "Without it, one stage's collector voltage would upset the next stage's base bias and move its Q-point.", { at: 150 });
  num("p50c", "A 1 µF coupling capacitor sits between a 1 kΩ source and a 4 kΩ amplifier input. Find the lower cutoff frequency, f_L = 1 / (2π(R_s + R_{in})C).", 31.83, "Hz",
    "R_s + R_{in} = 5 kΩ\nf_L = 1 / (2π × 5000 × 10^{−6}) = 31.83 Hz",
    "Below this frequency the capacitor's reactance blocks a growing share of the signal. A larger capacitor lowers f_L.", { at: 75, source: "Study guide, EC102 practice Q10" });
  mcq("p51a", "The emitter bypass capacitor of a CE amplifier becomes open circuit. What happens?",
    ["Voltage gain falls sharply, and the DC Q-point stays the same", "Voltage gain rises, and the Q-point shifts", "The transistor goes into cutoff", "Nothing changes"], 0,
    "DC: the capacitor was already open, so the bias is unchanged\nAC: R_E is no longer bypassed, so it gives negative feedback to the signal\nThe gain falls",
    "If an amplifier shows correct DC voltages but very low gain, a failed bypass capacitor is a likely cause.", { at: 375 });
  num("p51b", "R_E = 1 kΩ must be bypassed down to 100 Hz. Using the rule X_C = R_E / 10, find the required capacitance.", 15.92, "µF",
    "X_C = 1000 / 10 = 100 Ω\nC = 1 / (2πfX_C) = 1 / (2π × 100 × 100) = 15.92 µF",
    "Design for the lowest signal frequency, where X_C is largest. In practice you would use the next standard value, such as 22 µF.", { at: 75 });
  num("p52a", "A transistor is biased at I_C = 2 mA. Taking V_T = 25 mV, find its transconductance g_m.", 80, "mS",
    "g_m = I_C / V_T = 2 mA / 25 mV = 80 mS",
    "g_m depends on the bias current, not on β. This is why every amplifier problem starts with the DC analysis.", { at: 600 });
  num("p52b", "The same transistor (g_m = 80 mS) has β = 100. Find r_π.", 1.25, "kΩ",
    "r_π = β / g_m = 100 / 80 mS = 1250 Ω = 1.25 kΩ",
    "r_π is the small-signal resistance seen at the base. Raising I_C raises g_m but lowers r_π.", { at: 375 });
  mcq("p52c", "How are r_π in the hybrid-π model and r_e in the T model related?",
    ["r_π = r_e", "r_π = r_e / β", "r_π = r_e − β", "r_π = (β + 1)r_e"], 3,
    "The same v_{be} drives i_b in one model and i_e in the other\ni_e = (β + 1)i_b\nSo r_π = v_{be}/i_b = (β + 1)v_{be}/i_e = (β + 1)r_e",
    "Both models describe the same transistor and give the same gain. Choose whichever makes the circuit easier.", { at: 675 });
  num("p53a", "A CE amplifier has I_{CQ} = 1 mA, β = 100, R_C = R_L = 5 kΩ and R_E fully bypassed. Take V_T = 25 mV. Find the voltage gain, including its sign.", -100, "",
    "g_m = 1 mA / 25 mV = 40 mS\nR′_L = 5 kΩ ∥ 5 kΩ = 2.5 kΩ\nA_v = −g_m R′_L = −40 mS × 2.5 kΩ = −100",
    "For AC signals the supply is a ground, so R_C and R_L are in parallel. Forgetting R_L would double the answer.", { at: 450, source: "Study guide, EC102 practice Q1" });
  num("p53b", "In the same amplifier (β = 100, r_π = 2.5 kΩ, R′_L = 2.5 kΩ), 200 Ω of R_E is left unbypassed. Find the new voltage gain, including its sign.", -11.01, "",
    "A_v = −βR′_L / (r_π + (β + 1)R_E)\n= −250 kΩ / (2.5 kΩ + 20.2 kΩ) = −11.01",
    "The gain falls about nine times. In return it becomes close to −R′_L/R_E, which hardly depends on the transistor.", { at: 450, source: "Study guide, EC102 practice Q2" });
  mcq("p53c", "What does the negative sign in the voltage gain of a CE amplifier mean?",
    ["The output is smaller than the input", "The output is 180° out of phase with the input", "The transistor is a PNP type", "The amplifier absorbs power"], 1,
    "v_{in} ↑ ⇒ i_b ↑ ⇒ i_c ↑\nMore drop across R_C, so v_{out} ↓",
    "The size of the gain is its magnitude. The sign only tells you the wave is inverted.", { at: 450 });
  num("p54a", "A CB amplifier has g_m = 40 mS and a total AC collector load of 2.5 kΩ. Find the voltage gain.", 100, "",
    "A_v = +g_m R′_L = 40 mS × 2.5 kΩ = +100",
    "The size is the same as for a CE stage with the same transistor and load, but the output is in phase with the input.", { at: 375 });
  mcq("p54b", "The input resistance of a common base amplifier is",
    ["very high, like a MOSFET gate", "equal to R_C", "low, about r_e, usually tens of ohms", "infinite"], 2,
    "The signal is applied to the emitter\nR_{in} ≈ r_e = V_T / I_E\nAt 1 mA, r_e = 25 Ω",
    "A low input resistance loads most sources, but it suits high-frequency circuits and low-impedance lines.", { at: 300 });
  num("p55a", "An emitter follower has I_E = 2 mA, V_T = 25 mV and a total AC emitter load of 1 kΩ. Find its voltage gain.", 0.99, "",
    "r_e = 25 mV / 2 mA = 12.5 Ω\nA_v = R_E / (R_E + r_e) = 1000 / 1012.5 = 0.988 ≈ 0.99",
    "The gain is always slightly below 1. The follower is used for its impedance change and current gain.", { at: 450, source: "Study guide, EC102 practice Q3", tol: 0.005 });
  num("p55b", "For the same follower with β = 100, find the resistance looking into the base, (β + 1)(r_e + R_E).", 102.26, "kΩ",
    "= 101 × (12.5 + 1000) Ω = 102 262 Ω = 102.26 kΩ",
    "A 1 kΩ load looks like about 100 kΩ from the base, so the signal source is barely loaded.", { at: 225 });
  mcq("p56a", "Which configuration gives both voltage gain and current gain well above 1, and so the highest power gain?",
    ["Common emitter", "Common base", "Common collector", "All three equally"], 0,
    "CE: voltage gain high, current gain high (β)\nCB: voltage gain high, current gain ≈ 1\nCC: voltage gain ≈ 1, current gain high",
    "Power gain is voltage gain times current gain. This is why CE is the usual choice for general amplification.", { at: 0 });
  mcq("p56b", "A high-resistance source must drive an 8 Ω speaker without losing most of the signal. The best final stage is",
    ["common base", "common emitter", "common collector", "a stage with no transistor"], 2,
    "CC: high input resistance, so it does not load the source\nCC: low output resistance, so it can drive a small load",
    "The common collector stage works as a buffer. A CE stage usually comes before it to provide the voltage gain.", { at: 150 });
  mcq("p56c", "Which amplifier configuration inverts the signal?",
    ["Common base only", "Common collector only", "All three", "Common emitter only"], 3,
    "CE: output 180° out of phase\nCB and CC: output in phase",
    "In CB and CC stages, a rise at the input causes a rise at the output. Only CE has the falling collector voltage as its output with a base input.", { at: 75 });

  /* ================= Topics without a lecture ================= */
  mcq("m1a", "Silicon has an indirect band gap and GaAs a direct one. What does this mean?",
    ["Silicon has no band gap", "In GaAs an electron can fall to the valence band and emit a photon without changing momentum", "GaAs has a smaller gap than germanium", "Electrons in silicon cannot reach the conduction band"], 1,
    "Direct: conduction band minimum and valence band maximum occur at the same k\nIndirect: they occur at different k, so a lattice vibration (phonon) must also take part",
    "Direct semiconductors are used for LEDs and lasers. Silicon is used for transistors, where light emission is not needed.");
  num("m1b", "At T = 300 K the Fermi energy is E_F = 1.0 eV. Find the Fermi function f(E) at E = 1.025 eV. (kT = 0.02585 eV)", 0.28, "",
    "f(E) = 1 / (1 + e^{(E − E_F)/kT})\n(E − E_F)/kT = 0.025 / 0.02585 = 0.967\nf = 1 / (1 + 2.630) = 0.28",
    "At E = E_F, f is always 0.5. Just one kT above it, the chance of a filled state has already fallen to about 27%.",
    { source: "Tutorial #01, Q1", tol: 0.006 });
  mcq("m1c", "A one-dimensional semiconductor has E(k) = E_0 − A cos(αk). The effective mass of the carriers at k = ±π/α is",
    ["+ħ² / (Aα²)", "zero", "−ħ² / (Aα²)", "infinite"], 2,
    "m* = ħ² / (d²E/dk²)\nd²E/dk² = Aα² cos(αk)\nAt k = ±π/α, cos(±π) = −1, so m* = −ħ² / (Aα²)",
    "This point is the top of the band, where the curve bends downward. A negative electron mass is described more simply as a positive-mass hole.",
    { source: "Tutorial #01, Q2" });
  num("m1d", "The intrinsic carrier concentration of a semiconductor at 300 K is 1.5 × 10^{10} cm^{−3}, and N_C = N_V = 1 × 10^{19} cm^{−3}. Find its band gap. (kT = 0.02585 eV)", 1.05, "eV",
    "n_i = N e^{−E_g/2kT}, so E_g = 2kT ln(N/n_i)\n= 2 × 0.02585 × ln(6.67 × 10^{8})\n= 0.0517 × 20.32 = 1.05 eV",
    "The gap enters as E_g/2kT, so small changes in E_g or T change n_i enormously.", { source: "Tutorial #01, Q3" });
  num("m1e", "A silicon sample at 300 K has an electron concentration of 10^{16} cm^{−3}, with n_i = 10^{10} cm^{−3}. How far above the intrinsic level E_i is the Fermi level? (kT = 0.02585 eV)", 0.357, "eV",
    "n = n_i e^{(E_F − E_i)/kT}\nE_F − E_i = kT ln(10^{16}/10^{10})\n= 0.02585 × 13.816 = 0.357 eV",
    "In n-type material E_F moves up toward the conduction band. Each tenfold increase in doping moves it by about 0.06 eV.", { source: "Tutorial #01, Q5" });
  num("m1f", "Silicon is doped with 10^{18} arsenic atoms per cm³. With n_i = 1.5 × 10^{10} cm^{−3}, find the equilibrium hole concentration.", 225, "cm^{−3}",
    "Arsenic is a donor, so n ≈ N_D = 10^{18} cm^{−3}\np = n_i² / n = 2.25 × 10^{20} / 10^{18} = 225 cm^{−3}",
    "This is the mass action law, np = n_i². Adding electrons raises recombination, so the hole concentration falls far below its intrinsic value.", { source: "Tutorial #01, Q6" });
  num("m1g", "An n-type silicon sample has n = 10^{16} cm^{−3} and μ_n = 1350 cm²/V·s. Find its resistivity. (q = 1.6 × 10^{−19} C)", 0.463, "Ω·cm",
    "σ = qnμ_n = 1.6 × 10^{−19} × 10^{16} × 1350 = 2.16 S/cm\nρ = 1/σ = 0.463 Ω·cm",
    "Holes are ignored because there are so few of them. Doping lowers resistivity by raising n, though very heavy doping also reduces mobility.");
  num("m1h", "Light creates 10^{14} excess holes per cm³ in an n-type sample. The light is switched off, and the hole lifetime is 2 µs. How many excess holes remain after 2 µs? Give your answer in units of 10^{13} cm^{−3}.", 3.68, "× 10^{13} cm^{−3}",
    "With no generation, the continuity equation gives Δp(t) = Δp(0)e^{−t/τ}\n= 10^{14} × e^{−1} = 3.68 × 10^{13} cm^{−3}",
    "The continuity equation keeps account of carriers: change = generation − recombination ± flow. Here only recombination remains.");
  mcq("m4a", "A MOS capacitor on p-type silicon has a large positive gate voltage, above threshold. The surface under the oxide is in",
    ["accumulation, with extra holes", "flat band", "breakdown", "inversion, with a layer of electrons"], 3,
    "Negative gate: holes gather (accumulation)\nSmall positive gate: holes are pushed away (depletion)\nAbove V_{th}: electrons gather (inversion)",
    "The inversion layer is the channel of an enhancement n-MOSFET. The MOS capacitor explains where V_{th} comes from.");
  mcq("m4b", "When a MOSFET is used as a closed switch, it should operate in the",
    ["cutoff region", "triode region, with V_{GS} well above threshold", "saturation region, with V_{DS} large", "breakdown region"], 1,
    "Open switch: cutoff, V_{GS} < V_{th}\nClosed switch: triode, where V_{DS} is small and the device acts as a low resistance",
    "Be careful with the names. A closed BJT switch is in saturation, but a closed MOSFET switch is in the triode region.");
  num("m4c", "A power MOSFET has an on resistance of 0.05 Ω and carries 10 A as a closed switch. Find the power it dissipates.", 5, "W",
    "P = I²R_{DS(on)} = 10² × 0.05 = 5 W",
    "Loss grows with the square of the current. Power FETs use many small cells in parallel to keep the on resistance low.");
  mcq("m5a", "Graphene has very high carrier mobility, but it is difficult to use in digital transistors because",
    ["it is an insulator", "it is three-dimensional", "it has no band gap, so the transistor cannot be switched off fully", "it cannot carry current"], 2,
    "In a flat, pure graphene sheet the conduction and valence bands touch, so E_g = 0\nSome current always flows, giving a poor on/off ratio",
    "Cutting graphene into narrow ribbons, or using other 2D materials such as MoS₂, provides a band gap.");
  mcq("m5b", "A single-walled carbon nanotube can be metallic or semiconducting. This depends on",
    ["the direction in which the graphene sheet is rolled (its chirality) and its diameter", "its colour", "whether it is doped with silicon", "its length only"], 0,
    "A nanotube is a rolled graphene sheet\nThe rolling direction decides which electron states are allowed around the tube\nThis decides whether a band gap appears",
    "Electrons move freely only along the tube, so it is a 1D material. Separating the metallic tubes from the semiconducting ones is a practical challenge.");
  mcq("m5c", "The size of a quantum dot is reduced. The light it emits",
    ["shifts toward red, because the gap becomes smaller", "does not change", "stops completely", "shifts toward blue, because the effective gap becomes larger"], 3,
    "Smaller dot: stronger confinement, so the energy levels spread apart\nLarger energy gap: photons of higher energy and shorter wavelength",
    "The same material can give many colours just by changing the dot size. Displays make use of this. Electrons are confined in all three directions, so a dot is 0D.");

  /* ================= Which questions go with which lecture ================= */
  lecture("icrAf1us2IQ", "d1a", "d1b", "d1c");
  lecture("u_8b4GAUWCg", "d2b", "d2a", "d2c");
  lecture("7ITiehTTh-o", "d3a", "d3b", "d3c");
  lecture("W_4rBZdd41Q", "d4a", "d4b");
  lecture("b4PBAKXHzM0", "d5c", "d5a", "d5b");
  lecture("qVwEVXf3CBQ", "d6b", "d6a", "d6c");
  lecture("fEqKZKo-Jz0", "d37c", "d37a", "d37b");
  lecture("gYxH-D9Det8", "d8a", "d8b", "d8c");
  lecture("8FAaLGxM98U", "d9a", "d9b", "d9c");
  lecture("OyENxMAVL_k", "d10b", "d10a", "d10c");
  lecture("DBw2sNphRME", "d11b", "d11a", "d11c");
  lecture("97u-Jrab9Ck", "d12a", "d12b", "d12c");
  lecture("ZpTQAZbu-44", "d14c", "d14a", "d14b");
  lecture("wfc5PYw-IbM", "d15b", "d15a", "d15c");
  lecture("w-fHJou73-Y", "d16a", "d16b");
  lecture("7axAQhVdGdI", "s42a", "s42b");
  lecture("DYLuJ9n_8Vs", "s35c", "s35a", "s35b");
  lecture("AaOUzCcgTKs", "s38a", "s38c", "s38b");
  lecture("BZLOGi3t740", "s36a", "s36c", "s36b");
  lecture("Fn-BY14YbwU", "s43a", "s43b");
  lecture("34E5KFvE_bk", "s39b", "s39a");
  lecture("08jcU8rb9SU", "b19a", "b19b", "b19c");
  lecture("tPE26DO3cDw", "b20b", "b20a");
  lecture("RoN-sXrFXZI", "b21b", "b21a", "b21c");
  lecture("bUx-9zu4syM", "b22a", "b22b", "b22c");
  lecture("_ayby0owDWg", "b23b", "b23a");
  lecture("ouVd3urrQxs", "b24b", "b24a", "C6@1050");
  lecture("pd79hGW5ixI", "f57a", "f57b");
  lecture("5mimDymf0g0", "f58b", "f58a", "A8@975", "C7@825");
  lecture("YR6wMQquFR4", "f59a", "f59b");
  lecture("I3ydCEftQb4", "f60a", "f60b", "B9@300");
  lecture("X4_8dh-J4ik", "f61a", "A9@825", "A10@825", "C8@825");
  lecture("XrzvIUR0fxg", "f70a", "f70b", "f70c");
  lecture("QBbvca5Az_s", "p25a", "A3@525", "B3@525", "B4@375");
  lecture("4RA7oOtNipw", "p26b", "p26a", "C4@375");
  lecture("E-CmyN8nD1Y", "A1@375", "A2@450", "B1@150", "B2@375");
  lecture("1YalqxRJUAI", "B6@375", "A4@375", "A5@525", "B5@225");
  lecture("fAn6hOKrjeA", "A7@525", "p29a", "B7@675");
  lecture("TysNq8Gww5s", "C2@75", "A6@450", "B8@225", "C3@225");
  lecture("VjVbWg9IdkI", "p31a", "p31b");
  lecture("Aja8_2rlDt8", "p32a", "p32b", "C10@0");
  lecture("MAXEBfqZeVM", "p50b", "p50a", "p50c");
  lecture("CX_8GGWf_1I", "p51a", "p51b");
  lecture("Vo-EK4JKRnk", "p52a", "p52b", "p52c");
  lecture("UqxFSYTQC5o", "p53c", "p53a", "p53b");
  lecture("RAYUdQ2NAiw", "p54b", "p54a");
  lecture("dRBsqZ2QYxY", "p55a", "p55b");
  lecture("djVlD6DNTcA", "p56a", "p56b", "p56c");

  const set = l => Array.from({ length: 10 }, (_, i) => ({ id: l + (i + 1) }));
  const list = (...ids) => ids.map(id => ({ id }));
  window.QUIZZES = {
    bank, byLecture,
    // Mixed practice for each course, by course slug.
    practice: {
      ec101: [
        { slug: "set-a", group: "tests", title: "Transistor Biasing, Set A", summary: "BJT, JFET and MOSFET biasing", minutes: 60, questions: set("A") },
        { slug: "set-b", group: "tests", title: "Transistor Biasing, Set B", summary: "Bias design, load line and FET biasing", minutes: 60, questions: set("B") },
        { slug: "set-c", group: "tests", title: "Transistor Biasing, Set C", summary: "Stability, switching and MOSFET circuits", minutes: 60, questions: set("C") },
        { slug: "semiconductors", group: "topics", label: "Module I", title: "Fundamentals of Semiconductors", summary: "Band gap, Fermi level, carrier concentration, resistivity and recombination", questions: list("m1a", "m1b", "m1c", "m1d", "m1e", "m1f", "m1g", "m1h") },
        { slug: "mos", group: "topics", label: "Module IV", title: "MOS Capacitor, Switch and Power FETs", summary: "The remaining Module IV topics", questions: list("m4a", "m4b", "m4c") },
        { slug: "emerging", group: "topics", label: "Module V", title: "New and Emerging Semiconductors", summary: "Graphene, carbon nanotubes and quantum dots", questions: list("m5a", "m5b", "m5c") }
      ]
    }
  };
})();
