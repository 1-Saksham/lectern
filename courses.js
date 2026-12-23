// Course content. Each topic is [start time in seconds, name].
// Start times are approximate (within about a minute), taken from the video captions.
window.COURSES = [
  {
    code: "EC101",
    slug: "ec101",
    title: "Basic Electronics",
    level: "BE / BTech first year",
    language: "Hindi",
    teacher: "Gautam Varde",
    playlist: "PL3qvHcrYGy1uF5KAGntUITTJ85Dm3Dtdy",
    chapters: [
      {
        title: "Diode Theory and Applications",
        summary: "PN junction behaviour, rectifiers, filters, and wave-shaping circuits",
        lectures: [
          {
            id: "icrAf1us2IQ", title: "Forward Bias of a PN Junction Diode", length: 1041,
            topics: [
              [75,"What biasing means"],
              [150,"Diffusion of electrons and holes"],
              [225,"Formation of the depletion layer"],
              [300,"Electric field and barrier potential"],
              [450,"Connecting the battery in forward bias"],
              [600,"Depletion layer narrows, barrier falls"],
              [900,"Forward current and barrier voltage"]
            ]
          },
          {
            id: "u_8b4GAUWCg", title: "Reverse Bias of a PN Junction Diode", length: 883,
            topics: [
              [75,"PN junction recap"],
              [150,"Diffusion and depletion layer"],
              [225,"Electric field and barrier potential"],
              [300,"Connecting the battery in reverse bias"],
              [450,"Depletion layer widens"],
              [600,"Barrier potential rises"],
              [750,"Small reverse current"]
            ]
          },
          {
            id: "7ITiehTTh-o", title: "V-I Characteristics of a PN Junction Diode", length: 817,
            topics: [
              [0,"Diode symbol and circuit diagram"],
              [75,"Test circuit with rheostat and meters"],
              [225,"Forward bias observations"],
              [300,"Barrier voltage and the forward curve"],
              [450,"Reverse bias connection"],
              [600,"Reverse characteristics"],
              [675,"Breakdown voltage"],
              [750,"Complete V-I curve"]
            ]
          },
          {
            id: "W_4rBZdd41Q", title: "Ideal Diode: First Approximation", length: 455,
            topics: [
              [0,"What an ideal diode is"],
              [75,"Forward bias as a short circuit"],
              [150,"Ignoring the barrier potential"],
              [300,"Zero forward resistance"],
              [375,"Reverse bias as an open circuit"]
            ]
          },
          {
            id: "b4PBAKXHzM0", title: "Diode Approximations", length: 585,
            topics: [
              [0,"Why diodes are approximated"],
              [75,"First approximation: ideal diode"],
              [150,"Second approximation: barrier potential"],
              [300,"Third approximation: adding resistance"],
              [450,"Comparing the three models"]
            ]
          },
          {
            id: "qVwEVXf3CBQ", title: "Zener Diode as a Voltage Regulator", length: 1137,
            topics: [
              [0,"Zener diode symbol and terminals"],
              [75,"Reverse-biased operation"],
              [225,"Heavy doping and the depletion layer"],
              [375,"Zener effect"],
              [600,"Avalanche effect"],
              [675,"Why voltage regulation is needed"],
              [825,"Zener regulator circuit"],
              [975,"Voltage drop and constant output"]
            ]
          },
          {
            id: "4T8FR4uYbqs", title: "Testing a Diode with a Multimeter", length: 541,
            topics: [
              [0,"Identifying the diode terminals"],
              [75,"Setting the multimeter to ohms"],
              [150,"Forward test: low resistance"],
              [300,"Reverse test: high resistance"],
              [375,"Spotting an open diode"],
              [450,"Spotting a shorted diode"]
            ]
          },
          {
            id: "gYxH-D9Det8", title: "Half Wave Rectifier", length: 693,
            topics: [
              [0,"What a rectifier is"],
              [75,"Rectification: AC to DC"],
              [150,"Transformer: primary and secondary"],
              [225,"Why devices need DC"],
              [375,"Circuit operation in the positive half cycle"],
              [525,"Negative half cycle: diode blocks"],
              [600,"Output waveform"]
            ]
          },
          {
            id: "8FAaLGxM98U", title: "Full Wave Rectifier", length: 808,
            topics: [
              [0,"Rectification recap"],
              [75,"Centre-tapped transformer"],
              [150,"Limits of the half wave rectifier"],
              [300,"Full wave circuit with two diodes"],
              [450,"Positive half cycle"],
              [600,"Negative half cycle"],
              [750,"Full wave output"]
            ]
          },
          {
            id: "OyENxMAVL_k", title: "Full Wave Bridge Rectifier", length: 696,
            topics: [
              [0,"Rectification recap"],
              [75,"Difference from the centre-tapped rectifier"],
              [150,"Bridge arrangement of four diodes"],
              [300,"Current path in the positive half cycle"],
              [525,"Current path in the negative half cycle"],
              [675,"Output direction and diode drops"]
            ]
          },
          {
            id: "DBw2sNphRME", title: "Choke Input LC Filter", length: 541,
            topics: [
              [0,"Why rectifier output needs a filter"],
              [75,"Ripple and frequency"],
              [225,"Placing the inductor and capacitor"],
              [375,"How the inductor treats AC and DC"],
              [450,"Capacitor reactance at DC"]
            ]
          },
          {
            id: "97u-Jrab9Ck", title: "Capacitor RC Filter", length: 436,
            topics: [
              [0,"Ripple in rectifier output"],
              [75,"Removing ripple for steady DC"],
              [225,"Capacitor charging to the peak"],
              [300,"Capacitor discharging"],
              [375,"Smoothed output"]
            ]
          },
          {
            id: "dc2U_gjV81A", title: "Unregulated DC Power Supply Design", length: 376,
            topics: [
              [0,"Regulated and unregulated supplies"],
              [75,"Step-down transformer and rectifier"],
              [150,"Filtering the ripple"],
              [225,"Bleeder resistor"],
              [300,"Complete block arrangement"]
            ]
          },
          {
            id: "ZpTQAZbu-44", title: "Clipper Circuits", length: 1011,
            topics: [
              [0,"What a clipper does"],
              [75,"Series clipper: input and output"],
              [225,"Positive and negative half cycles"],
              [375,"Shunt clipper circuit"],
              [525,"Clippers with a battery bias"],
              [675,"Biased clipper waveforms"],
              [900,"Diode states through each half cycle"]
            ]
          },
          {
            id: "wfc5PYw-IbM", title: "Clamper Circuits", length: 507,
            topics: [
              [0,"What a clamper does"],
              [75,"Shifting the DC level"],
              [150,"Capacitor charging to the peak"],
              [300,"Shifted output waveform"],
              [375,"Reversed diode: opposite shift"]
            ]
          },
          {
            id: "w-fHJou73-Y", title: "Clipper vs Clamper", length: 241,
            topics: [
              [0,"Difference in definition"],
              [75,"Effect on output voltage"],
              [150,"Applications: voltage multiplication"],
              [225,"Use in sonar and radar systems"]
            ]
          },
          {
            id: "J2RpY4TFPR8", title: "Voltage Multipliers", length: 628,
            topics: [
              [0,"What a voltage multiplier does"],
              [75,"Voltage doubler"],
              [150,"Half wave voltage doubler"],
              [300,"Capacitor charge in each half cycle"],
              [375,"Full wave voltage doubler"],
              [525,"Doubled output voltage"]
            ]
          },
          {
            id: "uN5_SfBJYqs", title: "Reading a Semiconductor Diode Datasheet", length: 229,
            topics: [
              [0,"What a datasheet specifies"],
              [75,"Maximum reverse voltage and notation"],
              [150,"Reverse recovery time and leakage current"]
            ]
          },
        ]
      },
      {
        title: "Bipolar Junction Transistor and Biasing",
        summary: "How a BJT works, its three configurations, and how to keep its Q point stable",
        lectures: [
          {
            id: "08jcU8rb9SU", title: "Introduction to Transistors", length: 821,
            topics: [
              [0,"Bipolar junction transistor overview"],
              [75,"From two junctions to a transistor"],
              [150,"NPN and PNP: electron mobility"],
              [300,"Emitter, base and collector"],
              [375,"Doping levels and region sizes"],
              [525,"Emitter and collector junctions"],
              [600,"Biasing for the active region"],
              [750,"PNP transistor"]
            ]
          },
          {
            id: "tPE26DO3cDw", title: "NPN Transistor: Construction and Working", length: 721,
            topics: [
              [0,"Construction and doping"],
              [75,"Unbiased transistor"],
              [150,"Forward biasing the emitter junction"],
              [225,"Reverse biasing the collector junction"],
              [375,"Electron flow from emitter to base"],
              [450,"Collection of electrons"],
              [525,"Current directions"],
              [600,"Emitter, base and collector currents"]
            ]
          },
          {
            id: "RoN-sXrFXZI", title: "Common Base (CB) Configuration", length: 480,
            topics: [
              [0,"Common base connection"],
              [75,"Input and output connections"],
              [150,"Current directions"],
              [225,"DC current gain, alpha"],
              [375,"AC current gain"],
              [450,"Alpha stays below unity"]
            ]
          },
          {
            id: "bUx-9zu4syM", title: "Common Emitter (CE) Configuration", length: 425,
            topics: [
              [0,"Common emitter connection"],
              [75,"Biasing the circuit"],
              [150,"Input and output currents"],
              [225,"Current gain, beta"],
              [300,"Relation between alpha and beta"]
            ]
          },
          {
            id: "_ayby0owDWg", title: "Common Collector (CC) Configuration", length: 446,
            topics: [
              [0,"Common collector connection"],
              [75,"Biasing the circuit"],
              [225,"Current gain, gamma"],
              [300,"Relation between gamma and alpha"],
              [375,"Relation between gamma and beta"]
            ]
          },
          {
            id: "ouVd3urrQxs", title: "CE Transistor Characteristics", length: 1176,
            topics: [
              [0,"Common emitter test circuit"],
              [150,"Input and output quantities"],
              [225,"What input and output characteristics are"],
              [375,"Rheostats and meters in the circuit"],
              [525,"Taking input readings"],
              [750,"Input curve and barrier voltage"],
              [900,"Output curve at fixed base current"],
              [1050,"Active and saturation regions"]
            ]
          },
          {
            id: "QBbvca5Az_s", title: "Load Lines and the Q Point", length: 969,
            topics: [
              [0,"Output characteristics recap"],
              [225,"Collector circuit equation"],
              [375,"DC load line: slope and end points"],
              [525,"Q point at the centre of the line"],
              [675,"Cut-off and saturation points"],
              [750,"AC load resistance"],
              [825,"AC load line"]
            ]
          },
          {
            id: "4RA7oOtNipw", title: "Stability Factor", length: 583,
            topics: [
              [0,"Q point and output swing"],
              [150,"How temperature shifts the Q point"],
              [225,"Ideal and practical stability"],
              [375,"Defining the stability factor"],
              [525,"What a good value looks like"]
            ]
          },
          {
            id: "E-CmyN8nD1Y", title: "Fixed Bias (Base Bias)", length: 618,
            topics: [
              [0,"Why biasing needs a single supply"],
              [150,"Choosing the base resistor"],
              [225,"Fixed bias circuit"],
              [300,"Finding base current"],
              [375,"Finding collector voltage"],
              [450,"Poor Q point stability"]
            ]
          },
          {
            id: "1YalqxRJUAI", title: "Collector to Base Bias", length: 602,
            topics: [
              [0,"Circuit: base resistor from the collector"],
              [150,"What happens when collector current rises"],
              [225,"Drop across the collector resistor"],
              [375,"Circuit equations"],
              [525,"Negative feedback and stability"]
            ]
          },
          {
            id: "fAn6hOKrjeA", title: "Emitter Bias", length: 938,
            topics: [
              [0,"Adding an emitter resistor"],
              [150,"Effect of rising temperature"],
              [225,"Leakage current and collector current"],
              [375,"Emitter voltage feedback"],
              [525,"How the circuit corrects itself"],
              [675,"Deriving the base current"],
              [825,"Reducing dependence on beta"]
            ]
          },
          {
            id: "TysNq8Gww5s", title: "Voltage Divider Bias", length: 677,
            topics: [
              [0,"The voltage divider idea"],
              [75,"Circuit with R1 and R2"],
              [150,"Holding the base voltage constant"],
              [225,"Finding base voltage"],
              [375,"Finding emitter current"],
              [450,"Finding collector-emitter voltage"],
              [600,"Independence from beta"]
            ]
          },
          {
            id: "VjVbWg9IdkI", title: "Comparing Transistor Biasing Methods", length: 254,
            topics: [
              [0,"Four biasing circuits side by side"],
              [75,"Resistor placement in each"],
              [150,"Simplicity and construction"],
              [225,"Choosing a method"]
            ]
          },
          {
            id: "Aja8_2rlDt8", title: "Thermal Stability and Thermal Runaway", length: 602,
            topics: [
              [0,"What thermal runaway is"],
              [75,"Collector junction size"],
              [225,"Heat at the collector junction"],
              [375,"Broken bonds and free electrons"],
              [450,"Leakage current builds on itself"],
              [525,"Damage to the transistor"]
            ]
          },
          {
            id: "SFhexy3emhE", title: "Transistor as a Switch", length: 954,
            topics: [
              [0,"Water tap analogy"],
              [75,"On and off states"],
              [225,"Base-emitter barrier"],
              [300,"Building the switching circuit"],
              [450,"Off state: cut-off"],
              [600,"Output voltage equation"],
              [675,"On state: saturation"],
              [825,"Input and output relation"]
            ]
          },
          {
            id: "PB4Jdz17oXM", title: "Testing a BJT with a Multimeter", length: 650,
            topics: [
              [0,"Transistor as two diodes"],
              [150,"Multimeter leads and ohm setting"],
              [225,"Finding the base terminal"],
              [375,"Checking forward and reverse readings"],
              [525,"Identifying collector and emitter"],
              [600,"Deciding if the transistor works"]
            ]
          },
        ]
      },
      {
        title: "Special Purpose Diodes and Transistors",
        summary: "Light, power, and high-speed devices, plus LED displays",
        lectures: [
          {
            id: "DYLuJ9n_8Vs", title: "Light Emitting Diode (LED)", length: 748,
            topics: [
              [0,"Electrical energy to light"],
              [75,"What an LED is"],
              [150,"Construction and forward bias"],
              [225,"Crystal structure and impurities"],
              [300,"Energy levels of electrons"],
              [450,"Valence and conduction bands"],
              [600,"Recombination and light emission"],
              [675,"Reverse voltage limits"]
            ]
          },
          {
            id: "BZLOGi3t740", title: "Photodiode", length: 922,
            topics: [
              [75,"Light as photons"],
              [150,"Light to electrical energy"],
              [225,"Junction and depletion layer"],
              [300,"Reverse-biased construction"],
              [375,"Dark current"],
              [450,"Light generates carriers"],
              [600,"Photocurrent"],
              [675,"Application: object and note counting"]
            ]
          },
          {
            id: "fEqKZKo-Jz0", title: "Zener Diode Voltage Regulation Circuit", length: 1143,
            topics: [
              [0,"Zener as a special purpose diode"],
              [75,"Connection and characteristics"],
              [225,"Heavy doping and thin depletion layer"],
              [375,"Zener effect"],
              [600,"Avalanche effect"],
              [750,"Why supply voltage varies"],
              [825,"Regulator circuit"],
              [975,"Constant output voltage"]
            ]
          },
          {
            id: "AaOUzCcgTKs", title: "Solar Cell", length: 632,
            topics: [
              [0,"Solar cells and panels"],
              [75,"PN junction and depletion layer"],
              [150,"Radiation creates electron-hole pairs"],
              [300,"Photovoltaic effect"],
              [375,"Construction"],
              [450,"Advantages"],
              [525,"Applications"],
              [600,"Efficiency and limits"]
            ]
          },
          {
            id: "34E5KFvE_bk", title: "Schottky Diode", length: 676,
            topics: [
              [0,"PN junction recap"],
              [75,"The barrier voltage problem"],
              [150,"Drop in a normal diode"],
              [300,"Metal-semiconductor junction"],
              [450,"Low forward drop, fast switching, symbol"],
              [525,"Forward bias operation"]
            ]
          },
          {
            id: "HBzr-KknEKM", title: "PIN Diode", length: 537,
            topics: [
              [0,"P, intrinsic and N layers"],
              [75,"Construction and doping"],
              [150,"Symbol"],
              [225,"Forward bias: behaves as a resistor"],
              [375,"Reverse bias: depletion layer"],
              [450,"Behaves as a capacitor"],
              [525,"Range and disadvantages"]
            ]
          },
          {
            id: "0cWNum1xLSE", title: "Varistor (VDR)", length: 570,
            topics: [
              [0,"Voltage dependent resistor"],
              [75,"Resistance against voltage"],
              [150,"Protection from voltage spikes"],
              [225,"Characteristic graph"],
              [300,"Construction with metal plates"],
              [375,"Ceramic grains and junctions"],
              [450,"Clamping voltage"],
              [525,"Applications in power and communication lines"]
            ]
          },
          {
            id: "7axAQhVdGdI", title: "Varactor Diode", length: 559,
            topics: [
              [0,"Variable capacitance diode"],
              [75,"Capacitance changes with voltage"],
              [150,"Depletion layer as a capacitor"],
              [225,"Reverse-biased operation"],
              [300,"Depletion width and reverse voltage"],
              [375,"Capacitance falls as width grows"]
            ]
          },
          {
            id: "Fn-BY14YbwU", title: "Tunnel Diode", length: 598,
            topics: [
              [0,"Where the name comes from"],
              [75,"Heavy doping and construction"],
              [150,"Narrow depletion layer"],
              [225,"Tunnelling of electrons"],
              [375,"Difference from an ordinary diode"],
              [450,"Peak and valley points"],
              [525,"Negative resistance"]
            ]
          },
          {
            id: "rca7etnQrvo", title: "Seven Segment LED Display", length: 713,
            topics: [
              [0,"Seven segments and the decoder"],
              [75,"Common anode and common cathode"],
              [225,"Binary input to the decoder"],
              [300,"Driving a common cathode display"],
              [375,"Lighting segments for a digit"],
              [525,"Displaying 1, 2, 3 and 4"],
              [600,"Sixteen segment alphanumeric display"]
            ]
          },
          {
            id: "dpmYQkaSuvQ", title: "Identifying Display Segments with a Multimeter", length: 642,
            topics: [
              [0,"Display types recap"],
              [75,"Common cathode wiring"],
              [150,"Ten pins and their numbering"],
              [225,"Internally connected common pins"],
              [300,"Placing the multimeter leads"],
              [450,"Checking each segment"],
              [525,"Mapping pins to segments"]
            ]
          },
          {
            id: "w4uWTfnxzOA", title: "Dot Matrix LED Display", length: 501,
            topics: [
              [0,"What a dot matrix is"],
              [75,"Two-dimensional LED pattern"],
              [150,"Forming characters"],
              [225,"Rows and columns"],
              [300,"Difference from seven segment"],
              [375,"5 x 7 matrix wiring"],
              [450,"Row and column scanning"]
            ]
          },
          {
            id: "8ni1HZgJmD0", title: "Reading an Electronic Device Datasheet", length: 268,
            topics: [
              [0,"Device numbers used worldwide"],
              [75,"Finding a device for an application"],
              [150,"Tunnel and fast recovery diodes"],
              [225,"Light emitting diodes"]
            ]
          },
          {
            id: "Od8FcNLn5y4", title: "Phototransistor", length: 705,
            topics: [
              [0,"Phototransistor overview"],
              [75,"Light to electrical energy"],
              [150,"Construction and symbol"],
              [300,"Dark condition and leakage current"],
              [375,"Operation with light"],
              [525,"Light intensity and collector current"],
              [600,"Advantages"],
              [675,"Applications: counting systems"]
            ]
          },
          {
            id: "3525zSi36Ls", title: "Optocoupler (Opto-isolator)", length: 592,
            topics: [
              [0,"What an optocoupler is"],
              [75,"LED and photo device in one package"],
              [150,"Infrared LED to electrical signal"],
              [300,"Isolation from high power circuits"],
              [375,"TV remote example"],
              [450,"Comparison with a transformer"],
              [525,"Applications"]
            ]
          },
        ]
      },
      {
        title: "AC Analysis of BJT Circuits",
        summary: "Coupling and bypass capacitors, transistor models, and small-signal amplifiers",
        lectures: [
          {
            id: "MAXEBfqZeVM", title: "Coupling Capacitor", length: 481,
            topics: [
              [0,"Purpose in an amplifier"],
              [75,"Signals and frequency"],
              [150,"Blocking DC, passing AC"],
              [225,"Capacitive reactance at zero frequency"],
              [300,"Microphone circuit example"]
            ]
          },
          {
            id: "CX_8GGWf_1I", title: "Bypass Capacitor", length: 510,
            topics: [
              [0,"What bypassing means"],
              [75,"Reactance and angular frequency"],
              [150,"Behaviour with DC and AC"],
              [225,"Capacitor across the emitter resistor"],
              [375,"Bypassing AC to ground"]
            ]
          },
          {
            id: "Vo-EK4JKRnk", title: "Transistor Models", length: 875,
            topics: [
              [0,"Why models are used"],
              [75,"AC equivalent circuit"],
              [150,"Hybrid pi model"],
              [225,"Junctions as resistances"],
              [375,"Small-signal input resistance"],
              [600,"Transconductance"],
              [675,"T model (re model)"],
              [750,"Gain in terms of the model"]
            ]
          },
          {
            id: "UqxFSYTQC5o", title: "Common Emitter Amplifier Analysis", length: 719,
            topics: [
              [0,"Common emitter amplifier circuit"],
              [75,"Biasing and supply"],
              [150,"Input signal and load resistance"],
              [225,"Change in base current"],
              [300,"Current gain"],
              [450,"Voltage gain"],
              [525,"Transconductance"],
              [600,"Power gain"]
            ]
          },
          {
            id: "RAYUdQ2NAiw", title: "Common Base Amplifier Analysis", length: 693,
            topics: [
              [0,"Common base amplifier circuit"],
              [75,"Biasing and connections"],
              [150,"Applying the input signal"],
              [300,"Current gain"],
              [375,"Voltage gain"],
              [525,"Transconductance"],
              [600,"Power gain"]
            ]
          },
          {
            id: "dRBsqZ2QYxY", title: "Common Collector Amplifier Analysis", length: 646,
            topics: [
              [0,"Common collector amplifier circuit"],
              [75,"Biasing and connections"],
              [225,"Applying the input signal"],
              [300,"Current gain"],
              [450,"Voltage gain"],
              [525,"Power gain"]
            ]
          },
          {
            id: "djVlD6DNTcA", title: "Comparing CE, CB and CC Amplifiers", length: 186,
            topics: [
              [0,"Three amplifiers side by side"],
              [75,"Salient features and phase"],
              [150,"Applications"]
            ]
          },
        ]
      },
      {
        title: "Field Effect Transistors",
        summary: "Voltage-controlled devices: JFET and MOSFET",
        lectures: [
          {
            id: "pd79hGW5ixI", title: "What Is an FET?", length: 428,
            topics: [
              [0,"Field effect transistor basics"],
              [75,"Terminals compared with a BJT"],
              [150,"Current control and voltage control"],
              [225,"Bipolar conduction in a BJT"],
              [300,"Unipolar conduction in an FET"],
              [375,"N channel and P channel types"]
            ]
          },
          {
            id: "5mimDymf0g0", title: "JFET: Working and Characteristics", length: 1100,
            topics: [
              [0,"Channel and types"],
              [150,"Construction of an N channel JFET"],
              [225,"Depletion layers around the channel"],
              [375,"Zero gate voltage"],
              [450,"Raising the drain-source voltage"],
              [600,"Uneven depletion layer"],
              [825,"Pinch-off and constant drain current"],
              [900,"Effect of reverse gate voltage"],
              [975,"Drain characteristics"]
            ]
          },
          {
            id: "YR6wMQquFR4", title: "FET vs BJT", length: 288,
            topics: [
              [0,"Voltage and current control"],
              [75,"Operation and fabrication"],
              [150,"Thermal stability"],
              [225,"Gain-bandwidth product"]
            ]
          },
          {
            id: "I3ydCEftQb4", title: "Transconductance of an FET", length: 454,
            topics: [
              [0,"Transfer characteristics"],
              [75,"Drain, gate and source voltages"],
              [150,"Plotting the transfer curve"],
              [225,"Non-linear curve"],
              [300,"Maximum drain current and equation"]
            ]
          },
          {
            id: "X4_8dh-J4ik", title: "MOSFET: Enhancement and Depletion Types", length: 1000,
            topics: [
              [0,"Channel and MOSFET types"],
              [75,"Construction with silicon dioxide insulation"],
              [150,"Source, drain and gate terminals"],
              [300,"Positive gate voltage"],
              [375,"Electric field and minority carriers"],
              [600,"Creating the channel in an EMOSFET"],
              [675,"Threshold voltage"],
              [825,"Pinch-off and characteristics"],
              [900,"Depletion MOSFET (DMOSFET)"]
            ]
          },
        ]
      },
      {
        title: "Digital Circuits",
        summary: "Logic gates and the families of ICs that implement them",
        lectures: [
          {
            id: "IzVvMyVBxgo", title: "Basic Logic Gates", length: 1010,
            topics: [
              [0,"Logic explained with switches and bulbs"],
              [75,"Analog and digital signals"],
              [150,"OR gate: symbol and equation"],
              [300,"OR gate truth table"],
              [375,"AND gate"],
              [600,"NOT gate"],
              [750,"NOR gate"],
              [900,"NAND gate"]
            ]
          },
          {
            id: "eCU_xCmuePA", title: "XOR and XNOR Gates", length: 570,
            topics: [
              [0,"XOR gate symbol"],
              [75,"XOR equation"],
              [225,"XOR truth table"],
              [300,"XNOR gate symbol"],
              [375,"XNOR equation"],
              [450,"XNOR truth table"]
            ]
          },
          {
            id: "ipRXxVy8dKE", title: "Universal Gates", length: 620,
            topics: [
              [0,"Why NAND and NOR are universal"],
              [75,"NOT gate from NAND"],
              [150,"AND gate from NAND"],
              [225,"OR gate from NAND"],
              [375,"NOT gate from NOR"],
              [450,"OR gate from NOR"],
              [525,"AND gate from NOR"]
            ]
          },
          {
            id: "FsRvxa1JpAA", title: "Classification of Logic Families", length: 157,
            topics: [
              [0,"Logic family categories"],
              [75,"Metal oxide semiconductor families"]
            ]
          },
          {
            id: "_0j0gNyUBmc", title: "Characteristics of Logic Families", length: 439,
            topics: [
              [0,"Parameters of a digital IC"],
              [75,"Fan-in, fan-out and power"],
              [225,"Figure of merit"],
              [300,"Noise margin and noise immunity"],
              [375,"Choosing a family"]
            ]
          },
          {
            id: "RyRJy7v7MmE", title: "Resistor Transistor Logic (RTL)", length: 401,
            topics: [
              [0,"RTL as a NOR gate"],
              [75,"Circuit with two transistors"],
              [150,"Both inputs low"],
              [225,"One input high"],
              [300,"Both inputs high"],
              [375,"Noise immunity and temperature sensitivity"]
            ]
          },
          {
            id: "noh6TrLtNHA", title: "Diode Transistor Logic (DTL)", length: 702,
            topics: [
              [0,"DTL as a NAND gate"],
              [75,"Truth table to achieve"],
              [150,"Circuit construction"],
              [225,"Low input: diode conducts"],
              [375,"Barrier voltage and the series diodes"],
              [525,"High inputs"],
              [600,"Verifying NAND behaviour"],
              [675,"Propagation delay"]
            ]
          },
          {
            id: "InfQHRSFJEg", title: "Transistor Transistor Logic (TTL)", length: 673,
            topics: [
              [0,"TTL as a NAND gate"],
              [150,"Modified multi-emitter input"],
              [225,"Low input condition"],
              [375,"High input condition"],
              [525,"Output transistor action"],
              [600,"Speed and power dissipation"]
            ]
          },
          {
            id: "XrzvIUR0fxg", title: "CMOS Logic", length: 425,
            topics: [
              [0,"Complementary MOS transistors"],
              [75,"Circuit and input signal"],
              [150,"High input: low output"],
              [225,"Low input: high output"],
              [375,"Power advantage"]
            ]
          },
          {
            id: "i_hyyxM9ad4", title: "Comparing Logic Families", length: 190,
            topics: [
              [0,"RTL, IIL, DTL, TTL, ECL, MOS and CMOS"],
              [75,"Basic gate, power and other parameters"],
              [150,"Speed-power product"]
            ]
          },
          {
            id: "3R6S41W47vQ", title: "AND Gate with Diodes", length: 412,
            topics: [
              [0,"AND gate recap"],
              [75,"Circuit with two diodes"],
              [150,"Low inputs: diodes conduct"],
              [225,"One input high"],
              [300,"Both inputs high"]
            ]
          },
          {
            id: "rxMZPTF4LLI", title: "OR Gate with Diodes", length: 411,
            topics: [
              [0,"OR gate recap"],
              [75,"Circuit with two diodes"],
              [150,"Both inputs low: diodes open"],
              [225,"One input high"],
              [300,"Both inputs high"]
            ]
          },
        ]
      },
    ]
  }
];
