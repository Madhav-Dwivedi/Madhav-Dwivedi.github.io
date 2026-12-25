export type TrackId = 'all' | 'rtl-fpga' | 'architecture' | 'embedded-systems';

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  tracks: Exclude<TrackId, 'all'>[];
  tags: string[];
}

export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
  tracks: Exclude<TrackId, 'all'>[];
}

export interface CourseItem {
  code: string;
  name: string;
  term: string;
  inProgress?: boolean;
  tracks: Exclude<TrackId, 'all'>[];
}

export const PROFILE = {
  name: 'Madhav Dwivedi',
  shortRole: 'RTL, FPGA & Computer Architecture',
  headline: 'Designing digital hardware from RTL to silicon-scale modeling',
  subheadline:
    'Computer Engineering junior at the University of Illinois Urbana-Champaign focused on SystemVerilog RTL, Spartan-7 FPGA compute architectures, computer architecture, and embedded firmware.',
  status: 'Open to 2027 Hardware, FPGA & Embedded Co-ops / Internships',
  location: 'Urbana, IL',
  email: 'madhav.dwi@gmail.com',
  github: 'https://github.com/Madhav-Dwivedi',
  githubHandle: 'github.com/Madhav-Dwivedi',
  linkedin: 'https://www.linkedin.com/in/madhavdwi',
  linkedinHandle: 'linkedin.com/in/madhavdwi',
  resumeMailto:
    'mailto:madhav.dwi@gmail.com?subject=Resume%20Request%20%E2%80%94%20Madhav%20Dwivedi&body=Hi%20Madhav%2C%0A%0AI%27d%20love%20to%20request%20a%20copy%20of%20your%20latest%20resume%20PDF.',
  aboutParagraphs: [
    'I study Computer Engineering at UIUC, where most of my time goes into the boundary between RTL design and systems software: pipelining datapaths on Xilinx Spartan-7 FPGAs, writing bare-metal C drivers and RISC-V kernel subsystems, and verifying timing closure in Vivado.',
    'Outside coursework, I enjoy mentoring students as a Course Assistant for Digital Systems Laboratory (ECE 385) and previously for Introduction to Electronics (ECE 110). Helping someone trace a clock-domain glitch or a misbiased MOSFET back to first principles is still one of the best ways to sharpen my own intuition.',
    'A lot of my personal builds also orbit music and audio, from analog DSP circuits and real-time FPGA sound localization to desktop listening tools. I moved from Indore to Urbana-Champaign in 2024 to study engineering and build hardware that holds up under measurement.',
  ],
} as const;

