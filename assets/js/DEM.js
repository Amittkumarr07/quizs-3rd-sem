/* Digital Electronics & Microprocessor (T2418304) quiz logic and question data */
// =========================================================================
// COMPLETE 80-QUESTION BANK (ALL 60 PAST PAPER Qs + 20 PREDICTED Qs)
// =========================================================================
const QUESTIONS_DB = [
  // -----------------------------------------------------------------------
  // 1. 2024 Odd T2418304 (10 Questions)
  // -----------------------------------------------------------------------
  {
    id: "2024-01",
    source: "2024 Odd T2418304",
    unit: "Unit 1",
    unitName: "Unit 1 • Number Systems, Boolean & Gates",
    isOldSyllabus: false,
    stem: "The binary equivalent of the octal number 452 is:",
    options: ["100101010", "110101010", "011110010", "100110010"],
    correctIndex: 0,
    explanation: "Each octal digit maps to a 3-bit binary group: 4 = 100, 5 = 101, 2 = 010. Combining them gives (100101010)₂."
  },
  {
    id: "2024-02",
    source: "2024 Odd T2418304",
    unit: "Unit 2",
    unitName: "Unit 2 • Combinational & Sequential Circuits",
    isOldSyllabus: false,
    stem: "A half subtractor circuit has _____ inputs and it provides _____ outputs.",
    options: ["2 inputs and 2 outputs", "2 inputs and 1 output", "3 inputs and 2 outputs", "1 input and 2 outputs"],
    correctIndex: 0,
    explanation: "A half subtractor takes 2 single-bit inputs (Minuend A and Subtrahend B) and produces 2 outputs: Difference (A ⊕ B) and Borrow (A'·B)."
  },
  {
    id: "2024-03",
    source: "2024 Odd T2418304",
    unit: "Unit 2",
    unitName: "Unit 2 • Combinational & Sequential Circuits",
    isOldSyllabus: false,
    stem: "D flip-flop has a single input that determines its state. (True / False)",
    options: ["True", "False"],
    correctIndex: 0,
    explanation: "True. A D (Data/Delay) flip-flop has a single data input D; upon an active clock edge, next state Q(n+1) = D."
  },
  {
    id: "2024-04",
    source: "2024 Odd T2418304",
    unit: "Unit 3",
    unitName: "Unit 3 • Data Converters & Memory",
    isOldSyllabus: false,
    stem: "An Op-Amp can be configured in _____ and _____ modes.",
    options: ["Inverting and non-inverting", "Open and closed", "Synchronous and asynchronous", "Serial and parallel"],
    correctIndex: 0,
    explanation: "Per Unit 3.1 of T2418304, an Operational Amplifier (Op-Amp) is configured in Inverting and Non-inverting closed-loop amplifier modes."
  },
  {
    id: "2024-05",
    source: "2024 Odd T2418304",
    unit: "Unit 4",
    unitName: "Unit 4 • 8085 Microprocessor & ALP",
    isOldSyllabus: false,
    stem: "The 8085 microprocessor has a 16-bit data bus. (True / False)",
    options: ["False (It has an 8-bit data bus)", "True (It has a 16-bit data bus)"],
    correctIndex: 0,
    explanation: "False. The Intel 8085 is an 8-bit microprocessor featuring an 8-bit data bus (AD0–AD7) and a 16-bit address bus (A0–A15)."
  },
  {
    id: "2024-06",
    source: "2024 Odd T2418304",
    unit: "Unit 4",
    unitName: "Unit 4 • 8085 Microprocessor & ALP",
    isOldSyllabus: false,
    stem: "In the 8085, the stack pointer (SP) is a _____-bit register.",
    options: ["16", "8", "32", "4"],
    correctIndex: 0,
    explanation: "The Stack Pointer (SP) is a 16-bit register that holds the 16-bit memory address of the top element of the stack in RAM."
  },
  {
    id: "2024-07",
    source: "2024 Odd T2418304",
    unit: "Unit 4",
    unitName: "Unit 4 • 8085 Microprocessor & ALP",
    isOldSyllabus: false,
    stem: "The instruction MVI A, 05H uses _____ addressing mode.",
    options: ["Immediate", "Direct", "Register", "Indirect"],
    correctIndex: 0,
    explanation: "In MVI A, 05H, the 8-bit data operand (05H) is provided directly inside the instruction itself, which defines Immediate addressing mode."
  },
  {
    id: "2024-08",
    source: "2024 Odd T2418304",
    unit: "Unit 4",
    unitName: "Unit 4 • 8085 Microprocessor & ALP",
    isOldSyllabus: false,
    stem: "Match the following 8085 flags with their set conditions:",
    matchTable: [
      ["A. Set if there is a carry out from the MSB", "1. Zero flag"],
      ["B. Set if the result is zero", "2. Sign flag"],
      ["C. Set if the result is negative", "3. Carry flag"]
    ],
    options: [
      "A → 3 (Carry flag), B → 1 (Zero flag), C → 2 (Sign flag)",
      "A → 1 (Zero flag), B → 2 (Sign flag), C → 3 (Carry flag)",
      "A → 2 (Sign flag), B → 3 (Carry flag), C → 1 (Zero flag)",
      "A → 3 (Carry flag), B → 2 (Sign flag), C → 1 (Zero flag)"
    ],
    correctIndex: 0,
    explanation: "Carry Flag (CY) = 1 on MSB carry-out; Zero Flag (Z) = 1 when result is 00H; Sign Flag (S) = 1 when MSB D7 = 1 (negative)."
  },
  {
    id: "2024-09",
    source: "2024 Odd T2418304",
    unit: "Unit 5",
    unitName: "Unit 5 • Interfacing 8255/8253 & Comm",
    isOldSyllabus: false,
    stem: "The Intel 8255 has three 8-bit ports, labeled Port A, Port B, and Port D. (True / False)",
    options: ["False (They are Port A, Port B, and Port C)", "True (Port A, Port B, and Port D)"],
    correctIndex: 0,
    explanation: "False. The Intel 8255 Programmable Peripheral Interface (PPI) has three 8-bit I/O ports named Port A, Port B, and Port C."
  },
  {
    id: "2024-10",
    source: "2024 Odd T2418304",
    unit: "Unit 5",
    unitName: "Unit 5 • Interfacing 8255/8253 & Comm",
    isOldSyllabus: false,
    stem: "The Intel 8255 PPI has _____ modes of operation, which allow it to be configured as input or output for various I/O tasks.",
    options: ["3 (Mode 0, Mode 1, Mode 2)", "2 (Mode 0, Mode 1)", "4 (Mode 0 to Mode 3)", "1 (Simple I/O only)"],
    correctIndex: 0,
    explanation: "Intel 8255 operates in 3 I/O modes: Mode 0 (Basic I/O), Mode 1 (Strobed I/O), and Mode 2 (Bidirectional Bus on Port A)."
  },

  // -----------------------------------------------------------------------
  // 2. 2025 Odd T2418304 (10 Questions)
  // -----------------------------------------------------------------------
  {
    id: "2025-01",
    source: "2025 Odd T2418304",
    unit: "Unit 1",
    unitName: "Unit 1 • Number Systems, Boolean & Gates",
    isOldSyllabus: false,
    stem: "The decimal equivalent of the octal number 452 is:",
    options: ["298", "289", "268", "302"],
    correctIndex: 0,
    explanation: "(452)₈ = (4 × 8²) + (5 × 8¹) + (2 × 8⁰) = 256 + 40 + 2 = 298."
  },
  {
    id: "2025-02",
    source: "2025 Odd T2418304",
    unit: "Unit 2",
    unitName: "Unit 2 • Combinational & Sequential Circuits",
    isOldSyllabus: false,
    stem: "A half adder circuit has _____ inputs and it provides _____ outputs.",
    options: ["2 inputs and 2 outputs", "2 inputs and 1 output", "3 inputs and 2 outputs", "1 input and 1 output"],
    correctIndex: 0,
    explanation: "A half adder adds 2 binary inputs (A and B) and produces 2 outputs: Sum (A ⊕ B) and Carry (A · B)."
  },
  {
    id: "2025-03",
    source: "2025 Odd T2418304",
    unit: "Unit 2",
    unitName: "Unit 2 • Combinational & Sequential Circuits",
    isOldSyllabus: false,
    stem: "J-K flip-flop has dual input that determines its state. (True / False)",
    options: ["True", "False"],
    correctIndex: 0,
    explanation: "True. A J-K flip-flop uses two synchronous inputs, J and K, to set, reset, hold, or toggle its output state."
  },
  {
    id: "2025-04",
    source: "2025 Odd T2418304",
    unit: "Unit 3",
    unitName: "Unit 3 • Data Converters & Memory",
    isOldSyllabus: false,
    stem: "Dynamic RAM (DRAM) is made of _____ transistor(s) and _____ capacitor(s) per cell.",
    options: ["One transistor and one capacitor", "Two transistors and two capacitors", "Four transistors and one capacitor", "Three transistors and two capacitors"],
    correctIndex: 0,
    explanation: "A standard DRAM memory cell uses 1 MOSFET transistor and 1 storage capacitor (1T-1C architecture)."
  },
  {
    id: "2025-05",
    source: "2025 Odd T2418304",
    unit: "Unit 4",
    unitName: "Unit 4 • 8085 Microprocessor & ALP",
    isOldSyllabus: false,
    stem: "The 8085 microprocessor has an 8-bit data bus. (True / False)",
    options: ["True", "False"],
    correctIndex: 0,
    explanation: "True. The 8085 processes 8 bits of data simultaneously using its 8-bit multiplexed address/data bus (AD0–AD7)."
  },
  {
    id: "2025-06",
    source: "2025 Odd T2418304",
    unit: "Unit 4",
    unitName: "Unit 4 • 8085 Microprocessor & ALP",
    isOldSyllabus: false,
    stem: "In the 8085, the program counter (PC) is a _____-bit register.",
    options: ["16", "8", "32", "12"],
    correctIndex: 0,
    explanation: "The Program Counter (PC) is a 16-bit register that points to the 16-bit memory address of the next instruction to execute."
  },
  {
    id: "2025-07",
    source: "2025 Odd T2418304",
    unit: "Unit 4",
    unitName: "Unit 4 • 8085 Microprocessor & ALP",
    isOldSyllabus: false,
    stem: "The instruction MOV A, B uses _____ addressing mode.",
    options: ["Register", "Immediate", "Direct", "Indexed"],
    correctIndex: 0,
    explanation: "Since both source (B) and destination (A) are internal CPU registers, MOV A, B uses Register addressing mode."
  },
  {
    id: "2025-08",
    source: "2025 Odd T2418304",
    unit: "Unit 4",
    unitName: "Unit 4 • 8085 Microprocessor & ALP",
    isOldSyllabus: false,
    stem: "Match the following 8085 Instructions with their Instruction Types:",
    matchTable: [
      ["1. HLT", "A. Arithmetic"],
      ["2. ADD B", "B. Control"],
      ["3. JMP 2000H", "C. Branching"]
    ],
    options: [
      "1 → B (Control), 2 → A (Arithmetic), 3 → C (Branching)",
      "1 → A (Arithmetic), 2 → B (Control), 3 → C (Branching)",
      "1 → C (Branching), 2 → A (Arithmetic), 3 → B (Control)",
      "1 → B (Control), 2 → C (Branching), 3 → A (Arithmetic)"
    ],
    correctIndex: 0,
    explanation: "HLT is a Machine Control instruction; ADD B is an Arithmetic instruction; JMP 2000H is a Branching instruction."
  },
  {
    id: "2025-09",
    source: "2025 Odd T2418304",
    unit: "Unit 5",
    unitName: "Unit 5 • Interfacing 8255/8253 & Comm",
    isOldSyllabus: false,
    stem: "The ports in Intel 8255 can function as input or output ports simultaneously. (True / False)",
    options: ["True", "False"],
    correctIndex: 0,
    explanation: "True. Different ports (e.g., Port A configured as Input and Port B configured as Output) operate simultaneously in parallel."
  },
  {
    id: "2025-10",
    source: "2025 Odd T2418304",
    unit: "Unit 5",
    unitName: "Unit 5 • Interfacing 8255/8253 & Comm",
    isOldSyllabus: false,
    stem: "The Intel 8255 has _____ I/O ports.",
    options: ["Three (Port A, Port B, Port C)", "Two (Port A, Port B)", "Four (Port A, B, C, D)", "One (8-bit port)"],
    correctIndex: 0,
    explanation: "Intel 8255 features three 8-bit I/O ports: Port A, Port B, and Port C (24 programmable I/O lines total)."
  },

  // -----------------------------------------------------------------------
  // 3. 2025 Supp T2418304 (10 Questions)
  // -----------------------------------------------------------------------
  {
    id: "2025s1-01",
    source: "2025 Supp T2418304",
    unit: "Unit 1",
    unitName: "Unit 1 • Number Systems, Boolean & Gates",
    isOldSyllabus: false,
    stem: "Octal number of binary number (001101)₂ is:",
    options: ["15", "17", "13", "16"],
    correctIndex: 0,
    explanation: "Grouping binary digits in sets of 3 from right to left: 001 = 1 and 101 = 5 → (15)₈."
  },
  {
    id: "2025s1-02",
    source: "2025 Supp T2418304",
    unit: "Unit 1",
    unitName: "Unit 1 • Number Systems, Boolean & Gates",
    isOldSyllabus: false,
    stem: "The output of XOR gate is high only when:",
    options: ["Inputs are different", "Inputs are same", "Both inputs are 1", "Both inputs are 0"],
    correctIndex: 0,
    explanation: "An Exclusive-OR (XOR) gate outputs HIGH (1) only when its two inputs have opposite logic levels (0,1 or 1,0)."
  },
  {
    id: "2025s1-03",
    source: "2025 Supp T2418304",
    unit: "Unit 2",
    unitName: "Unit 2 • Combinational & Sequential Circuits",
    isOldSyllabus: false,
    stem: "3-bit ripple counter has modulus:",
    options: ["8", "4", "6", "10"],
    correctIndex: 0,
    explanation: "A 3-bit ripple counter uses 3 flip-flops, giving 2³ = 8 distinct states (MOD-8 counter)."
  },
  {
    id: "2025s1-04",
    source: "2025 Supp T2418304",
    unit: "Unit 3",
    unitName: "Unit 3 • Data Converters & Memory",
    isOldSyllabus: false,
    stem: "Match the following memory technologies:",
    matchTable: [
      ["(a) Flip-Flops", "i) SRAM"],
      ["(b) Capacitors", "ii) DRAM"],
      ["(c) Non-volatile memory", "iii) ROM"],
      ["(d) High-speed memory", "iv) Cache"]
    ],
    options: [
      "(a) → i) SRAM, (b) → ii) DRAM, (c) → iii) ROM, (d) → iv) Cache",
      "(a) → ii) DRAM, (b) → i) SRAM, (c) → iv) Cache, (d) → iii) ROM",
      "(a) → iii) ROM, (b) → ii) DRAM, (c) → i) SRAM, (d) → iv) Cache",
      "(a) → i) SRAM, (b) → iii) ROM, (c) → ii) DRAM, (d) → iv) Cache"
    ],
    correctIndex: 0,
    explanation: "SRAM stores bits using Flip-Flops; DRAM uses Capacitors; ROM is Non-volatile; Cache is High-speed CPU memory."
  },
  {
    id: "2025s1-05",
    source: "2025 Supp T2418304",
    unit: "Unit 4",
    unitName: "Unit 4 • 8085 Microprocessor & ALP",
    isOldSyllabus: false,
    stem: "The architecture of 8085 has _____ data lines.",
    options: ["8", "4", "16", "32"],
    correctIndex: 0,
    explanation: "The 8085 microprocessor has 8 data lines (D0–D7) multiplexed with lower address lines A0–A7."
  },
  {
    id: "2025s1-06",
    source: "2025 Supp T2418304",
    unit: "Unit 5",
    unitName: "Unit 5 • Interfacing 8255/8253 & Comm",
    isOldSyllabus: false,
    stem: "Intel 8255 is used for:",
    options: ["I/O Ports", "Memory", "Clock", "Interrupts"],
    correctIndex: 0,
    explanation: "Intel 8255 is a Programmable Peripheral Interface (PPI) used to provide programmable parallel I/O ports."
  },
  {
    id: "2025s1-07",
    source: "2025 Supp T2418304",
    unit: "Unit 4",
    unitName: "Unit 4 • 8085 Microprocessor & ALP",
    isOldSyllabus: false,
    stem: "TRAP in 8085 is _____ type of interrupt.",
    options: ["Non-maskable", "Maskable", "Software", "None"],
    correctIndex: 0,
    explanation: "TRAP (RST 4.5, vector address 0024H) is the highest-priority, non-maskable hardware interrupt in the 8085."
  },
  {
    id: "2025s1-08",
    source: "2025 Supp T2418304",
    unit: "Unit 4",
    unitName: "Unit 4 • 8085 Microprocessor & ALP",
    isOldSyllabus: false,
    stem: "The 8085 microprocessor has _____ address lines.",
    options: ["16", "4", "8", "32"],
    correctIndex: 0,
    explanation: "The 8085 has 16 address lines (A0–A15), enabling it to address 2¹⁶ = 64 KB of memory."
  },
  {
    id: "2025s1-09",
    source: "2025 Supp T2418304",
    unit: "Unit 2",
    unitName: "Unit 2 • Combinational & Sequential Circuits",
    isOldSyllabus: false,
    stem: "A Full Subtractor can be designed using two Half Subtractors and one OR gate. (True / False)",
    options: ["True", "False"],
    correctIndex: 0,
    explanation: "True. Two Half Subtractors compute Difference (A ⊕ B ⊕ Bin) and individual borrow terms, combined via a single OR gate."
  },
  {
    id: "2025s1-10",
    source: "2025 Supp T2418304",
    unit: "Unit 4",
    unitName: "Unit 4 • 8085 Microprocessor & ALP",
    isOldSyllabus: false,
    stem: "The 8085 microprocessor is a _____-pin IC.",
    options: ["40", "10", "20", "30"],
    correctIndex: 0,
    explanation: "The Intel 8085 is packaged as a 40-pin Dual In-line Package (DIP) integrated circuit."
  },

  // -----------------------------------------------------------------------
  // 4. 2023 Odd 2018304 (20 Questions)
  // -----------------------------------------------------------------------
  {
    id: "2023-01",
    source: "2023 Odd 2018304",
    unit: "Unit 1",
    unitName: "Unit 1 • Number Systems, Boolean & Gates",
    isOldSyllabus: false,
    stem: "Binary equivalent of decimal number 25 is:",
    options: ["11001", "10001", "11101", "10011"],
    correctIndex: 0,
    explanation: "25 = 16 + 8 + 1 = 2⁴ + 2³ + 2⁰ = (11001)₂."
  },
  {
    id: "2023-02",
    source: "2023 Odd 2018304",
    unit: "Unit 1",
    unitName: "Unit 1 • Number Systems, Boolean & Gates",
    isOldSyllabus: true,
    stem: "The characteristic property of adjacent codes in Gray code is:",
    options: ["Only one bit changes at a time", "Two bits always change at a time", "All bits change simultaneously", "No bit changes"],
    correctIndex: 0,
    explanation: "Gray code is a unit-distance reflected binary code where consecutive numbers differ by only a single bit. (Old 2018304 topic)."
  },
  {
    id: "2023-03",
    source: "2023 Odd 2018304",
    unit: "Unit 1",
    unitName: "Unit 1 • Number Systems, Boolean & Gates",
    isOldSyllabus: false,
    stem: "NOT gate is also known as:",
    options: ["Inverter", "Amplifier", "Comparator", "Modulator"],
    correctIndex: 0,
    explanation: "A NOT gate complements (inverts) its input signal (0 → 1 and 1 → 0), so it is also called an Inverter."
  },
  {
    id: "2023-04",
    source: "2023 Odd 2018304",
    unit: "Unit 1",
    unitName: "Unit 1 • Number Systems, Boolean & Gates",
    isOldSyllabus: false,
    stem: "If inputs A and B are both 1 in an XOR gate, the output is:",
    options: ["0", "1", "Undefined", "None of these"],
    correctIndex: 0,
    explanation: "In an XOR gate, 1 ⊕ 1 = 0 because both inputs are identical."
  },
  {
    id: "2023-05",
    source: "2023 Odd 2018304",
    unit: "Unit 1",
    unitName: "Unit 1 • Number Systems, Boolean & Gates",
    isOldSyllabus: false,
    stem: "A NOR gate is equivalent to:",
    options: ["Bubbled AND gate", "Bubbled OR gate", "OR gate", "AND gate"],
    correctIndex: 0,
    explanation: "By De Morgan's Law, (A + B)' = A' · B', which corresponds to an AND gate with inverted inputs (Bubbled AND gate)."
  },
  {
    id: "2023-06",
    source: "2023 Odd 2018304",
    unit: "Unit 2",
    unitName: "Unit 2 • Combinational & Sequential Circuits",
    isOldSyllabus: false,
    stem: "In JK flip-flop, the state of Q and Q' after a clear (CLR) input applied is:",
    options: ["Q = 0, Q' = 1", "Q = 1, Q' = 0", "Q = 0, Q' = 0", "Q = 1, Q' = 1"],
    correctIndex: 0,
    explanation: "Applying Clear (CLR) asynchronously resets the flip-flop so Q = 0 and its complement Q' = 1."
  },
  {
    id: "2023-07",
    source: "2023 Odd 2018304",
    unit: "Unit 2",
    unitName: "Unit 2 • Combinational & Sequential Circuits",
    isOldSyllabus: false,
    stem: "Number of possible output states of a 4-bit shift register is:",
    options: ["16", "4", "8", "32"],
    correctIndex: 0,
    explanation: "A 4-bit shift register contains 4 flip-flops, providing 2⁴ = 16 distinct binary states (0000 to 1111)."
  },
  {
    id: "2023-08",
    source: "2023 Odd 2018304",
    unit: "Unit 2",
    unitName: "Unit 2 • Combinational & Sequential Circuits",
    isOldSyllabus: false,
    stem: "Number of possible output states of a binary counter with N flip-flops is:",
    options: ["2^N", "N", "2N", "N / 2"],
    correctIndex: 0,
    explanation: "A binary counter with N flip-flops cycles through 2^N states (from 0 to 2^N − 1)."
  },
  {
    id: "2023-09",
    source: "2023 Odd 2018304",
    unit: "Unit 2",
    unitName: "Unit 2 • Combinational & Sequential Circuits",
    isOldSyllabus: false,
    stem: "The number of flip-flops required in a decade counter is:",
    options: ["4", "1", "2", "3"],
    correctIndex: 0,
    explanation: "Since 2³ = 8 < 10 and 2⁴ = 16 ≥ 10, a decade (MOD-10) counter requires 4 flip-flops."
  },
  {
    id: "2023-10",
    source: "2023 Odd 2018304",
    unit: "Unit 2",
    unitName: "Unit 2 • Combinational & Sequential Circuits",
    isOldSyllabus: false,
    stem: "Total number of output lines required in a 4-to-2 line encoder is:",
    options: ["2", "4", "8", "16"],
    correctIndex: 0,
    explanation: "A 4-to-2 line encoder encodes 4 input lines into a 2-bit binary output across 2 output lines."
  },
  {
    id: "2023-11",
    source: "2023 Odd 2018304",
    unit: "Unit 2",
    unitName: "Unit 2 • Combinational & Sequential Circuits",
    isOldSyllabus: false,
    stem: "A full adder can be made out of:",
    options: ["Two half adders and an OR gate", "Two half adders", "Two half adders and a NOT gate", "Three half adders"],
    correctIndex: 0,
    explanation: "A Full Adder is constructed using two Half Adders to sum three bits and one OR gate to combine the two carry outputs."
  },
  {
    id: "2023-12",
    source: "2023 Odd 2018304",
    unit: "Unit 2",
    unitName: "Unit 2 • Combinational & Sequential Circuits",
    isOldSyllabus: false,
    stem: "Number of control lines needed in a 1:n demultiplexer (phrased as n:1 demux in paper) are:",
    options: ["log₂(n)", "n", "n - 1", "2n"],
    correctIndex: 0,
    explanation: "To select among n channels (n = 2^m), the number of select/control lines required is m = log₂(n)."
  },
  {
    id: "2023-13",
    source: "2023 Odd 2018304",
    unit: "Unit 3",
    unitName: "Unit 3 • Data Converters & Memory",
    isOldSyllabus: false,
    stem: "Which of the following is NOT a type of ADC?",
    options: ["Frequency Modulation ADC", "Successive Approximation ADC", "Dual-Slope ADC", "Flash ADC"],
    correctIndex: 0,
    explanation: "SAR, Dual-Slope, and Flash are standard Analog-to-Digital Converter architectures; Frequency Modulation is an analog modulation scheme."
  },
  {
    id: "2023-14",
    source: "2023 Odd 2018304",
    unit: "Unit 3",
    unitName: "Unit 3 • Data Converters & Memory",
    isOldSyllabus: false,
    stem: "The role of the comparator in a dual-slope ADC is:",
    options: [
      "To compare the integrated voltage with a reference voltage",
      "To integrate the input signal",
      "To generate the clock pulses",
      "To amplify the digital output"
    ],
    correctIndex: 0,
    explanation: "The comparator detects when the integrator ramp crosses the reference (0 V) threshold to stop the digital counter."
  },
  {
    id: "2023-15",
    source: "2023 Odd 2018304",
    unit: "Unit 3",
    unitName: "Unit 3 • Data Converters & Memory",
    isOldSyllabus: false,
    stem: "Which characteristic best describes primary memory (RAM)?",
    options: ["Volatile", "Non-volatile", "Slow access speed", "Large storage capacity"],
    correctIndex: 0,
    explanation: "Primary semiconductor memory (RAM) is volatile—its contents are lost when electrical power is turned off."
  },
  {
    id: "2023-16",
    source: "2023 Odd 2018304",
    unit: "Unit 3",
    unitName: "Unit 3 • Data Converters & Memory",
    isOldSyllabus: false,
    stem: "The memory type faster in terms of data access is:",
    options: ["Cache", "Primary", "Secondary", "Tertiary"],
    correctIndex: 0,
    explanation: "Cache memory (built using high-speed SRAM close to the CPU) provides the fastest data access time."
  },
  {
    id: "2023-17",
    source: "2023 Odd 2018304",
    unit: "Unit 3",
    unitName: "Unit 3 • Data Converters & Memory",
    isOldSyllabus: false,
    stem: "In dynamic RAM, the data stored in memory cells is held:",
    options: ["As electrical charges on capacitors", "As magnetic charges", "Using flip-flops", "As optical bits"],
    correctIndex: 0,
    explanation: "DRAM stores binary bits as electrical charges on tiny cell capacitors, which must be refreshed periodically."
  },
  {
    id: "2023-18",
    source: "2023 Odd 2018304",
    unit: "Unit 4",
    unitName: "Unit 4 • 8085 Microprocessor & ALP",
    isOldSyllabus: false,
    stem: "The CY flag in the 8085 flag register gets set:",
    options: [
      "If there is a carry-out from the most significant bit",
      "If the result is zero",
      "If the result is negative",
      "If the result is positive"
    ],
    correctIndex: 0,
    explanation: "The Carry (CY) flag is set to 1 whenever an arithmetic operation generates a carry-out from bit D7 (or requires a borrow)."
  },
  {
    id: "2023-19",
    source: "2023 Odd 2018304",
    unit: "Unit 4",
    unitName: "Unit 4 • 8085 Microprocessor & ALP",
    isOldSyllabus: false,
    stem: "The addressing mode where the operand is specified directly in the instruction itself is:",
    options: ["Immediate Addressing", "Register Addressing", "Direct Addressing", "Indirect Addressing"],
    correctIndex: 0,
    explanation: "Immediate addressing embeds the constant operand value directly within the instruction bytes (e.g., MVI A, 45H)."
  },
  {
    id: "2023-20",
    source: "2023 Odd 2018304",
    unit: "Unit 4",
    unitName: "Unit 4 • 8085 Microprocessor & ALP",
    isOldSyllabus: true,
    stem: "The pin used for connecting external maskable interrupt devices to the 8086 microprocessor is:",
    options: ["INTR", "NMI", "INTA", "ALE"],
    correctIndex: 0,
    explanation: "INTR (Interrupt Request) is the external maskable interrupt pin on the 8086 (and 8085) microprocessor. (8086 is Old 2018304 scope)."
  },

  // -----------------------------------------------------------------------
  // 5. 2025 Supp-2 2018304 (10 Questions)
  // -----------------------------------------------------------------------
  {
    id: "2025s2-01",
    source: "2025 Supp-2 2018304",
    unit: "Unit 1",
    unitName: "Unit 1 • Number Systems, Boolean & Gates",
    isOldSyllabus: true,
    stem: "9's complement of 458 is:",
    options: ["541", "542", "548", "641"],
    correctIndex: 0,
    explanation: "Subtract each decimal digit from 9: 999 − 458 = 541. (9's complement is an Old 2018304 topic; T2418304 focuses on 1's & 2's complement)."
  },
  {
    id: "2025s2-02",
    source: "2025 Supp-2 2018304",
    unit: "Unit 1",
    unitName: "Unit 1 • Number Systems, Boolean & Gates",
    isOldSyllabus: false,
    stem: "In K-Map (SOP form), each cell represents one:",
    options: ["Minterm", "Maxterm", "Variable", "Function"],
    correctIndex: 0,
    explanation: "In a standard Sum-of-Products (SOP) Karnaugh Map, every individual cell represents one canonical minterm."
  },
  {
    id: "2025s2-03",
    source: "2025 Supp-2 2018304",
    unit: "Unit 1",
    unitName: "Unit 1 • Number Systems, Boolean & Gates",
    isOldSyllabus: false,
    stem: "Choose the correct statement:\n1. AND gate output is 1 only when all inputs are 1.\n2. OR gate output is 1 when all inputs are 0.\n3. NOT gate inverts the input.",
    options: ["1 and 3 only", "1 and 2 only", "2 and 3 only", "All correct"],
    correctIndex: 0,
    explanation: "Statements 1 and 3 are correct. Statement 2 is false because an OR gate outputs 0 when all inputs are 0."
  },
  {
    id: "2025s2-04",
    source: "2025 Supp-2 2018304",
    unit: "Unit 2",
    unitName: "Unit 2 • Combinational & Sequential Circuits",
    isOldSyllabus: false,
    stem: "Match the type of register with its operation:",
    matchTable: [
      ["A. SISO", "1. Parallel input, Serial output"],
      ["B. SIPO", "2. Serial input, Serial output"],
      ["C. PISO", "3. Parallel input, Parallel output"],
      ["D. PIPO", "4. Serial input, Parallel output"]
    ],
    options: [
      "A → 2, B → 4, C → 1, D → 3",
      "A → 1, B → 2, C → 4, D → 3",
      "A → 4, B → 2, C → 3, D → 1",
      "A → 2, B → 3, C → 1, D → 4"
    ],
    correctIndex: 0,
    explanation: "SISO = Serial in/Serial out (2); SIPO = Serial in/Parallel out (4); PISO = Parallel in/Serial out (1); PIPO = Parallel in/Parallel out (3)."
  },
  {
    id: "2025s2-05",
    source: "2025 Supp-2 2018304",
    unit: "Unit 2",
    unitName: "Unit 2 • Combinational & Sequential Circuits",
    isOldSyllabus: false,
    stem: "A cascade counter is formed by connecting counters:",
    options: ["In series", "In parallel", "Without clock", "Using multiplexers"],
    correctIndex: 0,
    explanation: "Cascading connects counter stages in series so the terminal count/carry of one counter clocks the subsequent stage."
  },
  {
    id: "2025s2-06",
    source: "2025 Supp-2 2018304",
    unit: "Unit 2",
    unitName: "Unit 2 • Combinational & Sequential Circuits",
    isOldSyllabus: true,
    stem: "A Johnson counter with n = 4 flip-flops is used to generate:",
    options: ["8 states", "4 states", "10 states", "2 states"],
    correctIndex: 0,
    explanation: "An n-bit Johnson counter generates 2n states. With n = 4, it generates 2 × 4 = 8 states. (Old 2018304 topic)."
  },
  {
    id: "2025s2-07",
    source: "2025 Supp-2 2018304",
    unit: "Unit 2",
    unitName: "Unit 2 • Combinational & Sequential Circuits",
    isOldSyllabus: false,
    stem: "Match the Logic Device with its Function:",
    matchTable: [
      ["(A) Half Adder", "(1) Adds 3 bits"],
      ["(B) Full Adder", "(2) Selects one output from many inputs"],
      ["(C) Multiplexer", "(3) Adds 2 bits"],
      ["(D) Decoder", "(4) Converts binary to one-hot output"]
    ],
    options: [
      "(A) → (3), (B) → (1), (C) → (2), (D) → (4)",
      "(A) → (1), (B) → (3), (C) → (4), (D) → (2)",
      "(A) → (3), (B) → (2), (C) → (1), (D) → (4)",
      "(A) → (4), (B) → (1), (C) → (2), (D) → (3)"
    ],
    correctIndex: 0,
    explanation: "Half Adder adds 2 bits (3); Full Adder adds 3 bits (1); Multiplexer selects 1 line from many (2); Decoder converts binary to one-hot (4)."
  },
  {
    id: "2025s2-08",
    source: "2025 Supp-2 2018304",
    unit: "Unit 3",
    unitName: "Unit 3 • Data Converters & Memory",
    isOldSyllabus: false,
    stem: "Dual-Slope ADC is mainly used in:",
    options: ["Digital Multimeters", "Computers", "Printers", "Microprocessors"],
    correctIndex: 0,
    explanation: "Dual-Slope ADCs provide high resolution and excellent noise rejection, making them ideal for Digital Multimeters."
  },
  {
    id: "2025s2-09",
    source: "2025 Supp-2 2018304",
    unit: "Unit 3",
    unitName: "Unit 3 • Data Converters & Memory",
    isOldSyllabus: false,
    stem: "Match the following types of memory:",
    matchTable: [
      ["A. Primary Memory", "1. Hard Disk"],
      ["B. Secondary Memory", "2. RAM"],
      ["C. Static Memory", "3. Uses flip-flops"],
      ["D. Dynamic Memory", "4. Needs refreshing"]
    ],
    options: [
      "A → 2, B → 1, C → 3, D → 4",
      "A → 1, B → 2, C → 4, D → 3",
      "A → 2, B → 3, C → 1, D → 4",
      "A → 3, B → 1, C → 2, D → 4"
    ],
    correctIndex: 0,
    explanation: "Primary = RAM (2); Secondary = Hard Disk (1); Static RAM = Flip-flops (3); Dynamic RAM = Capacitors needing refresh (4)."
  },
  {
    id: "2025s2-10",
    source: "2025 Supp-2 2018304",
    unit: "Unit 4",
    unitName: "Unit 4 • 8085 Microprocessor & ALP",
    isOldSyllabus: false,
    stem: "Choose the correct statement about 8085 pin diagrams:",
    options: [
      "AD0–AD7 are multiplexed address/data lines",
      "ALE is used to stop the clock",
      "READY pin is used for arithmetic",
      "HOLD pin resets the microprocessor"
    ],
    correctIndex: 0,
    explanation: "Pins AD0–AD7 are time-multiplexed: they carry lower address bits A0–A7 during T1 and data D0–D7 during T2–T3."
  },

  // -----------------------------------------------------------------------
  // 6. Predicted Practice Set (20 High-Probability T2418304 MCQs)
  // -----------------------------------------------------------------------
  {
    id: "pred-01",
    source: "Predicted Practice Set",
    unit: "Unit 1",
    unitName: "Unit 1 • Number Systems, Boolean & Gates",
    isOldSyllabus: false,
    stem: "In 2's complement binary subtraction (A − B), if an end-around carry of 1 is generated after adding A + (2's complement of B), what does it indicate?",
    options: [
      "The result is positive and the carry is discarded",
      "The result is negative and must be 2's complemented again",
      "An arithmetic overflow has invalidated the result",
      "The result is always zero"
    ],
    correctIndex: 0,
    explanation: "When subtracting using 2's complement, a final carry-out of 1 indicates a positive result in true binary form; the carry is discarded."
  },
  {
    id: "pred-02",
    source: "Predicted Practice Set",
    unit: "Unit 1",
    unitName: "Unit 1 • Number Systems, Boolean & Gates",
    isOldSyllabus: false,
    stem: "In a 3-variable Karnaugh Map F(A, B, C), grouping 4 adjacent 1s (a quad) eliminates how many variables?",
    options: ["2 variables", "1 variable", "3 variables", "0 variables"],
    correctIndex: 0,
    explanation: "In a K-map, a group of 2^k cells eliminates k variables. Since a quad has 4 = 2² cells, it eliminates 2 variables."
  },
  {
    id: "pred-03",
    source: "Predicted Practice Set",
    unit: "Unit 1",
    unitName: "Unit 1 • Number Systems, Boolean & Gates",
    isOldSyllabus: false,
    stem: "Which Boolean minterm expression represents a 2-input NAND gate in canonical Sum-of-Products (SOP) form?",
    options: ["Σm(0, 1, 2)", "Σm(3)", "Σm(1, 2)", "Σm(0, 3)"],
    correctIndex: 0,
    explanation: "A 2-input NAND gate outputs 1 for input combinations 00 (m0), 01 (m1), and 10 (m2), and outputs 0 only for 11 (m3)."
  },
  {
    id: "pred-04",
    source: "Predicted Practice Set",
    unit: "Unit 1",
    unitName: "Unit 1 • Number Systems, Boolean & Gates",
    isOldSyllabus: false,
    stem: "In canonical Product-of-Sums (POS) form, each maxterm corresponds to a row where the truth table output is:",
    options: ["0", "1", "Don't Care (X)", "High Impedance (Z)"],
    correctIndex: 0,
    explanation: "Canonical POS expressions are formed by ANDing maxterms corresponding to every truth-table row whose output equals 0."
  },
  {
    id: "pred-05",
    source: "Predicted Practice Set",
    unit: "Unit 2",
    unitName: "Unit 2 • Combinational & Sequential Circuits",
    isOldSyllabus: false,
    stem: "How does a Master-Slave J-K flip-flop eliminate the race-around condition when J = 1 and K = 1?",
    options: [
      "Master responds on HIGH clock while Slave updates output on inverted (LOW) clock",
      "It disables the clock input whenever J = 1 and K = 1",
      "It converts J-K inputs into an unclocked S-R latch",
      "It uses two separate external crystal oscillators"
    ],
    correctIndex: 0,
    explanation: "Because the Slave flip-flop is clocked by an inverted clock signal, the final output toggles only once per full clock cycle."
  },
  {
    id: "pred-06",
    source: "Predicted Practice Set",
    unit: "Unit 2",
    unitName: "Unit 2 • Combinational & Sequential Circuits",
    isOldSyllabus: false,
    stem: "What is the modulus (number of unique counting states) of a 5-bit synchronous Ring Counter?",
    options: ["5", "32", "10", "16"],
    correctIndex: 0,
    explanation: "An n-bit Ring Counter circulates a single '1' bit through n flip-flops, yielding exactly n distinct states (MOD-5)."
  },
  {
    id: "pred-07",
    source: "Predicted Practice Set",
    unit: "Unit 2",
    unitName: "Unit 2 • Combinational & Sequential Circuits",
    isOldSyllabus: false,
    stem: "Which combinational circuit routes a single data input line to one of 2^n output lines based on n select lines?",
    options: ["De-multiplexer (DEMUX)", "Multiplexer (MUX)", "Priority Encoder", "Full Adder"],
    correctIndex: 0,
    explanation: "A De-multiplexer (1-to-2^n DEMUX) acts as a data distributor, directing 1 input to 1 of 2^n outputs via n select lines."
  },
  {
    id: "pred-08",
    source: "Predicted Practice Set",
    unit: "Unit 2",
    unitName: "Unit 2 • Combinational & Sequential Circuits",
    isOldSyllabus: false,
    stem: "How many clock pulses are required to serially load 4 bits into a 4-bit SIPO shift register and read all 4 bits simultaneously?",
    options: ["4 clock pulses", "1 clock pulse", "8 clock pulses", "16 clock pulses"],
    correctIndex: 0,
    explanation: "In Serial-In Parallel-Out (SIPO), 4 clock pulses shift 4 bits sequentially into the flip-flops, after which all 4 outputs appear in parallel."
  },
  {
    id: "pred-09",
    source: "Predicted Practice Set",
    unit: "Unit 3",
    unitName: "Unit 3 • Data Converters & Memory",
    isOldSyllabus: false,
    stem: "What is the closed-loop voltage gain (Av) formula for an Inverting Op-Amp amplifier?",
    options: ["Av = −(Rf / Rin)", "Av = 1 + (Rf / Rin)", "Av = Rf / Rin", "Av = 1 − (Rf / Rin)"],
    correctIndex: 0,
    explanation: "An inverting Op-Amp introduces a 180° phase inversion with closed-loop voltage gain Av = −(Rf / Rin)."
  },
  {
    id: "pred-10",
    source: "Predicted Practice Set",
    unit: "Unit 3",
    unitName: "Unit 3 • Data Converters & Memory",
    isOldSyllabus: false,
    stem: "Calculate the output voltage Vout of a non-inverting Op-Amp if Vin = 1.5 V, R1 = 2 kΩ, and Rf = 6 kΩ:",
    options: ["+6.0 V", "−4.5 V", "+4.5 V", "−6.0 V"],
    correctIndex: 0,
    explanation: "For a non-inverting Op-Amp, Vout = Vin × (1 + Rf/R1) = 1.5 × (1 + 6/2) = 1.5 × 4 = +6.0 V."
  },
  {
    id: "pred-11",
    source: "Predicted Practice Set",
    unit: "Unit 3",
    unitName: "Unit 3 • Data Converters & Memory",
    isOldSyllabus: false,
    stem: "What is the primary operational difference between UV-EPROM and EEPROM / Flash Memory?",
    options: [
      "EEPROM/Flash is erased electrically in-circuit, whereas EPROM requires UV light exposure",
      "EPROM is volatile RAM, whereas Flash memory is non-volatile",
      "Flash memory can only be programmed once, whereas EPROM is reprogrammable",
      "EPROM uses magnetic cores, whereas Flash uses vacuum tubes"
    ],
    correctIndex: 0,
    explanation: "UV-EPROM requires exposure to ultraviolet light through a quartz window to erase, whereas EEPROM and Flash erase electrically."
  },
  {
    id: "pred-12",
    source: "Predicted Practice Set",
    unit: "Unit 3",
    unitName: "Unit 3 • Data Converters & Memory",
    isOldSyllabus: false,
    stem: "Which Analog-to-Digital Converter (ADC) achieves the fastest conversion speed by using 2^n − 1 parallel comparators?",
    options: ["Flash (Parallel) ADC", "Dual-Slope ADC", "Counter-Type ADC", "Successive Approximation ADC"],
    correctIndex: 0,
    explanation: "A Flash ADC compares the analog input against 2^n − 1 reference voltages simultaneously in one step, yielding the highest conversion speed."
  },
  {
    id: "pred-13",
    source: "Predicted Practice Set",
    unit: "Unit 4",
    unitName: "Unit 4 • 8085 Microprocessor & ALP",
    isOldSyllabus: false,
    stem: "Arrange the 8085 hardware interrupts in decreasing order of priority (highest to lowest):",
    options: [
      "TRAP > RST 7.5 > RST 6.5 > RST 5.5 > INTR",
      "INTR > RST 5.5 > RST 6.5 > RST 7.5 > TRAP",
      "TRAP > INTR > RST 7.5 > RST 6.5 > RST 5.5",
      "RST 7.5 > TRAP > RST 6.5 > RST 5.5 > INTR"
    ],
    correctIndex: 0,
    explanation: "8085 hardware interrupt priority from highest to lowest is: TRAP (highest), RST 7.5, RST 6.5, RST 5.5, and INTR (lowest)."
  },
  {
    id: "pred-14",
    source: "Predicted Practice Set",
    unit: "Unit 4",
    unitName: "Unit 4 • 8085 Microprocessor & ALP",
    isOldSyllabus: false,
    stem: "Match the 8085 hardware interrupts with their exact vector memory addresses:",
    matchTable: [
      ["1. TRAP (RST 4.5)", "A. 003CH"],
      ["2. RST 7.5", "B. 0024H"],
      ["3. RST 6.5", "C. 0034H"]
    ],
    options: [
      "1 → B (0024H), 2 → A (003CH), 3 → C (0034H)",
      "1 → A (003CH), 2 → B (0024H), 3 → C (0034H)",
      "1 → C (0034H), 2 → A (003CH), 3 → B (0024H)",
      "1 → B (0024H), 2 → C (0034H), 3 → A (003CH)"
    ],
    correctIndex: 0,
    explanation: "Vector address = RST number × 8: TRAP (4.5×8 = 36 = 0024H), RST 7.5 (7.5×8 = 60 = 003CH), RST 6.5 (6.5×8 = 52 = 0034H)."
  },
  {
    id: "pred-15",
    source: "Predicted Practice Set",
    unit: "Unit 4",
    unitName: "Unit 4 • 8085 Microprocessor & ALP",
    isOldSyllabus: false,
    stem: "Which addressing mode is used by the 8085 instruction 'MOV A, M' (where M refers to memory pointed by HL pair)?",
    options: ["Register Indirect Addressing Mode", "Direct Addressing Mode", "Immediate Addressing Mode", "Implied Addressing Mode"],
    correctIndex: 0,
    explanation: "In 'MOV A, M', the 16-bit memory address of the operand is stored indirectly in the HL register pair (Register Indirect addressing)."
  },
  {
    id: "pred-16",
    source: "Predicted Practice Set",
    unit: "Unit 4",
    unitName: "Unit 4 • 8085 Microprocessor & ALP",
    isOldSyllabus: false,
    stem: "How many bytes of memory does the 8085 instruction 'LDA 2500H' occupy?",
    options: ["3 bytes", "1 byte", "2 bytes", "4 bytes"],
    correctIndex: 0,
    explanation: "'LDA 2500H' is a 3-byte instruction: 1 byte for the LDA opcode + 2 bytes for the 16-bit direct memory address (00H, 25H)."
  },
  {
    id: "pred-17",
    source: "Predicted Practice Set",
    unit: "Unit 5",
    unitName: "Unit 5 • Interfacing 8255/8253 & Comm",
    isOldSyllabus: false,
    stem: "The Intel 8253/8254 Programmable Interval Timer contains _____ independent 16-bit counters, each supporting _____ operating modes.",
    options: ["3 counters and 6 operating modes", "2 counters and 4 operating modes", "4 counters and 3 operating modes", "3 counters and 3 operating modes"],
    correctIndex: 0,
    explanation: "Intel 8253/8254 houses 3 independent 16-bit down-counters (Counters 0, 1, 2), and each counter can operate in 6 programmable modes (Modes 0–5)."
  },
  {
    id: "pred-18",
    source: "Predicted Practice Set",
    unit: "Unit 5",
    unitName: "Unit 5 • Interfacing 8255/8253 & Comm",
    isOldSyllabus: false,
    stem: "Which two pins on the 8085 microprocessor are dedicated to serial I/O communication via SIM and RIM instructions?",
    options: ["SID and SOD", "HOLD and HLDA", "INTR and INTA", "S0 and S1"],
    correctIndex: 0,
    explanation: "SID (Serial Input Data, pin 5) receives serial bits via RIM, and SOD (Serial Output Data, pin 4) transmits serial bits via SIM."
  },
  {
    id: "pred-19",
    source: "Predicted Practice Set",
    unit: "Unit 5",
    unitName: "Unit 5 • Interfacing 8255/8253 & Comm",
    isOldSyllabus: false,
    stem: "In the Intel 8255 PPI, when bit D7 of the Control Word Register is 0, the chip operates in:",
    options: [
      "Bit Set/Reset (BSR) mode for Port C pins",
      "Bidirectional Mode 2 for Port A",
      "Strobed I/O Mode 1 for Port B",
      "Hardware Reset mode"
    ],
    correctIndex: 0,
    explanation: "When D7 = 0 in the 8255 Control Word, Bit Set/Reset (BSR) mode is active, allowing individual bits of Port C (PC0–PC7) to be set or reset."
  },
  {
    id: "pred-20",
    source: "Predicted Practice Set",
    unit: "Unit 5",
    unitName: "Unit 5 • Interfacing 8255/8253 & Comm",
    isOldSyllabus: false,
    stem: "Match the Intel 8085 interfacing peripheral chips with their primary applications:",
    matchTable: [
      ["1. Intel 8255", "A. Programmable Interrupt Controller"],
      ["2. Intel 8253/8254", "B. Programmable Peripheral Interface (I/O)"],
      ["3. Intel 8259", "C. Programmable Interval Timer"]
    ],
    options: [
      "1 → B (PPI), 2 → C (Timer), 3 → A (PIC)",
      "1 → C (Timer), 2 → B (PPI), 3 → A (PIC)",
      "1 → B (PPI), 2 → A (PIC), 3 → C (Timer)",
      "1 → A (PIC), 2 → C (Timer), 3 → B (PPI)"
    ],
    correctIndex: 0,
    explanation: "8255 = Programmable Peripheral Interface (parallel I/O); 8253/8254 = Programmable Interval Timer; 8259 = Programmable Interrupt Controller."
  }
];

