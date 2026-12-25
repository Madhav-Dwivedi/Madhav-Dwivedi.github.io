export type ProjectTrack =
  | 'rtl-fpga'
  | 'architecture'
  | 'embedded-systems'
  | 'software-ai'
  | 'analog';

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectSpec {
  label: string;
  value: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  shortTitle: string;
  tier: 'flagship' | 'secondary';
  date: string;
  subtitle: string;
  summary: string;
  award?: string;
  tracks: ProjectTrack[];
  stack: string[];
  repoUrl?: string;
  externalHref?: string;
  diagramType?: 'ece391' | 'soc-display' | 'breaid' | 'audio-tdoa' | 'slc3';
  keyMetric?: { value: string; label: string };
  specs: ProjectSpec[];
  highlights: string[];
  architectureNotes?: string[];
  screenshots?: ProjectScreenshot[];
  disclaimer?: string;
}

export const PROJECT_TRACK_FILTERS: { id: 'all' | ProjectTrack; label: string }[] = [
  { id: 'all', label: 'All projects' },
  { id: 'rtl-fpga', label: 'RTL & FPGA' },
  { id: 'embedded-systems', label: 'Embedded & Systems' },
  { id: 'software-ai', label: 'Software & AI' },
  { id: 'analog', label: 'Analog' },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'ece396-fpga-ppa',
    title: 'Comparative Linear Algebra PPA Study on Spartan-7 FPGA',
    shortTitle: 'ECE 396 FPGA PPA Study',
    tier: 'flagship',
    date: 'Fall 2026',
    subtitle: 'Independent study comparing 6 RISC-V & HLS compute architectures on RealDigital Urbana.',
    summary:
      'Empirical evaluation of performance, area, clock frequency, and power across single-core, multi-core, scratchpad-coupled vector, and unified HLS accelerators.',
    tracks: ['rtl-fpga', 'architecture'],
    stack: ['SystemVerilog', 'Vitis HLS', 'MicroBlaze-V', 'AXI4 / CDMA', 'Vivado 2025.2', 'Python'],
    repoUrl: 'https://github.com/Madhav-Dwivedi/ece396_fa26',
    externalHref: '/research',
    keyMetric: { value: '863.07 MF/s', label: 'GEMM 256³ on het_2hpu_vpu' },
    specs: [
      { label: 'Target device', value: 'xc7s50csga324-1 (Spartan-7)' },
      { label: 'Peak GEMM', value: '863.07 MFLOP/s (38.3× big core)' },
      { label: 'Verification', value: '31/31 sweeps vs. FP64 NumPy golden' },
      { label: 'Timing closure', value: '6/6 builds, 0 failing endpoints' },
    ],
    highlights: [
      'Designed and routed six compute paradigms spanning scalar MicroBlaze-V, 2- and 3-worker clusters, dual 4-lane FP32 HLS vector coprocessors, and a unified dual-AXI4 HLS accelerator.',
      'Closed timing on congested het_2hpu_vpu by switching MIG OOC synthesis to one-hot FSM extraction with post-route AggressiveExplore.',
      'Built automated Python benchmarking and Vivado PPA parsing across 279 hardware configurations validated against FP64 NumPy.',
    ],
  },
  {
    slug: 'ece391-riscv-os',
    title: 'RISC-V Operating System Kernel (ECE 391)',
    shortTitle: 'ECE 391 OS Kernel',
    tier: 'flagship',
    date: 'Fall 2026',
    subtitle: 'Preemptive RISC-V kernel with processes, VirtIO drivers, KTFS filesystem, and multithreading.',
    summary:
      'Built core operating-system subsystems for a RISC-V kernel in C and assembly, covering process lifecycle and syscalls, interrupt-driven device drivers, persistent filesystem I/O, and thread scheduling.',
    tracks: ['embedded-systems', 'architecture'],
    stack: ['C', 'RISC-V ASM', 'QEMU', 'PLIC / UART', 'VirtIO', 'KTFS'],
    diagramType: 'ece391',
    keyMetric: { value: '4 subsystems', label: 'Owned end to end' },
    specs: [
      { label: 'Architecture', value: 'RISC-V (ECE 391 Fall 2026)' },
      { label: 'Process model', value: 'fork, exec, wait, ELF loader' },
      { label: 'Drivers & IRQ', value: 'PLIC, UART, VirtIO block / audio / GPU' },
      { label: 'Storage & IPC', value: 'KTFS, block cache, pipes, VFS' },
    ],
    highlights: [
      'Implemented process management and system call pathways including fork, exec, wait, and an ELF executable loader for user-space programs.',
      'Developed interrupt-driven device drivers interfacing with the PLIC, UART serial console, and VirtIO devices (block, audio, and GPU).',
      'Built filesystem and I/O layers spanning the KTFS disk layout, in-memory block caching, VFS dispatch, and inter-process pipes.',
      'Engineered kernel multithreading, cooperative/preemptive scheduling, context switching, and synchronization primitives (locks and condition variables).',
    ],
    architectureNotes: [
      'System calls cleanly trap from user mode into the kernel dispatcher, validating arguments before transferring control to process, VFS, or IPC handlers.',
      'The VirtIO block driver sits beneath a cached block interface so KTFS metadata and file reads minimize redundant disk transactions.',
      'Interrupt routing through the PLIC wakes blocked reader/writer threads on UART and I/O events via condition variables rather than busy waiting.',
    ],
    disclaimer:
      'Coursework repository is kept private per UIUC ECE 391 academic integrity policy.',
  },
  {
    slug: 'soc-display-controller',
    title: 'SoC Design & Hardware Display Controller',
    shortTitle: 'SoC Display Controller',
    tier: 'flagship',
    date: 'Mar 2026 – May 2026',
    subtitle: 'MicroBlaze SoC with custom AXI4-Lite peripherals and 60 Hz VGA/HDMI sprite engine.',
    summary:
      'Architected a complete FPGA System-on-Chip integrating a MicroBlaze soft processor, custom memory-mapped AXI4-Lite hardware peripherals, dual-port BRAM graphics rendering, and bare-metal C drivers.',
    tracks: ['rtl-fpga', 'embedded-systems'],
    stack: ['SystemVerilog', 'MicroBlaze', 'AXI4-Lite', 'Spartan-7', 'Vivado', 'Vitis C'],
    diagramType: 'soc-display',
    keyMetric: { value: '60 Hz', label: 'Synchronous video pipeline' },
    specs: [
      { label: 'Board / FPGA', value: 'RealDigital Urbana (Spartan-7)' },
      { label: 'Processor / Bus', value: 'MicroBlaze + AXI4-Lite' },
      { label: 'Video timing', value: '60 Hz VGA/HDMI sprite engine' },
      { label: 'Firmware', value: 'Bare-metal C in Vitis (SPI/UART)' },
    ],
    highlights: [
      'Integrated a MicroBlaze soft processor in Vivado IP Integrator with custom AXI4-Lite slave peripherals for deterministic memory-mapped register control.',
      'Designed a real-time VGA/HDMI display engine and sprite controller backed by dual-port BRAM and synchronous timing counters for stable 60 Hz output.',
      'Wrote embedded C drivers in Vitis managing SPI/UART communication and hardware register updates between application logic and FPGA fabric.',
    ],
    architectureNotes: [
      'Dual-port BRAM decouples software frame/sprite register updates from the pixel clock domain, preventing tearing during active scanout.',
      'AXI4-Lite slave registers expose clean control and status words so the C firmware can interact with the video engine without touching timing logic.',
    ],
  },
  {
    slug: 'breaid-board',
    title: 'BreAId-Board Logic Verification System',
    shortTitle: 'BreAId-Board',
    tier: 'flagship',
    date: 'Mar 2026',
    subtitle: 'Hardware-in-the-loop breadboard netlist verifier with STM32 firmware and 8×8 RGB LED matrix.',
    summary:
      'Automated diagnostic tool comparing exported Fritzing XML circuit netlists against physical breadboard continuity in real time, cutting serial payload overhead by 52.5% with an upper-triangle adjacency encoding.',
    award: '3rd Place — UIUC IEEE Bit by Bit Hackathon',
    tracks: ['embedded-systems', 'rtl-fpga'],
    stack: ['STM32', 'C', 'Python', 'UART', 'PySerial', 'CustomTkinter'],
    repoUrl: 'https://github.com/Madhav-Dwivedi/BreAId_Board',
    diagramType: 'breaid',
    keyMetric: { value: '52.5%', label: 'Serial payload reduction' },
    specs: [
      { label: 'Award', value: '3rd Place, IEEE Bit by Bit (Mar 2026)' },
      { label: 'Controller', value: 'STM32 (ARM Cortex-M) in C' },
      { label: 'Protocol', value: 'UART 115200 8-N-1, ready handshake' },
      { label: 'Compression', value: '190-bit upper-triangle matrix (20 pins)' },
    ],
    highlights: [
      'Compressed the symmetric 20×20 breadboard connectivity matrix into a 190-bit upper-triangle frame, cutting UART throughput overhead by 52.5%.',
      'Implemented interrupt-driven STM32 UART reception (115200 8-N-1) with bidirectional Ready-signal handshaking to prevent buffer overrun during continuous sweeps.',
      'Built a Python/CustomTkinter host app using XML ElementTree and PySerial to parse Fritzing netlists, preview the 2D matrix, and manage COM sync.',
      'Mapped pin-level pass/fail discrepancies directly onto an 8×8 RGB LED matrix (green for verified nets, red for mismatches) to remove manual probing.',
    ],
    architectureNotes: [
      'Because breadboard continuity is symmetric with a zero diagonal (self-continuity ignored), storing only the upper triangle reduces 400 bits to 190 bits per frame.',
      'Pin indices 0–9 map to Side A rows 1–10 and indices 10–19 map to Side B rows 1–10, allowing deterministic row-by-row continuity excitation on the STM32.',
    ],
  },
  {
    slug: 'audio-spatial-awareness',
    title: 'Audio Spatial Awareness FPGA System',
    shortTitle: 'Audio Spatial Awareness',
    tier: 'flagship',
    date: 'Feb 2026',
    subtitle: 'Four-microphone real-time TDOA sound localization pipeline on Spartan-7 FPGA.',
    summary:
      'Assistive real-time sound direction detector processing four electret microphone channels in parallel using fixed-point RTL DSP logic, CDC synchronization, and an 8×8 RGB directional display.',
    tracks: ['rtl-fpga', 'analog'],
    stack: ['SystemVerilog', 'Spartan-7', 'Fixed-Point DSP', 'CDC', 'Xilinx ILA'],
    diagramType: 'audio-tdoa',
    keyMetric: { value: '4-ch parallel', label: 'Fixed-point TDOA RTL' },
    specs: [
      { label: 'Platform', value: 'RealDigital Urbana (Spartan-7)' },
      { label: 'Input stage', value: '4× electret mics + analog front-end' },
      { label: 'Algorithm', value: 'Fixed-point TDOA localization' },
      { label: 'Debug / UI', value: 'Xilinx ILA + 8×8 RGB LED matrix' },
    ],
    highlights: [
      'Built a parallel SystemVerilog signal-processing pipeline interfacing with four electret microphones through a custom analog filtration and amplification front-end.',
      'Implemented fixed-point Time Difference of Arrival (TDOA) computation to estimate sound-source direction and render live cues onto an 8×8 RGB LED matrix.',
      'Handled Clock Domain Crossing (CDC) for high-speed serialized audio inputs and verified timing and glitch-free transitions using Xilinx ILA hardware-in-the-loop captures.',
    ],
    architectureNotes: [
      'Fixed-point arithmetic avoids expensive floating-point IP while keeping sample-rate latency predictable across all four parallel microphone paths.',
      'Synchronizer stages isolate external serialized audio transitions from the FPGA processing clock domain before TDOA correlation.',
    ],
  },
  {
    slug: 'slc3-microprocessor',
    title: '16-bit SLC-3 Microprocessor',
    shortTitle: 'SLC-3 Microprocessor',
    tier: 'flagship',
    date: 'Feb 2026',
    subtitle: 'Multi-cycle 16-bit microprocessor built from scratch in SystemVerilog.',
    summary:
      'Implemented the complete SLC-3 datapath, register file, centralized control FSM, and memory-mapped I/O on FPGA, verified cycle-by-cycle against the ISA using SystemVerilog testbenches.',
    tracks: ['rtl-fpga', 'architecture'],
    stack: ['SystemVerilog', 'Vivado Simulation', 'FSM Design', 'Spartan-7'],
    diagramType: 'slc3',
    keyMetric: { value: '16-bit', label: 'Multi-cycle ISA verified' },
    specs: [
      { label: 'Word width', value: '16-bit datapath, 8 GP registers' },
      { label: 'Control unit', value: 'Centralized multi-cycle FSM' },
      { label: 'I/O interface', value: 'Memory-mapped GPIO & hex displays' },
      { label: 'Verification', value: 'SystemVerilog waveform testbenches' },
    ],
    highlights: [
      'Designed the multi-cycle datapath, 8-register general-purpose file, ALU, bus multiplexer, and centralized FSM implementing the SLC-3 instruction set.',
      'Engineered memory-mapped I/O synchronization for switches, GPIO peripherals, and board-level hex displays.',
      'Validated instruction fetch, decode, execute, and branching behavior with pre-synthesis SystemVerilog testbenches in Vivado.',
    ],
  },
  {
    slug: 'spitefy',
    title: 'spitefy — Native Desktop Spotify Client',
    shortTitle: 'spitefy',
    tier: 'flagship',
    date: 'Personal Build',
    subtitle: 'Lightweight Windows desktop client without Electron, Chromium, or WebView2.',
    summary:
      'Personal desktop software project combining the Personal-tier Spotify Web API, Spotify Soloist streaming, local lossless playback, synced lyrics, and native Windows media controls.',
    tracks: ['software-ai'],
    stack: ['Spotify Web API', 'Windows SMTC', 'SQLite', 'Local Audio', 'Lyrics Sync'],
    repoUrl: 'https://github.com/Madhav-Dwivedi/spitefy',
    keyMetric: { value: 'No Electron', label: 'Native desktop build' },
    disclaimer:
      'Note: spitefy is a personal product build created primarily through AI-assisted iteration rather than hand-written systems code — included here for product design and desktop integration, not as a claim of Rust language proficiency.',
    specs: [
      { label: 'Platform', value: 'Windows 10/11 desktop (x64)' },
      { label: 'Audio sources', value: 'Spotify Soloist + FLAC/MP3/OGG/WAV' },
      { label: 'Integrations', value: 'SMTC, Discord RPC, ListenBrainz, Last.fm' },
      { label: 'UI details', value: 'Synced lyrics, 31 themes, Mica/Acrylic' },
    ],
    highlights: [
      'Combines remote Spotify Connect and Jam session control with local audio library scanning and playback without Electron or WebView2 overhead.',
      'Features syllable-, word-, and line-synced lyrics (LRCLib and NetEase TTML) with per-track timing offsets and cover-reactive accent tinting.',
      'Includes local playlist folders, Follow-based Release Radar, Radio Studio, Autoplay continuation, and generated mixes stored in SQLite.',
      'Integrates natively with Windows System Media Transport Controls (SMTC), system tray behavior, single-instance URI handling, and Discord Rich Presence.',
    ],
    screenshots: [
      {
        src: '/images/spitefy/home-dark.png',
        alt: 'spitefy Home view in dark mode with floating player',
        caption: 'Home view with floating player bar and dark theme',
      },
      {
        src: '/images/spitefy/now-playing.png',
        alt: 'spitefy Now Playing view with synced lyrics',
        caption: 'Now Playing stage with synchronized lyrics',
      },
      {
        src: '/images/spitefy/discover.png',
        alt: 'spitefy Discover Radio Studio and mixes view',
        caption: 'Discover Radio Studio and local Made For You mixes',
      },
      {
        src: '/images/spitefy/local-files.png',
        alt: 'spitefy Local Files audio library tab',
        caption: 'Local Files tab supporting FLAC, MP3, OGG, WAV, M4A, and AAC',
      },
    ],
  },
  // Secondary college-era projects
  {
    slug: 'there-talk',
    title: 'There-Talk Analog Bit-Crusher',
    shortTitle: 'There-Talk',
    tier: 'secondary',
    date: 'Jan 2025 – May 2025',
    subtitle: 'Theremin-inspired ultrasonic analog audio effect built with a PT2399 DSP IC.',
    summary:
      'Fully analog audio bit-crusher and delay experiment pairing an ultrasonic distance sensor with a PT2399 echo/DSP IC for variable frequency control and aux output.',
    tracks: ['analog'],
    stack: ['PT2399 DSP IC', 'Ultrasonic Sensor', 'Analog Circuits', 'Audio Output'],
    specs: [
      { label: 'Core IC', value: 'PT2399 echo/DSP processor' },
      { label: 'Control input', value: 'Ultrasonic distance sensor' },
      { label: 'Output', value: 'Standard 3.5 mm aux line out' },
    ],
    highlights: [
      'Designed an analog signal-processing circuit inspired by theremin proximity control using an ultrasonic sensor driving a PT2399 DSP IC.',
      'Implemented variable frequency modulation and analog conditioning routed to a standard auxiliary audio output.',
    ],
  },
  {
    slug: 'grocerywatch',
    title: 'GroceryWatch AI Inventory System',
    shortTitle: 'GroceryWatch',
    tier: 'secondary',
    date: 'Feb 2026',
    subtitle: 'Full-stack produce freshness and restocking app using PyTorch, React, and Supabase.',
    summary:
      'Inventory tracking application combining PyTorch computer vision to flag decaying produce with a real-time PostgreSQL/Supabase backend and Python REST API.',
    tracks: ['software-ai'],
    stack: ['PyTorch', 'React', 'Supabase', 'PostgreSQL', 'Python REST API'],
    specs: [
      { label: 'CV model', value: 'PyTorch produce condition detection' },
      { label: 'Database', value: 'Supabase PostgreSQL with live listeners' },
      { label: 'Frontend', value: 'React web dashboard' },
    ],
    highlights: [
      'Integrated PyTorch computer vision inference to detect decaying produce and trigger restocking workflows.',
      'Designed a PostgreSQL schema on Supabase with real-time listeners keeping the React UI synchronized.',
      'Built Python REST endpoints for restocking triggers, notifications, and dynamic per-item threshold updates.',
    ],
  },
  {
    slug: 'the-eye',
    title: 'TheEye AI Exoplanet Detector',
    shortTitle: 'TheEye',
    tier: 'secondary',
    date: 'Oct 2025',
    subtitle: 'NASA Space Apps Challenge ML pipeline and web interface for photometric transit detection.',
    summary:
      'Collaborative exoplanet candidate classifier built on NASA transit light-curve data with NumPy/Pandas preprocessing, Random Forest & SVM models, and a custom web UI (inspiration for this site’s indigo-and-gold palette).',
    tracks: ['software-ai'],
    stack: ['Python', 'NumPy', 'Pandas', 'Scikit-learn', 'React / Tailwind'],
    repoUrl: 'https://github.com/RihzyStudent/TheEye',
    specs: [
      { label: 'Event', value: 'NASA Space Apps Challenge (Oct 2025)' },
      { label: 'Models', value: 'Random Forest & SVM classifiers' },
      { label: 'Data pipeline', value: 'Light-curve noise filtering & folding' },
    ],
    highlights: [
      'Built a preprocessing pipeline in NumPy and Pandas to filter instrumental noise and fold stellar light curves to boost transit signal-to-noise ratio.',
      'Developed the web frontend and integrated it with Random Forest and SVM models to distinguish planetary transits from eclipsing binaries.',
      'Designed the deep-indigo, violet, and gold visual language that directly inspired this portfolio site.',
    ],
  },
];

export const FLAGSHIP_PROJECTS = PROJECTS.filter((p) => p.tier === 'flagship');
export const SECONDARY_PROJECTS = PROJECTS.filter((p) => p.tier === 'secondary');
export const PROJECT_BY_SLUG = Object.fromEntries(PROJECTS.map((p) => [p.slug, p]));