export const EDUCATION = {
  school: 'University of Illinois Urbana-Champaign',
  location: 'Urbana, IL',
  degree: 'B.S. in Computer Engineering',
  period: 'Aug 2024 – May 2028',
  honors: ['James Scholar Honors Program', 'Grainger Merit Scholar'],
} as const;

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'oxmiq-labs',
    organization: 'OXMIQ Labs Inc.',
    role: 'Hardware & Architecture Engineering Intern',
    period: 'May 2026 – Aug 2026',
    location: 'Campbell, CA',
    summary:
      'Worked across GPU RTL architecture, semiconductor yield and chiplet modeling, AI hardware performance analysis, and live system telemetry.',
    highlights: [
      'Contributed to GPU RTL pipelining across the shared address-translation layer to alleviate critical-path bottlenecks.',
      'Built analytical wafer-yield and chiplet-vs-monolithic packaging simulation models to evaluate die partitioning trade-offs.',
      'Developed hierarchical Python performance models for multi-GPU, server, and rack-scale AI workloads.',
      'Implemented live PCIe switch telemetry pipelines alongside interactive configuration visualization and MCP-based agent tooling.',
    ],
    tracks: ['rtl-fpga', 'architecture', 'embedded-systems'],
    tags: ['GPU RTL', 'Yield Modeling', 'AI Perf Modeling', 'PCIe Telemetry'],
  },
  {
    id: 'ece385-ca',
    organization: 'University of Illinois Urbana-Champaign',
    role: 'Course Assistant — Digital Systems Laboratory (ECE 385)',
    period: 'Aug 2026 – Present',
    location: 'Urbana, IL',
    summary:
      'Mentor undergraduate engineering students building and debugging SystemVerilog RTL and MicroBlaze SoC designs on Spartan-7 FPGAs.',
    highlights: [
      'Guide design, simulation, and synthesis of 16-bit SLC-3 microprocessors, MicroBlaze SoCs, and AXI4-Lite peripherals on RealDigital Urbana boards.',
      'Support hardware bring-up and timing verification in Vivado and Vitis using testbenches, Integrated Logic Analyzer (ILA), Static Timing Analysis (STA), and CDC synchronization.',
    ],
    tracks: ['rtl-fpga', 'architecture'],
    tags: ['SystemVerilog', 'Vivado', 'AXI4-Lite', 'STA / CDC'],
  },
  {
    id: 'ece110-ca',
    organization: 'University of Illinois Urbana-Champaign',
    role: 'Course Assistant — Introduction to Electronics (ECE 110)',
    period: 'Aug 2025 – May 2026',
    location: 'Urbana, IL',
    summary:
      'Supervised undergraduate electronics lab sections covering analog and digital circuit analysis and bench instrumentation.',
    highlights: [
      'Supervised lab sections of 50+ students troubleshooting BJT/MOSFET biasing, active filters, and logic circuits with oscilloscopes and waveform generators.',
      'Reinforced foundational circuit analysis including Thevenin/Norton equivalents, IV characteristics, and nodal analysis.',
    ],
    tracks: ['embedded-systems'],
    tags: ['Analog Circuits', 'Oscilloscopes', 'Lab Instruction'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'rtl-fpga',
    label: 'HDL, FPGA & SoC',
    items: [
      'SystemVerilog',
      'Verilog',
      'Xilinx Spartan-7',
      'Vivado',
      'Vitis / Vitis HLS',
      'MicroBlaze / MicroBlaze-V',
      'AXI4 / AXI4-Lite',
      'Integrated Logic Analyzer (ILA)',
      'STA & CDC',
    ],
    tracks: ['rtl-fpga', 'architecture'],
  },
  {
    id: 'architecture-vlsi',
    label: 'Architecture & Modeling',
    items: [
      'RTL Pipelining',
      'SoC Architecture',
      'FSM Design',
      'Wafer Yield Modeling',
      'Chiplet vs. Monolithic Analysis',
      'Analytical Performance Modeling',
      'RISC-V Architecture',
      'PCIe Telemetry',
    ],
    tracks: ['architecture', 'rtl-fpga'],
  },
  {
    id: 'embedded-systems',
    label: 'Embedded, OS & Hardware',
    items: [
      'C',
      'C++',
      'x86 / LC-3 / RISC-V Assembly',
      'STM32 (ARM Cortex-M)',
      'OS Kernel Engineering',
      'SPI / I2C / UART',
      'Altium Designer',
      'KiCad',
      'LTspice',
    ],
    tracks: ['embedded-systems', 'architecture'],
  },
  {
    id: 'software-tooling',
    label: 'Software, Verification & Data',
    items: [
      'Python',
      'NumPy / Pandas',
      'PyTorch',
      'Scikit-learn',
      'PySerial',
      'SQL / PostgreSQL',
      'JavaScript / React',
      'Git / Linux',
      'Model Context Protocol (MCP)',
    ],
    tracks: ['embedded-systems', 'architecture', 'rtl-fpga'],
  },
];

export const COURSEWORK: CourseItem[] = [
  { code: 'ECE 396', name: 'Independent Study: FPGA Linear Algebra PPA', term: 'Fall 2026', tracks: ['rtl-fpga', 'architecture'] },
  { code: 'ECE 391', name: 'Computer Systems Engineering (OS Kernel)', term: 'Fall 2026', tracks: ['embedded-systems', 'architecture'] },
  { code: 'ECE 385', name: 'Digital Systems Laboratory', term: 'Spring 2026', tracks: ['rtl-fpga', 'architecture'] },
  { code: 'ECE 210', name: 'Analog Signal Processing', term: 'Fall 2026', tracks: ['embedded-systems'] },
  { code: 'CS 225', name: 'Data Structures', term: 'Fall 2025', tracks: ['embedded-systems', 'architecture'] },
  { code: 'ECE 220', name: 'Computer Systems & Programming', term: 'Spring 2025', tracks: ['embedded-systems'] },
  { code: 'ECE 120', name: 'Introduction to Computing', term: 'Fall 2024', tracks: ['rtl-fpga', 'architecture'] },
  { code: 'ECE 110', name: 'Introduction to Electronics', term: 'Spring 2025', tracks: ['embedded-systems'] },
  { code: 'ECE 313', name: 'Probability with Engineering Applications', term: 'Spring 2026', tracks: ['architecture'] },
  { code: 'ECE 342/343', name: 'Electronic Circuits & Lab', term: 'Spring 2027', inProgress: true, tracks: ['embedded-systems'] },
  { code: 'ECE 374', name: 'Introduction to Algorithms & Models of Computation', term: 'Spring 2027', inProgress: true, tracks: ['architecture'] },
];

export const TRACK_OPTIONS: { id: TrackId; label: string }[] = [
  { id: 'all', label: 'All tracks' },
  { id: 'rtl-fpga', label: 'RTL & FPGA' },
  { id: 'architecture', label: 'Architecture & VLSI' },
  { id: 'embedded-systems', label: 'Embedded & Systems' },
];