// =========================================================================
// TAB 3: IMPORTANT 4M & 6M SUBJECTIVE QUESTIONS (UNIT-WISE)
// =========================================================================
const SUBJECTIVE_BANK = [
  {
    unitTitle: "Unit 1: Number Systems, Boolean Algebra and Logic Gates (13 Marks)",
    items: [
      { marks: "4M", freq: "Asked in 2024 & 2025", isOld: false, text: "Convert decimal numbers (345 or 637) into Binary, Octal, and Hexadecimal systems, and determine 1's and 2's complement of binary numbers." },
      { marks: "4M", freq: "Asked in 2023 & 2025 Supp", isOld: false, text: "State and prove De Morgan's Theorems, and implement basic gates (AND, OR, NOT) using universal NAND/NOR gates." },
      { marks: "4M", freq: "Asked in 2025 Supp", isOld: false, text: "Differentiate between Sum-of-Products (SOP) and Product-of-Sums (POS) standard forms with examples." },
      { marks: "6M", freq: "Asked in 2024, 2025 & 2025 Supp", isOld: false, text: "Minimize 3-variable and 4-variable Boolean expressions using Karnaugh Map (K-Map) technique (e.g., F(A,B,C) = Σm(0,1,2,5,7)) and draw the logic circuit." },
      { marks: "6M", freq: "Asked in 2024 & 2025", isOld: false, text: "Explain the rules and laws of Boolean Algebra with examples, or describe binary, octal, and hexadecimal arithmetic operations." },
      { marks: "6M", freq: "Old 2018304 Only", isOld: true, text: "Write short notes on Weighted and Non-weighted codes (Gray code, Excess-3, BCD) and 9's/10's complement subtraction." }
    ]
  },
  {
    unitTitle: "Unit 2: Combinational and Sequential Logic Circuits (16 Marks)",
    items: [
      { marks: "4M", freq: "Asked in 2024 & 2025", isOld: false, text: "Design a 4:1 Multiplexer or 1:4 De-multiplexer using basic logic gates and write its Boolean equation and truth table." },
      { marks: "4M", freq: "Asked in 2024, 2025 & 2025 Supp-2", isOld: false, text: "Explain the operation of Serial-In Serial-Out (SISO) and Serial-In Parallel-Out (SIPO) shift registers with diagrams." },
      { marks: "6M", freq: "Asked in 2024, 2025 & 2025 Supp", isOld: false, text: "Describe the design, truth table, and logic circuit of Half Adder, Full Adder, Half Subtractor, and Full Subtractor." },
      { marks: "6M", freq: "Asked in 2024, 2025 & 2025 Supp", isOld: false, text: "Discuss the working, truth table, and applications of SR, JK, T, and Master-Slave JK Flip-Flops." },
      { marks: "6M", freq: "Old 2018304 Only", isOld: true, text: "Explain the working of Decade (MOD-10) counter and 4-bit Johnson twisted-ring counter with state diagrams." }
    ]
  },
  {
    unitTitle: "Unit 3: Data Converters and Memory Devices (12 Marks)",
    items: [
      { marks: "4M", freq: "Asked in 2024 & 2025", isOld: false, text: "Define RAM and ROM, classify their types, and list two common applications each of DAC, ADC, and Flash Memory." },
      { marks: "4M", freq: "Asked in 2023 & 2025 Supp", isOld: false, text: "Differentiate between Static RAM (SRAM) and Dynamic RAM (DRAM) in terms of cell structure, speed, power, and refreshing." },
      { marks: "6M", freq: "Asked in 2024 & 2025", isOld: false, text: "Compare and contrast SRAM, DRAM, and DDR RAM; and describe ROM types including PROM, EPROM, and Flash memory." },
      { marks: "6M", freq: "Asked in 2023 & 2025 Supp", isOld: false, text: "Explain the working principle of Successive Approximation (SAR) ADC, Dual-Slope ADC, and DAC with neat block diagrams." },
      { marks: "4M", freq: "Old 2018304 Only", isOld: true, text: "Write short notes on Dot Matrix, LED, and LCD displays and compare LCD with LED displays." }
    ]
  },
  {
    unitTitle: "Unit 4: Basics, Instruction Set & Programming of 8085 (18 Marks)",
    items: [
      { marks: "4M", freq: "Asked in 2024 & 2025", isOld: false, text: "State the functions of Program Counter (PC), Stack Pointer (SP), Address Bus, and Data Bus in the 8085 microprocessor." },
      { marks: "4M", freq: "Asked in 2024 & 2025", isOld: false, text: "List the hardware interrupts of the 8085 microprocessor along with their vector addresses and priority." },
      { marks: "4M", freq: "Asked in 2025 & 2025 Supp", isOld: false, text: "Classify the instruction set of the 8085 microprocessor (Data Transfer, Arithmetic, Logical, Branching, Control) with examples." },
      { marks: "6M", freq: "Asked in 2024, 2025 & 2025 Supp", isOld: false, text: "Draw and explain the internal architecture and 40-pin diagram of the Intel 8085 microprocessor." },
      { marks: "6M", freq: "Asked in 2024, 2025 & 2025 Supp", isOld: false, text: "Describe and differentiate the five Addressing Modes of the 8085 microprocessor with assembly language examples." },
      { marks: "6M", freq: "Asked in 2025 Supp", isOld: false, text: "Draw and explain the timing diagram of an instruction cycle / memory read-write machine cycle of the 8085." }
    ]
  },
  {
    unitTitle: "Unit 5: Interfacing with 8085 Microprocessor (11 Marks)",
    items: [
      { marks: "4M", freq: "Asked in 2024 & 2025", isOld: false, text: "Differentiate between Serial Communication (SID/SOD) and Parallel Communication modes of the 8085 microprocessor." },
      { marks: "4M", freq: "Asked in 2024", isOld: false, text: "Explain the role of memory chips and address interfacing in an 8085 microprocessor system." },
      { marks: "6M", freq: "Asked in 2024, 2025 & 2025 Supp", isOld: false, text: "Explain the architecture, operating modes (Mode 0, 1, 2 & BSR), and interfacing of Intel 8255 PPI with 8085." },
      { marks: "6M", freq: "Asked in 2024 & 2025 Supp", isOld: false, text: "Describe the block diagram, working, and applications of Intel 8253/8254 Programmable Interval Timer." }
    ]
  }
];

