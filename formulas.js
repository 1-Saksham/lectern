// Formula sheet, grouped in syllabus order.
// Text markup: V_{CE} subscript, e^{x} superscript, [[a¦b]] fraction.
// section(id, title, [lecture video ids], rows). Each row is [name, formula, note].
(() => {
  const section = (id, title, lectures, rows) => ({ id, title, lectures, rows });
  window.FORMULAS = { ec101: [
    { label: "Reference", title: "Constants and Standard Values", sections: [
      section("constants", "Constants at 300 K", [], [
        ["Electron charge", "q = 1.6 × 10^{−19} C"],
        ["Boltzmann constant", "k = 1.38 × 10^{−23} J/K = 8.62 × 10^{−5} eV/K"],
        ["Thermal energy and voltage", "kT = 0.02585 eV,  V_T = [[kT¦q]] ≈ 25.85 mV", "Papers often round V_T to 25 mV or 26 mV. Use the value given."],
        ["Planck constant", "h = 6.63 × 10^{−34} J·s,  ħ = [[h¦2π]]"],
        ["Permittivity", "ε_0 = 8.85 × 10^{−14} F/cm,  ε_{Si} = 11.7ε_0,  ε_{ox} = 3.9ε_0"],
        ["Band gaps", "Si 1.12 eV,  Ge 0.66 eV,  GaAs 1.42 eV"],
        ["Intrinsic concentration of silicon", "n_i ≈ 1.5 × 10^{10} cm^{−3}", "Some books use 1 × 10^{10}."],
        ["Usual silicon values", "V_D = V_{BE} = 0.7 V,  V_{CE(sat)} = 0.2 V", "For germanium, the diode drop is about 0.3 V."]
      ])
    ] },

    { label: "Module I", title: "Fundamentals of Semiconductors", sections: [
      section("bands", "Energy Bands and Fermi Level", [], [
        ["Photon energy and wavelength", "E = hν = [[hc¦λ]],  λ(nm) = [[1240¦E(eV)]]"],
        ["Effective mass", "m* = [[ħ²¦d²E/dk²]]", "Positive at the bottom of a band, negative at the top."],
        ["Fermi function", "f(E) = [[1¦1 + e^{(E − E_F)/kT}]]", "Chance that a state at energy E is filled. It equals ½ at E = E_F. For holes use 1 − f(E)."],
        ["Intrinsic level", "E_i = [[E_C + E_V¦2]] + [[kT¦2]] ln([[N_V¦N_C]])", "At mid-gap when N_C = N_V."],
        ["Fermi level, n-type", "E_F − E_i = kT ln([[N_D¦n_i]])", "Above E_i."],
        ["Fermi level, p-type", "E_i − E_F = kT ln([[N_A¦n_i]])", "Below E_i."]
      ]),
      section("carriers", "Carrier Concentration", [], [
        ["Electrons at equilibrium", "n_0 = N_C e^{−(E_C − E_F)/kT} = n_i e^{(E_F − E_i)/kT}"],
        ["Holes at equilibrium", "p_0 = N_V e^{−(E_F − E_V)/kT} = n_i e^{(E_i − E_F)/kT}"],
        ["Effective density of states", "N_C = 2([[2πm_n*kT¦h²]])^{3/2}", "N_V is the same with m_p*. Both vary as T^{3/2}."],
        ["Intrinsic concentration", "n_i = √(N_C N_V) e^{−E_g/2kT}"],
        ["Band gap from n_i", "E_g = 2kT ln([[√(N_C N_V)¦n_i]])"],
        ["Mass action law", "n_0 p_0 = n_i²", "At thermal equilibrium, for any doping."],
        ["Charge neutrality", "n_0 + N_A = p_0 + N_D", "With all dopants ionised."],
        ["n-type, exact", "n_0 = [[N_D − N_A¦2]] + √(([[N_D − N_A¦2]])² + n_i²)"],
        ["n-type, approximate", "n_0 ≈ N_D,  p_0 ≈ [[n_i²¦N_D]]", "When N_D ≫ n_i and N_A = 0. For p-type, swap the roles: p_0 ≈ N_A."]
      ]),
      section("transport", "Drift, Diffusion and Resistivity", [], [
        ["Drift velocity and mobility", "v_d = μE,  μ = [[qτ¦m*]]", "Here τ is the mean time between collisions."],
        ["Drift current density", "J = q(nμ_n + pμ_p)E"],
        ["Conductivity and resistivity", "σ = q(nμ_n + pμ_p),  ρ = [[1¦σ]]", "n-type: σ ≈ qN_D μ_n. Intrinsic: σ = qn_i(μ_n + μ_p)."],
        ["Resistance of a bar", "R = [[ρL¦A]]"],
        ["Diffusion current density", "J_n = qD_n [[dn¦dx]],  J_p = −qD_p [[dp¦dx]]"],
        ["Total current density", "J_n = qnμ_n E + qD_n [[dn¦dx]],  J_p = qpμ_p E − qD_p [[dp¦dx]]"],
        ["Einstein relation", "[[D_n¦μ_n]] = [[D_p¦μ_p]] = [[kT¦q]] = V_T"]
      ]),
      section("recombination", "Recombination, Continuity and Poisson Equations", [], [
        ["Recombination rate (low injection)", "U = [[Δp¦τ_p]]", "Holes in n-type material. Use Δn and τ_n in p-type."],
        ["Excess carriers under steady light", "Δp = G_L τ_p"],
        ["Decay after the light is removed", "Δp(t) = Δp(0) e^{−t/τ_p}"],
        ["Diffusion length", "L_p = √(D_p τ_p),  L_n = √(D_n τ_n)"],
        ["Steady-state decay with distance", "Δp(x) = Δp(0) e^{−x/L_p}", "In a long sample."],
        ["Continuity, electrons", "[[∂n¦∂t]] = [[1¦q]] [[∂J_n¦∂x]] + G_n − R_n"],
        ["Continuity, holes", "[[∂p¦∂t]] = −[[1¦q]] [[∂J_p¦∂x]] + G_p − R_p"],
        ["Poisson equation", "[[d²V¦dx²]] = −[[dE¦dx]] = −[[q¦ε]](p − n + N_D − N_A)"]
      ])
    ] },

    { label: "Module II", title: "Diodes and Diode Circuits", sections: [
      section("junction", "PN Junction and Forward Bias", ["icrAf1us2IQ"], [
        ["Built-in potential", "V_{bi} = V_T ln([[N_A N_D¦n_i²]])"],
        ["Depletion width", "W = √([[2ε¦q]] ([[1¦N_A]] + [[1¦N_D]]) (V_{bi} − V))", "V is positive for forward bias and negative for reverse bias."],
        ["Charge balance", "N_A x_p = N_D x_n,  W = x_n + x_p", "The layer extends further into the lightly doped side."],
        ["Maximum field", "E_{max} = [[2(V_{bi} − V)¦W]] = [[qN_D x_n¦ε]]"],
        ["Forward current with a series resistor", "I = [[V_S − 0.7¦R]]"]
      ]),
      section("reverse", "Reverse Bias", ["u_8b4GAUWCg"], [
        ["Barrier height", "V_{bi} + V_R"],
        ["Depletion width", "W = √([[2ε¦q]] ([[1¦N_A]] + [[1¦N_D]]) (V_{bi} + V_R))", "So W grows roughly as √V_R."],
        ["Reverse current", "I ≈ −I_S", "Nearly independent of V_R until breakdown."],
        ["Effect of temperature", "I_S(T_2) = I_S(T_1) × 2^{(T_2 − T_1)/10}", "Doubles for every 10 °C rise."]
      ]),
      section("iv", "V-I Characteristics", ["7ITiehTTh-o"], [
        ["Diode equation", "I = I_S (e^{V/ηV_T} − 1)", "η is 1 to 2."],
        ["Thermal voltage", "V_T = [[kT¦q]] = [[T¦11600]]", "T in kelvin, V_T in volts."],
        ["Voltage change for a current ratio", "V_2 − V_1 = ηV_T ln([[I_2¦I_1]])", "About 60 mV for ten times the current when η = 1."],
        ["Static (DC) resistance", "R_D = [[V_D¦I_D]]"],
        ["Dynamic (AC) resistance", "r_d = [[ηV_T¦I_D]]", "At the operating point, in forward bias."],
        ["Average resistance", "r_{av} = [[ΔV_D¦ΔI_D]]", "Between two points on the curve."],
        ["Forward voltage and temperature", "[[ΔV_D¦ΔT]] ≈ −2 mV/°C", "At constant current."]
      ]),
      section("models", "Ideal Diode and Approximations", ["W_4rBZdd41Q", "b4PBAKXHzM0"], [
        ["First approximation (ideal)", "ON: V_D = 0,  OFF: I_D = 0", "A closed switch in forward bias and an open switch in reverse bias."],
        ["Second approximation", "V_D = 0.7 V,  I_D = [[V_S − 0.7¦R]]"],
        ["Third approximation", "V_D = 0.7 + I_D r_B,  I_D = [[V_S − 0.7¦R + r_B]]", "r_B is the bulk resistance."],
        ["Diode load line", "I_D = [[V_S − V_D¦R]]", "Intercepts: V_S on the voltage axis, V_S/R on the current axis."],
        ["Power in the diode", "P_D = V_D I_D"]
      ]),
      section("zener", "Zener Diode Regulator", ["qVwEVXf3CBQ", "fEqKZKo-Jz0"], [
        ["Is the Zener on?", "[[V_{in} R_L¦R_S + R_L]] ≥ V_Z", "Check this first, with the Zener removed. If it is false, the output is just this divider voltage."],
        ["Series current", "I_S = [[V_{in} − V_Z¦R_S]]"],
        ["Load and Zener current", "I_L = [[V_Z¦R_L]],  I_Z = I_S − I_L"],
        ["Zener power", "P_Z = V_Z I_Z,  I_{ZM} = [[P_{ZM}¦V_Z]]"],
        ["Largest series resistor", "R_{S(max)} = [[V_{in(min)} − V_Z¦I_{ZK} + I_{L(max)}]]", "Keeps at least the knee current I_{ZK} in the Zener."],
        ["Smallest series resistor", "R_{S(min)} = [[V_{in(max)} − V_Z¦I_{ZM} + I_{L(min)}]]", "Keeps the Zener within its power rating."],
        ["Smallest load resistance", "R_{L(min)} = [[V_Z¦I_S − I_{ZK}]]"],
        ["Output with Zener resistance", "V_o = V_Z + I_Z r_Z"],
        ["Line regulation", "[[ΔV_o¦ΔV_{in}]] ≈ [[r_Z¦R_S + r_Z]]"],
        ["Load regulation", "[[V_{NL} − V_{FL}¦V_{FL}]] × 100%"]
      ]),
      section("rectifier-general", "Rectifiers: General Relations", ["gYxH-D9Det8", "8FAaLGxM98U", "OyENxMAVL_k"], [
        ["Transformer", "[[V_2¦V_1]] = [[N_2¦N_1]]"],
        ["Peak from rms (sine wave)", "V_m = √2 V_{rms}"],
        ["Peak load current", "I_m = [[V_m¦R_f + R_L]]", "R_f is the total forward resistance of the conducting diodes."],
        ["Ripple factor", "γ = [[V_{r(rms)}¦V_{dc}]] = √(([[V_{rms}¦V_{dc}]])² − 1)"],
        ["Efficiency", "η = [[P_{dc}¦P_{ac}]] = [[I_{dc}² R_L¦I_{rms}² (R_f + R_L)]]"],
        ["Form factor", "FF = [[V_{rms}¦V_{dc}]]"]
      ]),
      section("halfwave", "Half Wave Rectifier", ["gYxH-D9Det8"], [
        ["Average output", "V_{dc} = [[V_m¦π]] = 0.318V_m,  I_{dc} = [[I_m¦π]]"],
        ["RMS output", "V_{rms} = [[V_m¦2]],  I_{rms} = [[I_m¦2]]"],
        ["With a silicon diode", "V_{o(peak)} = V_m − 0.7", "Use this in place of V_m for a closer average."],
        ["Peak inverse voltage", "PIV = V_m", "It becomes 2V_m with a filter capacitor."],
        ["Ripple", "γ = 1.21,  f_r = f"],
        ["Maximum efficiency", "η = [[40.6%¦1 + R_f/R_L]]", "40.6% for an ideal diode."],
        ["Other factors", "Form factor 1.57,  TUF 0.287"]
      ]),
      section("fullwave", "Full Wave Rectifier (Centre-Tapped)", ["8FAaLGxM98U"], [
        ["Average output", "V_{dc} = [[2V_m¦π]] = 0.637V_m,  I_{dc} = [[2I_m¦π]]", "V_m is the peak of one half of the secondary."],
        ["RMS output", "V_{rms} = [[V_m¦√2]],  I_{rms} = [[I_m¦√2]]"],
        ["With silicon diodes", "V_{o(peak)} = V_m − 0.7", "One diode conducts at a time."],
        ["Peak inverse voltage", "PIV = 2V_m"],
        ["Ripple", "γ = 0.483,  f_r = 2f"],
        ["Maximum efficiency", "η = [[81.2%¦1 + R_f/R_L]]"],
        ["Other factors", "Form factor 1.11,  TUF 0.693"]
      ]),
      section("bridge", "Bridge Rectifier", ["OyENxMAVL_k"], [
        ["Average and RMS output", "V_{dc} = [[2V_m¦π]],  V_{rms} = [[V_m¦√2]]", "V_m is the peak of the whole secondary."],
        ["With silicon diodes", "V_{o(peak)} = V_m − 1.4", "Two diodes conduct in series."],
        ["Peak inverse voltage", "PIV = V_m"],
        ["Ripple", "γ = 0.483,  f_r = 2f"],
        ["Maximum efficiency", "η = [[81.2%¦1 + 2R_d/R_L]]", "R_d is the resistance of one diode."],
        ["Other factors", "Form factor 1.11,  TUF 0.812"]
      ]),
      section("lc", "Choke Input LC Filter", ["DBw2sNphRME"], [
        ["Reactances", "X_L = 2πfL,  X_C = [[1¦2πfC]]", "Use the ripple frequency, 2f for full wave."],
        ["DC output", "V_{dc} ≈ [[2V_m¦π]]", "Less any drop in the choke's own resistance."],
        ["Ripple factor (full wave)", "γ = [[√2¦3]] × [[X_C¦X_L]] = [[1¦6√2 ω²LC]]", "In both forms, X_L and X_C are taken at 2ω and ω is the mains value."],
        ["At 50 Hz mains", "γ = [[1.19¦LC]]", "L in henry and C in microfarad."],
        ["Critical inductance", "L_C = [[R_L¦3ω]]", "Smallest L that keeps the choke current from stopping."]
      ]),
      section("capfilter", "Capacitor and RC Filters", ["97u-Jrab9Ck"], [
        ["Peak-to-peak ripple", "V_{r(pp)} ≈ [[I_{dc}¦f_r C]] = [[V_{dc}¦f_r C R_L]]", "f_r is f for half wave and 2f for full wave."],
        ["DC output", "V_{dc} ≈ V_m − [[V_{r(pp)}¦2]]"],
        ["RMS ripple", "V_{r(rms)} = [[V_{r(pp)}¦2√3]]", "Treats the ripple as a triangular wave."],
        ["Ripple factor, half wave", "γ = [[1¦2√3 fCR_L]]", "f is the mains frequency."],
        ["Ripple factor, full wave", "γ = [[1¦4√3 fCR_L]]"],
        ["Condition for good smoothing", "R_L C ≫ T_r", "T_r = 1/f_r."],
        ["Added RC section, DC", "V′_{dc} = [[R_L¦R + R_L]] V_{dc}"],
        ["Added RC section, ripple", "V′_r ≈ [[X_C¦√(R² + X_C²)]] V_r", "When R_L ≫ X_C."]
      ]),
      section("clippers", "Clippers", ["ZpTQAZbu-44", "w-fHJou73-Y"], [
        ["Positive shunt clipper", "V_{o(max)} = V_B + 0.7", "V_B is the battery in series with the diode. Use V_B alone for an ideal diode."],
        ["Negative shunt clipper", "V_{o(min)} = −(V_B + 0.7)"],
        ["Two-level clipper", "−(V_{B2} + 0.7) ≤ v_o ≤ V_{B1} + 0.7"],
        ["Shunt clipper, diode off", "v_o = [[R_L¦R + R_L]] v_{in}", "With no load, v_o = v_{in}."],
        ["Series clipper, diode on", "v_o = v_{in} − 0.7", "When the diode is off, v_o = 0."]
      ]),
      section("clampers", "Clampers", ["wfc5PYw-IbM", "w-fHJou73-Y"], [
        ["Capacitor voltage", "V_C = V_m − 0.7", "V_m for an ideal diode, with no bias."],
        ["Positive clamper (ideal)", "v_o = v_{in} + V_m", "Runs from 0 to 2V_m."],
        ["Negative clamper (ideal)", "v_o = v_{in} − V_m", "Runs from −2V_m to 0."],
        ["With a bias battery (ideal)", "Positive: V_B to V_B + 2V_m", "V_B is the level at which the bottom of the wave is held."],
        ["Peak-to-peak value", "V_{o(pp)} = V_{in(pp)}", "A clamper never changes this."],
        ["Condition for good clamping", "RC ≥ 10T"]
      ])
    ] },

    { label: "Module II", title: "Special Purpose Diodes", sections: [
      section("varactor", "Varactor Diode", ["7axAQhVdGdI"], [
        ["Junction capacitance", "C_j = [[εA¦W]]"],
        ["Capacitance and reverse voltage", "C_j = [[C_{j0}¦(1 + V_R/V_{bi})^{m}]]", "m = ½ for an abrupt junction and ⅓ for a graded one."],
        ["Tuned frequency", "f = [[1¦2π√(LC)]]"],
        ["Tuning ratio", "TR = [[C_{max}¦C_{min}]]"]
      ]),
      section("led", "Light Emitting Diode", ["DYLuJ9n_8Vs"], [
        ["Emitted wavelength", "λ(nm) = [[1240¦E_g(eV)]]"],
        ["Series resistor", "R_S = [[V_S − V_F¦I_F]]"],
        ["Electrical power", "P = V_F I_F"],
        ["External quantum efficiency", "η = [[P_{opt}/hν¦I_F/q]]", "Photons out for each electron in."]
      ]),
      section("solar", "Solar Cell", ["AaOUzCcgTKs"], [
        ["Output current", "I = I_L − I_S (e^{V/ηV_T} − 1)", "I_L is the light-generated current."],
        ["Open-circuit voltage", "V_{OC} = ηV_T ln([[I_L¦I_S]] + 1)"],
        ["Short-circuit current", "I_{SC} ≈ I_L"],
        ["Fill factor", "FF = [[V_{mp} I_{mp}¦V_{OC} I_{SC}]]"],
        ["Efficiency", "η = [[P_{max}¦P_{in}]] = [[FF × V_{OC} I_{SC}¦G × A]]", "G is the irradiance in W/m² and A is the area."]
      ]),
      section("photodiode", "Photodiode", ["BZLOGi3t740"], [
        ["Photocurrent", "I_{ph} = R_{λ} P_{opt}", "R_{λ} is the responsivity in A/W."],
        ["Total reverse current", "I = I_{dark} + I_{ph}"],
        ["Responsivity", "R_{λ} = [[ηq¦hν]] = [[ηλ(nm)¦1240]]", "η is the quantum efficiency."],
        ["Cutoff wavelength", "λ_c(nm) = [[1240¦E_g(eV)]]", "Longer wavelengths are not absorbed."]
      ]),
      section("tunnel", "Tunnel Diode", ["Fn-BY14YbwU"], [
        ["Average negative resistance", "r_n = [[V_V − V_P¦I_V − I_P]]", "Negative because I_V < I_P. P is the peak point and V the valley point."],
        ["Peak-to-valley ratio", "[[I_P¦I_V]]"]
      ]),
      section("schottky", "Schottky Diode", ["34E5KFvE_bk"], [
        ["Forward drop", "V_F ≈ 0.2 to 0.4 V"],
        ["Barrier height (n-type)", "Φ_B = Φ_m − χ", "Ideal case. Φ_m is the metal work function and χ the electron affinity."],
        ["Current density", "J = A*T² e^{−Φ_B/kT} (e^{V/ηV_T} − 1)", "A* is the Richardson constant."],
        ["Conduction loss", "P = V_F I_F"]
      ])
    ] },

    { label: "Module III", title: "Bipolar Junction Transistors", sections: [
      section("bjt", "BJT Structure and Operation", ["08jcU8rb9SU", "tPE26DO3cDw"], [
        ["Terminal currents", "I_E = I_B + I_C", "Always true, in every region."],
        ["Terminal voltages", "V_{CE} = V_{CB} + V_{BE}"],
        ["Collector current (active)", "I_C = I_S e^{V_{BE}/V_T}"],
        ["Active region (NPN)", "V_{BE} ≈ 0.7 V and V_{CE} > 0.2 V", "Emitter junction forward biased, collector junction reverse biased."],
        ["Saturation", "V_{CE} ≈ 0.2 V,  I_C < βI_B", "Both junctions forward biased."],
        ["Cutoff", "I_B = 0,  I_C ≈ 0", "Both junctions reverse biased."],
        ["Power dissipation", "P_D = V_{CE} I_C + V_{BE} I_B ≈ V_{CE} I_C"]
      ]),
      section("cb", "Common Base Configuration", ["RoN-sXrFXZI"], [
        ["Current gain", "α = [[I_C¦I_E]],  α_{ac} = [[ΔI_C¦ΔI_E]]", "α_{ac} is taken at constant V_{CB}. Typical values are 0.95 to 0.995."],
        ["Collector current with leakage", "I_C = αI_E + I_{CBO}"],
        ["Base current", "I_B = (1 − α)I_E − I_{CBO}"],
        ["Input and output resistance", "r_i = [[ΔV_{EB}¦ΔI_E]],  r_o = [[ΔV_{CB}¦ΔI_C]]", "At constant V_{CB} and constant I_E, in that order."]
      ]),
      section("ce", "Common Emitter Configuration", ["bUx-9zu4syM"], [
        ["Current gain", "β = [[I_C¦I_B]],  β_{ac} = [[ΔI_C¦ΔI_B]]", "β_{ac} is taken at constant V_{CE}."],
        ["α and β", "β = [[α¦1 − α]],  α = [[β¦β + 1]]"],
        ["Emitter current", "I_E = (β + 1)I_B"],
        ["Collector current with leakage", "I_C = βI_B + (β + 1)I_{CBO}"],
        ["Leakage with the base open", "I_{CEO} = (β + 1)I_{CBO}"]
      ]),
      section("cc", "Common Collector Configuration", ["_ayby0owDWg"], [
        ["Current gain", "γ = [[I_E¦I_B]] = β + 1 = [[1¦1 − α]]"],
        ["Emitter current with leakage", "I_E = (β + 1)(I_B + I_{CBO})"],
        ["Emitter follower voltage", "V_E = V_B − 0.7"]
      ]),
      section("ce-curves", "CE Characteristics and Switching", ["ouVd3urrQxs"], [
        ["Input resistance", "r_i = [[ΔV_{BE}¦ΔI_B]]", "At constant V_{CE}."],
        ["Output resistance", "r_o = [[ΔV_{CE}¦ΔI_C]] ≈ [[V_A¦I_C]]", "At constant I_B. V_A is the Early voltage."],
        ["Early effect", "I_C = I_S e^{V_{BE}/V_T} (1 + [[V_{CE}¦V_A]])"],
        ["Saturation current of the circuit", "I_{C(sat)} = [[V_{CC} − V_{CE(sat)}¦R_C]]"],
        ["Test for saturation", "βI_B ≥ I_{C(sat)}", "If true, use I_C = I_{C(sat)} and V_{CE} = 0.2 V."],
        ["Base resistor for a switch", "R_B ≤ [[V_{in} − 0.7¦I_{C(sat)}/β_{min}]]"]
      ])
    ] },

    { label: "Module IV", title: "Field Effect Transistors", sections: [
      section("fet", "FET Basics and Comparison with BJT", ["pd79hGW5ixI", "YR6wMQquFR4"], [
        ["Gate and channel current", "I_G ≈ 0,  I_D = I_S"],
        ["Input resistance", "R_{in} = [[|V_{GS}|¦I_{GSS}]]", "Very high, because the gate leakage I_{GSS} is tiny."],
        ["Transconductance, BJT", "g_m = [[I_C¦V_T]]"],
        ["Transconductance, MOSFET", "g_m = [[2I_D¦V_{GS} − V_{th}]]", "Lower than a BJT at the same current."]
      ]),
      section("jfet", "JFET (n-Channel)", ["5mimDymf0g0"], [
        ["Shockley equation (saturation)", "I_D = I_{DSS}(1 − [[V_{GS}¦V_P]])²", "Valid for V_P ≤ V_{GS} ≤ 0. V_P is negative."],
        ["Saturation condition", "V_{DS} ≥ V_{GS} − V_P"],
        ["Ohmic region", "I_D = I_{DSS}[2(1 − [[V_{GS}¦V_P]])([[V_{DS}¦−V_P]]) − ([[V_{DS}¦V_P]])²]"],
        ["Channel resistance (small V_{DS})", "r_{DS} = [[|V_P|¦2I_{DSS}(1 − V_{GS}/V_P)]]"],
        ["Self-bias", "V_{GS} = −I_D R_S", "Substitute in the Shockley equation, solve, and reject the root beyond V_P."],
        ["Voltage-divider bias", "V_{GS} = V_G − I_D R_S,  V_G = [[R_2¦R_1 + R_2]] V_{DD}"],
        ["Drain-source voltage", "V_{DS} = V_{DD} − I_D(R_D + R_S)"]
      ]),
      section("fet-gm", "Transconductance Curve", ["I3ydCEftQb4"], [
        ["Definition", "g_m = [[ΔI_D¦ΔV_{GS}]]", "At constant V_{DS}."],
        ["At any V_{GS}", "g_m = g_{m0}(1 − [[V_{GS}¦V_P]])"],
        ["Maximum value", "g_{m0} = [[2I_{DSS}¦|V_P|]]", "At V_{GS} = 0."],
        ["From the drain current", "g_m = g_{m0} √([[I_D¦I_{DSS}]])"],
        ["V_{GS} for a wanted current", "V_{GS} = V_P(1 − √([[I_D¦I_{DSS}]]))"],
        ["Drain resistance", "r_d = [[ΔV_{DS}¦ΔI_D]]", "At constant V_{GS}."],
        ["Amplification factor", "μ = g_m r_d"]
      ]),
      section("mosfet", "MOSFET", ["X4_8dh-J4ik"], [
        ["Overdrive voltage", "V_{ov} = V_{GS} − V_{th}", "Cutoff when V_{GS} ≤ V_{th}."],
        ["Device constant", "k = μ_n C_{ox} [[W¦L]]"],
        ["Saturation", "I_D = ½k(V_{GS} − V_{th})²", "When V_{DS} ≥ V_{ov}. Tutorial 2a writes this as I_D = K(V_{GS} − V_{th})², where K = ½k."],
        ["Triode", "I_D = k[(V_{GS} − V_{th})V_{DS} − ½V_{DS}²]", "When V_{DS} < V_{ov}. With K: K[2(V_{GS} − V_{th})V_{DS} − V_{DS}²]."],
        ["Channel-length modulation", "I_D = ½kV_{ov}²(1 + λV_{DS}),  r_o ≈ [[1¦λI_D]]"],
        ["Transconductance", "g_m = kV_{ov} = √(2kI_D) = [[2I_D¦V_{ov}]]"],
        ["V_{GS} for a wanted current", "V_{GS} = V_{th} + √([[2I_D¦k]])"],
        ["p-channel (saturation)", "I_D = ½k_p(V_{SG} − |V_{tp}|)²", "When V_{SD} ≥ V_{SG} − |V_{tp}|. The gate must be lower than the source."],
        ["Depletion type (n-channel)", "I_D = I_{DSS}(1 − [[V_{GS}¦V_P]])²", "V_{GS} may be negative or positive."],
        ["Voltage-divider bias", "V_{GS} = [[R_2¦R_1 + R_2]] V_{DD} − I_D R_S"],
        ["Drain-source voltage", "V_{DS} = V_{DD} − I_D(R_D + R_S)"],
        ["Diode-connected (gate to drain)", "V_{DS} = V_{GS} = V_{DD} − I_D R_D", "Always in saturation when on."]
      ]),
      section("cmos", "CMOS", ["XrzvIUR0fxg"], [
        ["Output levels", "V_{OH} = V_{DD},  V_{OL} = 0"],
        ["Dynamic power", "P_{dyn} = C_L V_{DD}² f"],
        ["Static power", "P_{static} = V_{DD} I_{leak}", "Almost zero."],
        ["Switching threshold", "V_M = [[V_{DD} − |V_{tp}| + rV_{tn}¦1 + r]],  r = √([[k_n¦k_p]])", "V_{DD}/2 for a matched pair."],
        ["Noise margins", "NM_H = V_{OH} − V_{IH},  NM_L = V_{IL} − V_{OL}"],
        ["Propagation delay", "t_p = [[t_{PHL} + t_{PLH}¦2]]"]
      ]),
      section("moscap", "MOS Capacitor and Threshold Voltage", [], [
        ["Oxide capacitance", "C_{ox} = [[ε_{ox}¦t_{ox}]]", "Per unit area."],
        ["Fermi potential (p-type)", "φ_F = V_T ln([[N_A¦n_i]])"],
        ["Onset of strong inversion", "φ_s = 2φ_F"],
        ["Maximum depletion width", "W_{max} = √([[4ε_{Si} φ_F¦qN_A]])"],
        ["Flat-band voltage", "V_{FB} = Φ_{ms} − [[Q_{ox}¦C_{ox}]]"],
        ["Threshold voltage (n-channel)", "V_{th} = V_{FB} + 2φ_F + [[√(4ε_{Si} qN_A φ_F)¦C_{ox}]]"],
        ["Inversion charge", "|Q_n| = C_{ox}(V_{GS} − V_{th})"],
        ["Body effect", "V_{th} = V_{th0} + γ(√(2φ_F + V_{SB}) − √(2φ_F))"]
      ]),
      section("mos-switch", "MOSFET Switch and Power FETs", [], [
        ["On resistance", "R_{DS(on)} ≈ [[1¦k(V_{GS} − V_{th})]]", "In deep triode, where V_{DS} is small."],
        ["On-state voltage", "V_{DS(on)} = [[R_{DS(on)}¦R_{DS(on)} + R_D]] V_{DD}"],
        ["Conduction loss", "P = I_D² R_{DS(on)}", "Multiply by the duty cycle if it is switching."],
        ["Switching loss", "P_{sw} ≈ ½V_{DS} I_D (t_{on} + t_{off}) f", "t_{on} and t_{off} are the transition times."]
      ])
    ] },

    { label: "Module V", title: "New and Emerging Semiconductors", sections: [
      section("nano", "Graphene, Nanotubes and Quantum Dots", [], [
        ["Graphene bands near the Dirac point", "E = ±ħv_F |k|,  v_F ≈ 10^{6} m/s", "Linear bands that touch, so E_g = 0."],
        ["Nanotube diameter", "d = [[a¦π]] √(n² + nm + m²),  a = 0.246 nm", "(n, m) are the chiral indices."],
        ["Metallic or semiconducting", "Metallic if n − m is a multiple of 3", "Otherwise semiconducting."],
        ["Semiconducting nanotube gap", "E_g(eV) ≈ [[0.8¦d(nm)]]", "Approximate."],
        ["Particle in a box", "E_n = [[n²h²¦8m*L²]]", "Energy rises as the size L shrinks."],
        ["Quantum dot gap (Brus equation)", "E = E_g + [[ħ²π²¦2R²]] ([[1¦m_e*]] + [[1¦m_h*]]) − [[1.8q²¦4πεR]]", "R is the dot radius. A smaller dot has a larger gap, so its light is bluer."],
        ["Density of states", "3D ∝ √E,  2D constant,  1D ∝ [[1¦√E]],  0D discrete levels", "Within one sub-band, with E measured from its edge."]
      ])
    ] },

    { label: "Preparation for EC102", title: "Load Line and Transistor Biasing", sections: [
      section("loadline", "Load Lines and the Q Point", ["QBbvca5Az_s"], [
        ["DC load line", "V_{CE} = V_{CC} − I_C(R_C + R_E)", "With I_E ≈ I_C. Leave out R_E if the emitter is grounded."],
        ["Intercepts", "I_{C(sat)} = [[V_{CC}¦R_C + R_E]],  V_{CE(cutoff)} = V_{CC}"],
        ["Slope", "−[[1¦R_C + R_E]]"],
        ["Q-point at the centre", "V_{CEQ} = [[V_{CC}¦2]],  I_{CQ} = [[I_{C(sat)}¦2]]"],
        ["Largest symmetrical current swing", "ΔI_C = smaller of I_{CQ} and I_{C(sat)} − I_{CQ}", "On the DC load line, peak value."],
        ["AC load resistance", "r_L = R_C ∥ R_L = [[R_C R_L¦R_C + R_L]]", "With R_E bypassed."],
        ["AC load line ends", "i_{c(sat)} = I_{CQ} + [[V_{CEQ}¦r_L]],  v_{ce(cutoff)} = V_{CEQ} + I_{CQ} r_L"],
        ["Largest unclipped output", "V_{pp} = 2 × smaller of V_{CEQ} and I_{CQ} r_L"]
      ]),
      section("stability", "Stability Factor", ["4RA7oOtNipw"], [
        ["Definitions", "S = [[ΔI_C¦ΔI_{CO}]],  S′ = [[ΔI_C¦ΔV_{BE}]],  S″ = [[ΔI_C¦Δβ]]", "Each with the other two held constant."],
        ["General formula", "S = [[1 + β¦1 − β(dI_B/dI_C)]]"],
        ["Fixed bias", "S = 1 + β"],
        ["Collector-to-base bias", "S = [[1 + β¦1 + βR_C/(R_B + R_C)]]"],
        ["Voltage-divider bias", "S = [[(1 + β)(1 + R_{TH}/R_E)¦1 + β + R_{TH}/R_E]]", "For emitter bias, use R_B in place of R_{TH}."],
        ["S′ with an emitter resistor", "S′ = [[−β¦R_{TH} + (1 + β)R_E]]", "For fixed bias, S′ = −β/R_B."],
        ["Total change", "ΔI_C = S ΔI_{CO} + S′ ΔV_{BE} + S″ Δβ"]
      ]),
      section("fixed", "Fixed Bias (Base Bias)", ["E-CmyN8nD1Y", "VjVbWg9IdkI"], [
        ["Base current", "I_B = [[V_{CC} − V_{BE}¦R_B]]"],
        ["Collector current and voltage", "I_C = βI_B,  V_{CE} = V_{CC} − I_C R_C"],
        ["Design", "R_C = [[V_{CC} − V_{CEQ}¦I_{CQ}]],  R_B = [[β(V_{CC} − V_{BE})¦I_{CQ}]]"],
        ["Largest β before saturation", "β_{max} = [[I_{C(sat)}¦I_B]]"]
      ]),
      section("feedback", "Collector to Base Bias", ["1YalqxRJUAI", "VjVbWg9IdkI"], [
        ["Base current", "I_B = [[V_{CC} − V_{BE}¦R_B + (β + 1)R_C]]"],
        ["Collector voltage", "V_{CE} = V_{CC} − (β + 1)I_B R_C = V_{BE} + I_B R_B", "R_C carries I_C + I_B."],
        ["Design", "R_C = [[V_{CC} − V_{CEQ}¦I_{CQ} + I_B]],  R_B = [[V_{CEQ} − V_{BE}¦I_B]]"]
      ]),
      section("emitter", "Emitter Bias", ["fAn6hOKrjeA", "VjVbWg9IdkI"], [
        ["Single supply", "I_B = [[V_{CC} − V_{BE}¦R_B + (β + 1)R_E]]", "With a separate base supply, replace V_{CC} by V_{BB}."],
        ["Two supplies, base to ground", "I_B = [[V_{EE} − V_{BE}¦R_B + (β + 1)R_E]]", "V_{EE} is the size of the negative supply."],
        ["Voltages, single supply", "V_E = I_E R_E,  V_{CE} = V_{CC} − I_C R_C − I_E R_E"],
        ["Voltages, two supplies", "V_E = −I_B R_B − V_{BE},  V_C = V_{CC} − I_C R_C"],
        ["Condition for good stability", "(β + 1)R_E ≫ R_B"]
      ]),
      section("divider", "Voltage Divider Bias", ["TysNq8Gww5s", "VjVbWg9IdkI"], [
        ["Thevenin equivalent", "V_{TH} = [[R_2¦R_1 + R_2]] V_{CC},  R_{TH} = [[R_1 R_2¦R_1 + R_2]]"],
        ["Base current (exact)", "I_B = [[V_{TH} − V_{BE}¦R_{TH} + (β + 1)R_E]]"],
        ["Base voltage under load", "V_B = V_{TH} − I_B R_{TH}"],
        ["Collector-emitter voltage", "V_{CE} = V_{CC} − I_C R_C − I_E R_E"],
        ["Approximate method", "V_B ≈ V_{TH},  I_C ≈ I_E = [[V_B − V_{BE}¦R_E]]", "Use only when βR_E ≥ 10R_2."],
        ["Design with divider current I_{div}", "R_2 = [[V_B¦I_{div}]],  R_1 = [[V_{CC} − V_B¦I_{div}]]", "Choose I_{div} ≥ 10I_B, so that I_B can be neglected."]
      ]),
      section("thermal", "Thermal Stability", ["Aja8_2rlDt8"], [
        ["Power at the collector junction", "P_D ≈ V_{CE} I_C"],
        ["Junction temperature", "T_J = T_A + θ_{JA} P_D"],
        ["Thermal resistances in series", "θ_{JA} = θ_{JC} + θ_{CS} + θ_{SA}", "Junction to case, case to sink, sink to air."],
        ["Largest safe power", "P_{D(max)} = [[T_{J(max)} − T_A¦θ_{JA}]]"],
        ["Leakage and temperature", "I_{CBO}(T_2) = I_{CBO}(T_1) × 2^{(T_2 − T_1)/10}"],
        ["V_{BE} and temperature", "[[ΔV_{BE}¦ΔT]] ≈ −2 mV/°C"],
        ["Condition to avoid runaway", "[[∂P_C¦∂T_J]] < [[1¦θ_{JA}]]", "Met if V_{CE} < V_{CC}/2, in circuits with R_C or R_E."]
      ])
    ] },

    { label: "Preparation for EC102", title: "Small-Signal Models and Amplifiers", sections: [
      section("coupling", "Coupling Capacitor", ["MAXEBfqZeVM"], [
        ["Reactance", "X_C = [[1¦2πfC]]", "Open for DC, nearly a short for the signal."],
        ["Input cutoff frequency", "f_L = [[1¦2π(R_s + R_{in})C_1]]"],
        ["Output cutoff frequency", "f_L = [[1¦2π(R_C + R_L)C_2]]"],
        ["Gain near cutoff", "|A| = [[A_{mid}¦√(1 + (f_L/f)²)]]", "0.707A_{mid}, or −3 dB, at f = f_L."],
        ["Design rule", "X_C ≤ [[R_s + R_{in}¦10]] at the lowest signal frequency"]
      ]),
      section("bypass", "Bypass Capacitor", ["CX_8GGWf_1I"], [
        ["Design rule", "X_{CE} ≤ [[R_E¦10]],  so C_E ≥ [[10¦2πf_{min} R_E]]"],
        ["Cutoff frequency", "f_L = [[1¦2πR_{eq} C_E]],  R_{eq} = R_E ∥ (r_e + [[R_s ∥ R_B¦β + 1]])", "R_B is R_1 ∥ R_2 in a divider circuit."],
        ["Gain with bypass", "A_v = −[[R_C ∥ R_L¦r_e]]"],
        ["Gain without bypass", "A_v ≈ −[[R_C ∥ R_L¦r_e + R_E]]"]
      ]),
      section("small-signal", "Transistor Models", ["Vo-EK4JKRnk"], [
        ["Transconductance", "g_m = [[I_C¦V_T]]", "Find I_C from the DC analysis first."],
        ["Base input resistance (hybrid-π)", "r_π = [[β¦g_m]] = [[V_T¦I_B]]"],
        ["Emitter resistance (T model)", "r_e = [[V_T¦I_E]] = [[α¦g_m]] ≈ [[1¦g_m]]"],
        ["Link between the models", "r_π = (β + 1)r_e"],
        ["Output resistance", "r_o = [[V_A¦I_C]]"],
        ["Controlled source", "i_c = g_m v_{be} = βi_b"],
        ["h-parameter equivalents", "h_{ie} ≈ r_π,  h_{fe} = β,  h_{oe} ≈ [[1¦r_o]]"]
      ]),
      section("gains", "Gain Relations for Any Amplifier", ["UqxFSYTQC5o", "RAYUdQ2NAiw", "dRBsqZ2QYxY", "djVlD6DNTcA"], [
        ["AC load", "R′_L = R_C ∥ R_L", "For the emitter follower, R′_L = R_E ∥ R_L."],
        ["Overall gain from the source", "A_{vs} = A_v × [[R_{in}¦R_{in} + R_s]]"],
        ["Current gain", "|A_i| = |A_v| × [[R_{in}¦R_L]]"],
        ["Power gain", "A_p = |A_v| × |A_i|"],
        ["Decibels", "A_v(dB) = 20 log |A_v|,  A_p(dB) = 10 log A_p"]
      ]),
      section("ce-amp", "Common Emitter Amplifier", ["UqxFSYTQC5o", "djVlD6DNTcA"], [
        ["Voltage gain, R_E bypassed", "A_v = −g_m R′_L = −[[βR′_L¦r_π]]", "Inverted, 180° out of phase. Include r_o in parallel if it is given."],
        ["Voltage gain, R_E unbypassed", "A_v = −[[βR′_L¦r_π + (β + 1)R_E]] ≈ −[[R′_L¦r_e + R_E]]"],
        ["Input resistance, bypassed", "R_{in} = R_1 ∥ R_2 ∥ r_π"],
        ["Input resistance, unbypassed", "R_{in} = R_1 ∥ R_2 ∥ [r_π + (β + 1)R_E]"],
        ["Output resistance", "R_{out} = R_C ∥ r_o ≈ R_C"],
        ["Transistor current gain", "[[i_c¦i_b]] = β"]
      ]),
      section("cb-amp", "Common Base Amplifier", ["RAYUdQ2NAiw", "djVlD6DNTcA"], [
        ["Voltage gain", "A_v = +g_m R′_L", "In phase with the input."],
        ["Input resistance", "R_{in} = R_E ∥ r_e ≈ r_e", "Low."],
        ["Output resistance", "R_{out} ≈ R_C"],
        ["Transistor current gain", "[[i_c¦i_e]] = α ≈ 1"]
      ]),
      section("cc-amp", "Common Collector Amplifier (Emitter Follower)", ["dRBsqZ2QYxY", "djVlD6DNTcA"], [
        ["Voltage gain", "A_v = [[R′_L¦r_e + R′_L]] ≈ 1", "R′_L = R_E ∥ R_L. In phase."],
        ["Input resistance", "R_{in} = R_B ∥ (β + 1)(r_e + R′_L)", "High. R_B is the base bias resistance."],
        ["Output resistance", "R_{out} = R_E ∥ (r_e + [[R_s ∥ R_B¦β + 1]])", "Low."],
        ["Transistor current gain", "[[i_e¦i_b]] = β + 1"]
      ])
    ] }
  ] };
})();
