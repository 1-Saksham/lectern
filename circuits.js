// Draws the circuit for a question as inline SVG. Values come from the question's `fig`.
(() => {
  const line = (...p) => `<path d="M${p.map(a => a.join(" ")).join("L")}"/>`;
  const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="2.5" fill="currentColor"/>`;
  const sub = s => s.replace(/[&<>]/g, "").replace(/_\{?([A-Za-z0-9]+)\}?/g, '<tspan dy="3" font-size="10">$1</tspan><tspan dy="-3">\u200b</tspan>');
  const text = (x, y, s, anchor = "start") => `<text x="${x}" y="${y}" text-anchor="${anchor}">${sub(s)}</text>`;
  const label = (name, v) => v === "?" ? `${name} = ?` : v.startsWith("R_") ? name : `${name} = ${v}`;
  // Resistors: 48 long, centred in the given span.
  const vres = (x, a, b, s, side = 1) => {
    const m = (a + b) / 2, t = m - 24;
    let d = `M${x} ${a}V${t}`;
    for (let i = 0; i < 6; i++) d += `L${x + (i % 2 ? -7 : 7)} ${t + 4 + i * 8}`;
    return `<path d="${d}L${x} ${t + 48}V${b}"/>` + text(x + side * 14, m + 4, s, side > 0 ? "start" : "end");
  };
  const hres = (y, a, b, s) => {
    const m = (a + b) / 2, l = m - 24;
    let d = `M${a} ${y}H${l}`;
    for (let i = 0; i < 6; i++) d += `L${l + 4 + i * 8} ${y + (i % 2 ? 7 : -7)}`;
    return `<path d="${d}L${l + 48} ${y}H${b}"/>` + text(m, y + 22, s, "middle");
  };
  const gnd = (x, y) => line([x, y], [x, y + 8]) + line([x - 9, y + 8], [x + 9, y + 8]) + line([x - 6, y + 12], [x + 6, y + 12]) + line([x - 3, y + 16], [x + 3, y + 16]);
  const supply = (x, y, s) => line([x - 5, y + 6], [x, y], [x + 5, y + 6]) + text(x, y - 8, s, "middle");
  const head = (x, y, ang) => `<path d="M0 0L-8 3.5V-3.5Z" fill="currentColor" stroke="none" transform="translate(${x} ${y}) rotate(${ang})"/>`;
  // Devices: control lead arrives at (x, y); upper and lower terminals leave at (x + 24, y ∓ 24).
  const npn = (x, y) => line([x, y - 15], [x, y + 15]) + line([x, y - 7], [x + 24, y - 24]) + line([x, y + 7], [x + 24, y + 24]) + head(x + 20, y + 21, 35);
  const jfet = (x, y) => line([x, y - 18], [x, y + 18]) + line([x, y - 12], [x + 24, y - 12], [x + 24, y - 24]) + line([x, y + 12], [x + 24, y + 12], [x + 24, y + 24]) + head(x, y, 0);
  const mos = (x, y, p) => line([x, y - 13], [x, y + 13]) + line([x + 5, y - 18], [x + 5, y + 18]) + line([x + 5, y - 13], [x + 24, y - 13], [x + 24, y - 24]) + line([x + 5, y + 13], [x + 24, y + 13], [x + 24, y + 24]) + (p ? `<circle cx="${x - 4}" cy="${y}" r="4" fill="var(--bg)"/>` : "");
  const wrap = (w, h, alt, body) => `<svg class="circuit" viewBox="0 0 ${w} ${h}" role="img" aria-label="${alt.replace(/[_{}"<>&]/g, "")}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`;

  const draw = {
    fixed: f => wrap(320, 232, `Fixed-bias NPN circuit. VCC ${f.v}, RB ${f.rb}, RC ${f.rc}.`,
      supply(190, 28, `V_{CC} = ${f.v}`) + vres(190, 28, 124, label("R_C", f.rc)) + npn(166, 148) + line([190, 172], [190, 196]) + gnd(190, 196) +
      supply(110, 54, "V_{CC}") + vres(110, 54, 148, label("R_B", f.rb), -1) + line([110, 148], [166, 148])),
    feedback: f => wrap(320, 232, `Collector-to-base feedback NPN circuit. VCC ${f.v}, RB ${f.rb}, RC ${f.rc}.`,
      supply(200, 28, f.v === "V_{CC}" ? f.v : `V_{CC} = ${f.v}`) + vres(200, 28, 108, label("R_C", f.rc)) + dot(200, 108) + line([200, 108], [200, 136]) + npn(176, 160) + line([200, 184], [200, 200]) + gnd(200, 200) +
      hres(108, 90, 200, label("R_B", f.rb)) + line([90, 108], [90, 160], [176, 160])),
    divider: f => wrap(340, 300, `Voltage-divider bias NPN circuit. VCC ${f.v}, R1 ${f.r1}, R2 ${f.r2}, RC ${f.rc}, RE ${f.re}.`,
      supply(200, 26, `V_{CC} = ${f.v}`) + line([200, 26], [200, 44]) + dot(200, 44) + vres(200, 44, 126, label("R_C", f.rc)) + npn(176, 150) + vres(200, 174, 256, label("R_E", f.re)) + gnd(200, 256) +
      line([200, 44], [120, 44]) + vres(120, 44, 150, label("R_1", f.r1), -1) + dot(120, 150) + line([120, 150], [176, 150]) + vres(120, 150, 256, label("R_2", f.r2), -1) + gnd(120, 256)),
    emitter: f => wrap(340, 300, `Emitter-bias NPN circuit with supplies of plus and minus ${f.v}. RB ${f.rb}, RC ${f.rc}, RE ${f.re}.`,
      supply(200, 28, `+V_{CC} = ${f.v}`) + vres(200, 28, 120, label("R_C", f.rc)) + npn(176, 144) + vres(200, 168, 260, label("R_E", f.re)) + line([195, 254], [200, 260], [205, 254]) + text(200, 280, `−V_{EE} = −${f.v}`, "middle") +
      hres(144, 80, 176, label("R_B", f.rb)) + gnd(80, 144)),
    jfet: f => wrap(340, 300, `Self-biased n-channel JFET circuit. VDD ${f.v}, RD ${f.rd}, RS ${f.rs}, RG ${f.rg}.`,
      supply(200, 28, `V_{DD} = ${f.v}`) + vres(200, 28, 120, label("R_D", f.rd)) + jfet(176, 144) + vres(200, 168, 256, label("R_S", f.rs)) + gnd(200, 256) + hres(144, 80, 176, label("R_G", f.rg)) + gnd(80, 144)),
    nmos: f => wrap(340, 300, `Voltage-divider biased n-channel MOSFET circuit. VDD ${f.v}, R1 ${f.r1}, R2 ${f.r2}, RD ${f.rd}, RS ${f.rs}.`,
      supply(200, 26, `V_{DD} = ${f.v}`) + line([200, 26], [200, 44]) + dot(200, 44) + vres(200, 44, 126, label("R_D", f.rd)) + mos(176, 150) + vres(200, 174, 256, label("R_S", f.rs)) + gnd(200, 256) +
      line([200, 44], [120, 44]) + vres(120, 44, 150, label("R_1", f.r1), -1) + dot(120, 150) + line([120, 150], [176, 150]) + vres(120, 150, 256, label("R_2", f.r2), -1) + gnd(120, 256)),
    pmos: f => wrap(320, 232, `P-channel MOSFET with source at VDD ${f.v}, gate at ${f.vg}, and RD ${f.rd} from drain to ground.`,
      supply(200, 28, `V_{DD} = ${f.v}`) + line([200, 28], [200, 64]) + mos(176, 88, true) + line([112, 88], [168, 88]) + `<circle cx="109" cy="88" r="3"/>` + text(100, 92, `V_G = ${f.vg}`, "end") + vres(200, 112, 196, label("R_D", f.rd)) + gnd(200, 196)),
    diodemos: f => wrap(320, 232, `N-channel MOSFET with gate tied to drain. VDD ${f.v}, RD ${f.rd}.`,
      supply(200, 28, `V_{DD} = ${f.v}`) + vres(200, 28, 108, label("R_D", f.rd)) + dot(200, 108) + line([200, 108], [200, 132]) + mos(176, 156) + line([200, 180], [200, 200]) + gnd(200, 200) + line([200, 108], [130, 108], [130, 156], [176, 156])),
    loadline: () => {
      const x = v => 50 + v * 18, y = i => 190 - i * 25;
      return wrap(320, 232, "DC load line from 6 mA on the current axis to 12 V on the voltage axis, with the Q-point at 4 V, 4 mA.",
        line([50, 190], [290, 190]) + line([284, 186], [290, 190], [284, 194]) + line([50, 190], [50, 22]) + line([46, 28], [50, 22], [54, 28]) +
        `<g stroke-dasharray="4 4" opacity=".6">${line([50, y(4)], [x(4), y(4)], [x(4), 190])}</g>` +
        `<path d="M50 ${y(6)}L${x(12)} 190" stroke="var(--accent)" stroke-width="2.4"/><circle cx="${x(4)}" cy="${y(4)}" r="4.5" fill="var(--accent)" stroke="none"/>` +
        text(x(4) + 8, y(4) - 6, "Q") + text(42, y(6) + 4, "6", "end") + text(42, y(4) + 4, "4", "end") + text(42, 206, "0", "end") + text(x(4), 208, "4", "middle") + text(x(12), 208, "12", "middle") + text(60, 24, "I_C (mA)") + text(288, 226, "V_{CE} (V)", "end"));
    }
  };
  window.drawCircuit = f => f && draw[f.t] ? draw[f.t](f) : "";
})();