// ---- Adapter: convert this bank to the shape the shared quiz engine expects ----
const UNIT_TITLES = {};
QUESTIONS_DB.forEach(q => { UNIT_TITLES[parseInt(q.unit.replace(/\D/g, ''), 10)] = q.unitName; });

function questionType(q) {
  if (q.matchTable && q.matchTable.length) return 'Match-the-Following';
  if (q.options.length === 2 && /^true$/i.test(q.options[0].trim())) return 'True/False';
  if (/_{3,}/.test(q.stem)) return 'Fill-in-Blank';
  return 'MCQ';
}

function matchTableHtml(rows) {
  if (!rows || !rows.length) return '';
  return `<div class="overflow-x-auto rounded-2xl border border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/70">
    <table class="w-full text-left text-xs sm:text-sm border-collapse">
      <thead><tr class="bg-slate-100 text-slate-700 border-b border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-800">
        <th class="py-2.5 px-4 font-extrabold">Column A</th><th class="py-2.5 px-4 font-extrabold">Column B</th></tr></thead>
      <tbody class="divide-y divide-slate-200 dark:divide-slate-800">
        ${rows.map(r => `<tr><td class="py-2.5 px-4 font-semibold text-slate-800 dark:text-slate-100">${escapeHtml(r[0])}</td>
          <td class="py-2.5 px-4 font-semibold text-indigo-900 dark:text-indigo-200">${escapeHtml(r[1])}</td></tr>`).join('')}
      </tbody>
    </table>
  </div>`;
}

const ALL_QUESTIONS = QUESTIONS_DB.map(q => ({
  id: q.id,
  category: q.source,
  unit: parseInt(q.unit.replace(/\D/g, ''), 10),
  type: questionType(q),
  question: q.stem,
  options: q.options,
  correct: q.correctIndex,
  explanation: q.explanation,
  tags: q.isOldSyllabus ? ['Old syllabus (2018304)'] : [],
  extraHtml: matchTableHtml(q.matchTable)
}));

window.QUIZ_CONFIG = {
  code: 'T2418304',
  subject: 'Digital Electronics & Microprocessor',
  mockMinutes: 15,
  marathonMinutes: 48,
  typeLabels: { 'MCQ': 'MCQ', 'True/False': 'True / False', 'Fill-in-Blank': 'Fill-in-Blank', 'Match-the-Following': 'Match-the-Following' }
};

// ---- Important 4M & 6M subjective questions ----
let subNewOnly = false;

function filterSubjective(newOnly) {
  subNewOnly = newOnly;
  const btnAll = document.getElementById('sub-filter-all');
  const btnNew = document.getElementById('sub-filter-new');

  if (!newOnly) {
    btnAll.className = "px-3.5 py-2 rounded-xl text-xs font-extrabold bg-indigo-600 text-white transition";
    btnNew.className = "px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 transition dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700";
  } else {
    btnNew.className = "px-3.5 py-2 rounded-xl text-xs font-extrabold bg-emerald-600 text-white transition";
    btnAll.className = "px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 transition dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700";
  }
  renderSubjectiveList();
}

function renderSubjectiveList() {
  const container = document.getElementById('subjective-list-container');
  container.innerHTML = SUBJECTIVE_BANK.map(group => {
    const items = group.items.filter(item => !subNewOnly || !item.isOld);
    return `
      <div class="border border-slate-200 rounded-2xl overflow-hidden dark:border-slate-800">
        <div class="bg-slate-100 px-5 py-3.5 border-b border-slate-200 dark:bg-slate-800 dark:border-slate-800">
          <h3 class="text-sm sm:text-base font-extrabold text-slate-900 dark:text-slate-100">${escapeHtml(group.unitTitle)}</h3>
        </div>
        <div class="divide-y divide-slate-100 bg-white dark:divide-slate-800 dark:bg-slate-900">
          ${items.map(item => `
            <div class="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p class="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed dark:text-slate-100">${escapeHtml(item.text)}</p>
              <div class="flex flex-wrap items-center gap-2 shrink-0">
                <span class="text-[11px] font-extrabold px-2.5 py-1 rounded-lg border ${
                  item.isOld
                    ? 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950 dark:text-amber-200 dark:border-amber-800'
                    : 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800'
                } dark:text-amber-200 dark:text-emerald-300">${item.isOld ? 'Old 2018304 Only' : 'T2418304 Match'}</span>
                <span class="text-[11px] font-bold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg dark:bg-slate-800 dark:text-slate-300">${escapeHtml(item.freq)}</span>
                <span class="text-xs font-extrabold ${item.marks === '6M' ? 'bg-slate-900 text-white' : 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/60 dark:text-indigo-300'} px-2.5 py-1 rounded-lg">${escapeHtml(item.marks)}</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }).join('');
}

document.addEventListener('DOMContentLoaded', renderSubjectiveList);
