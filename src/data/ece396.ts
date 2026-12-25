export type ArchId =
  | 'big_core_opt'
  | 'het_2hpu_opt'
  | 'het_2hpu_fast'
  | 'het_3hpu'
  | 'het_2hpu_vpu'
  | 'hls_opt';

export type WorkloadId = 'gemm' | 'gemv' | 'cg' | 'dot' | 'axpy';

export type EfficiencyMetric = 'throughput' | 'power' | 'area' | 'dsp';

export interface ArchitecturePPA {
  id: ArchId;
  shortLabel: string;
  designName: string;
  topology: string;
  luts: number;
  lutPct: number;
  logicLuts: number;
  memLuts: number;
  regs: number;
  regPct: number;
  bram36: number;
  bramPct: number;
  dsp48: number;
  dspPct: number;
  tClkNs: number;
  wnsNs: number;
  whsNs: number;
  fmaxMhz: number;
  powerW: number;
  dynPowerW: number;
  staticPowerW: number;
  tempC: number;
  note: string;
}

export interface WorkloadData {
  id: WorkloadId;
  label: string;
  shortLabel: string;
  maxSizeLabel: string;
  sizeAxisLabel: string;
  summary: string;
  winnerId: ArchId;
  sizes: number[];
  series: Record<ArchId, number[]>;
  maxThroughput: Record<ArchId, number>;
  maxCycles: Record<ArchId, number>;
}

export const ECE396_META = {
  title: 'Big Core, Little Cores, or HLS Blocks',
  subtitle: 'Comparative PPA Study for Linear Algebra on a Spartan-7 FPGA',
  course: 'ECE 396 Independent Study — Fall 2026',
  authors: 'Dhruv Behl, Madhav Dwivedi',
  advisor: 'Prof. Zuofu Cheng',
  institution: 'UIUC Department of Electrical & Computer Engineering',
  board: 'RealDigital Urbana (AMD Spartan-7 xc7s50csga324-1)',
  resources: '32,600 LUT6 · 120 DSP48E1 · 75 BRAM36 · 128 MB DDR3L',
  tools: 'AMD Vivado & Vitis 2025.2 · Python 3.10+ (NumPy, PySerial, pytest)',
  repoUrl: 'https://github.com/Madhav-Dwivedi/ece396_fa26',
  verification: '6/6 routed designs closed timing (0 failing endpoints) · 9/9 sweeps · 31/31 FP64 golden validated',
  headlineStats: [
    { value: '863.07', unit: 'MFLOP/s', label: 'Peak GEMM throughput (het_2hpu_vpu)' },
    { value: '38.3×', unit: 'speedup', label: 'vs. optimized single MicroBlaze-V' },
    { value: '695.5', unit: 'MF/s/W', label: 'Peak energy efficiency on GEMM 256³' },
    { value: '0', unit: 'violations', label: 'Failing timing endpoints (6/6 builds)' },
  ],
} as const;

export const ARCHITECTURES: ArchitecturePPA[] = [
  {
    id: 'big_core_opt',
    shortLabel: 'big_core_opt',
    designName: 'single_core',
    topology: '1× MicroBlaze-V (RV32IMF, FPU, BTC), 64 KB LMB, 32 KB I/D-cache',
    luts: 19048,
    lutPct: 58.43,
    logicLuts: 16866,
    memLuts: 2182,
    regs: 16902,
    regPct: 25.92,
    bram36: 30,
    bramPct: 40.0,
    dsp48: 6,
    dspPct: 5.0,
    tClkNs: 10.0,
    wnsNs: 0.022,
    whsNs: 0.024,
    fmaxMhz: 100.22,
    powerW: 1.098,
    dynPowerW: 1.021,
    staticPowerW: 0.077,
    tempC: 30.4,
    note: 'Lowest area and power baseline; stalls on streaming DDR3L cacheline misses.',
  },
  {
    id: 'het_2hpu_opt',
    shortLabel: 'het_2hpu_opt',
    designName: 'het',
    topology: '1 Orchestrator + 2× HPU (RV32IMF), 32 KB scratchpad, AXI CDMA',
    luts: 27541,
    lutPct: 84.48,
    logicLuts: 24911,
    memLuts: 2630,
    regs: 24084,
    regPct: 36.94,
    bram36: 40,
    bramPct: 53.33,
    dsp48: 16,
    dspPct: 13.33,
    tClkNs: 10.0,
    wnsNs: 0.008,
    whsNs: 0.002,
    fmaxMhz: 100.08,
    powerW: 1.179,
    dynPowerW: 1.101,
    staticPowerW: 0.078,
    tempC: 30.8,
    note: 'Initial 2-worker cluster with wide interconnects and full FPU orchestrator.',
  },
  {
    id: 'het_2hpu_fast',
    shortLabel: 'het_2hpu_fast',
    designName: 'het_2hpu_fast',
    topology: 'RV32IMC orch + 2× lean RV32IMFC HPU, stripped AXI, 105.26 MHz',
    luts: 23137,
    lutPct: 70.97,
    logicLuts: 21540,
    memLuts: 1597,
    regs: 20322,
    regPct: 31.17,
    bram36: 40,
    bramPct: 53.33,
    dsp48: 16,
    dspPct: 13.33,
    tClkNs: 9.5,
    wnsNs: 0.045,
    whsNs: 0.023,
    fmaxMhz: 105.764,
    powerW: 1.144,
    dynPowerW: 1.067,
    staticPowerW: 0.078,
    tempC: 30.7,
    note: 'Interconnect trimming saved 4,404 LUTs (-13.5 pp) and enabled 105.263 MHz closure.',
  },
  {
    id: 'het_3hpu',
    shortLabel: 'het_3hpu',
    designName: 'het_3hpu',
    topology: 'RV32IM orch + 3× lean RV32IMFC HPU, per-HPU CDMA & dual-port BRAM',
    luts: 29268,
    lutPct: 89.78,
    logicLuts: 27405,
    memLuts: 1863,
    regs: 22777,
    regPct: 34.93,
    bram36: 52,
    bramPct: 69.33,
    dsp48: 22,
    dspPct: 18.33,
    tClkNs: 10.0,
    wnsNs: 0.019,
    whsNs: 0.012,
    fmaxMhz: 100.19,
    powerW: 1.2,
    dynPowerW: 1.122,
    staticPowerW: 0.078,
    tempC: 30.9,
    note: 'Reaches 99.6% occupied slices on xc7s50 for ~1.45×–1.50× gain over 2 cores.',
  },
  {
    id: 'het_2hpu_vpu',
    shortLabel: 'het_2hpu_vpu',
    designName: 'het_2hpu_vpu',
    topology: 'RV32IMC orch + 2× integer HPU + 2× 4-lane FP32 HLS hpu_vpu',
    luts: 27851,
    lutPct: 85.43,
    logicLuts: 26108,
    memLuts: 1743,
    regs: 29431,
    regPct: 45.14,
    bram36: 56,
    bramPct: 74.67,
    dsp48: 54,
    dspPct: 45.0,
    tClkNs: 10.0,
    wnsNs: 0.123,
    whsNs: 0.05,
    fmaxMhz: 101.245,
    powerW: 1.241,
    dynPowerW: 1.162,
    staticPowerW: 0.079,
    tempC: 31.1,
    note: '8 parallel FP32 MACs from dual-port scratchpads; leads GEMM, GEMV, CG, and efficiency.',
  },
  {
    id: 'hls_opt',
    shortLabel: 'hls_opt',
    designName: 'hls',
    topology: 'Minimal RV32IM host + unified Vitis HLS blas_accel (dual AXI4)',
    luts: 24274,
    lutPct: 74.46,
    logicLuts: 22832,
    memLuts: 1442,
    regs: 28697,
    regPct: 44.01,
    bram36: 48,
    bramPct: 64.0,
    dsp48: 92,
    dspPct: 76.67,
    tClkNs: 10.0,
    wnsNs: 0.018,
    whsNs: 0.02,
    fmaxMhz: 100.18,
    powerW: 1.342,
    dynPowerW: 1.263,
    staticPowerW: 0.079,
    tempC: 31.6,
    note: 'Zero CDMA copy hop and lowest dispatch latency; leads streaming DOT/AXPY and small N.',
  },
];

export const ARCH_BY_ID: Record<ArchId, ArchitecturePPA> = Object.fromEntries(
  ARCHITECTURES.map((a) => [a.id, a])
) as Record<ArchId, ArchitecturePPA>;

export const WORKLOADS: WorkloadData[] = [
  {
    id: 'gemm',
    label: 'GEMM (256 × 256)',
    shortLabel: 'GEMM',
    maxSizeLabel: '256×256',
    sizeAxisLabel: 'Matrix dimension M = N = K',
    winnerId: 'het_2hpu_vpu',
    summary:
      'High O(N) arithmetic intensity amortizes CDMA transfers. Two 4-lane FP32 VPUs fed by dedicated 32 KB scratchpads deliver 863.07 MFLOP/s — 11.36× het_3hpu and 1.75× unified hls_opt while cutting DSPs by 41.3%.',
    sizes: [16, 32, 64, 128, 256],
    series: {
      big_core_opt: [18.01, 21.89, 23.03, 23.51, 22.52],
      het_2hpu_opt: [46.12, 53.07, 51.87, 51.95, 51.96],
      het_2hpu_fast: [48.32, 58.71, 57.92, 58.05, 58.06],
      het_3hpu: [48.66, 64.64, 72.55, 73.42, 75.97],
      het_2hpu_vpu: [131.46, 453.55, 570.42, 741.9, 863.07],
      hls_opt: [144.11, 359.2, 426.92, 468.72, 492.72],
    },
    maxThroughput: {
      big_core_opt: 22.52,
      het_2hpu_opt: 51.96,
      het_2hpu_fast: 58.06,
      het_3hpu: 75.97,
      het_2hpu_vpu: 863.07,
      hls_opt: 492.72,
    },
    maxCycles: {
      big_core_opt: 149556985,
      het_2hpu_opt: 64827532,
      het_2hpu_fast: 61073532,
      het_3hpu: 44342186,
      het_2hpu_vpu: 3902986,
      hls_opt: 6836675,
    },
  },
  {
    id: 'gemv',
    label: 'GEMV (512 × 512)',
    shortLabel: 'GEMV',
    maxSizeLabel: '512×512',
    sizeAxisLabel: 'Matrix dimension M = K',
    winnerId: 'het_2hpu_vpu',
    summary:
      'het_2hpu_vpu overtakes hls_opt past N = 128 as row tiles fill the 32 KB scratchpads, reaching 194.55 MFLOP/s (1.24× hls_opt). Meanwhile big_core_opt peaks at N = 128 before spilling its 32 KB data cache.',
    sizes: [16, 32, 64, 128, 256, 512],
    series: {
      big_core_opt: [6.5, 8.48, 10.01, 10.55, 10.08, 8.91],
      het_2hpu_opt: [11.75, 23.47, 34.6, 41.53, 45.07, 46.8],
      het_2hpu_fast: [10.98, 23.31, 36.42, 45.41, 50.29, 52.76],
      het_3hpu: [9.72, 24.98, 44.15, 58.93, 66.06, 69.69],
      het_2hpu_vpu: [8.68, 22.16, 48.88, 92.83, 154.84, 194.55],
      hls_opt: [18.33, 35.12, 60.67, 94.18, 128.23, 156.61],
    },
    maxThroughput: {
      big_core_opt: 8.91,
      het_2hpu_opt: 46.8,
      het_2hpu_fast: 52.76,
      het_3hpu: 69.69,
      het_2hpu_vpu: 194.55,
      hls_opt: 156.61,
    },
    maxCycles: {
      big_core_opt: 5893679,
      het_2hpu_opt: 1122478,
      het_2hpu_fast: 1047968,
      het_3hpu: 753821,
      het_2hpu_vpu: 270010,
      hls_opt: 335433,
    },
  },
  {
    id: 'cg',
    label: 'Conjugate Gradient (512 × 512)',
    shortLabel: 'CG',
    maxSizeLabel: '512×512 (5 iters)',
    sizeAxisLabel: 'SPD matrix dimension N',
    winnerId: 'het_2hpu_vpu',
    summary:
      'On the 5-iteration iterative SPD solver, scratchpad-coupled VPUs achieve 186.37 MFLOP/s (1.20× hls_opt, 20.75× big_core_opt). big_core_opt drops sharply past N = 64 due to D-cache thrashing.',
    sizes: [16, 32, 64, 128, 256, 512],
    series: {
      big_core_opt: [10.01, 12.46, 15.38, 10.81, 10.19, 8.98],
      het_2hpu_opt: [5.64, 14.16, 27.05, 37.88, 43.68, 46.29],
      het_2hpu_fast: [5.33, 13.86, 27.84, 40.88, 48.45, 52.02],
      het_3hpu: [4.38, 12.79, 29.91, 50.07, 62.42, 68.3],
      het_2hpu_vpu: [4.45, 12.91, 34.01, 75.95, 140.95, 186.37],
      hls_opt: [22.8, 38.66, 63.12, 94.89, 128.32, 155.9],
    },
    maxThroughput: {
      big_core_opt: 8.98,
      het_2hpu_opt: 46.29,
      het_2hpu_fast: 52.02,
      het_3hpu: 68.3,
      het_2hpu_vpu: 186.37,
      hls_opt: 155.9,
    },
    maxCycles: {
      big_core_opt: 29469452,
      het_2hpu_opt: 5718793,
      het_2hpu_fast: 5355860,
      het_3hpu: 3875588,
      het_2hpu_vpu: 1420329,
      hls_opt: 1697920,
    },
  },
  {
    id: 'dot',
    label: 'DOT (N = 65,536)',
    shortLabel: 'DOT',
    maxSizeLabel: 'N = 65,536',
    sizeAxisLabel: 'Vector length N',
    winnerId: 'hls_opt',
    summary:
      'Strictly memory-bandwidth bound. hls_opt streams x and y directly over dual 32-bit AXI4 masters to DDR3L without a CDMA copy hop, hitting 198.55 MFLOP/s (2.06× het_2hpu_vpu, 111.12× big_core_opt).',
    sizes: [16, 64, 256, 1024, 4096, 16384, 65536],
    series: {
      big_core_opt: [1.63, 1.75, 1.78, 1.79, 1.79, 1.79, 1.79],
      het_2hpu_opt: [1.06, 4.07, 12.33, 23.82, 33.24, 38.0, 39.39],
      het_2hpu_fast: [1.0, 3.83, 11.96, 24.12, 34.71, 41.68, 45.65],
      het_3hpu: [0.74, 2.91, 9.92, 23.21, 36.46, 48.98, 57.77],
      het_2hpu_vpu: [0.83, 3.38, 12.32, 34.6, 64.9, 87.78, 96.36],
      hls_opt: [6.28, 22.52, 69.15, 135.65, 178.49, 194.19, 198.55],
    },
    maxThroughput: {
      big_core_opt: 1.79,
      het_2hpu_opt: 39.39,
      het_2hpu_fast: 45.65,
      het_3hpu: 57.77,
      het_2hpu_vpu: 96.36,
      hls_opt: 198.55,
    },
    maxCycles: {
      big_core_opt: 7335213,
      het_2hpu_opt: 332725,
      het_2hpu_fast: 302262,
      het_3hpu: 226880,
      het_2hpu_vpu: 136028,
      hls_opt: 66014,
    },
  },
  {
    id: 'axpy',
    label: 'AXPY (N = 65,536)',
    shortLabel: 'AXPY',
    maxSizeLabel: 'N = 65,536',
    sizeAxisLabel: 'Vector length N',
    winnerId: 'hls_opt',
    summary:
      'Low arithmetic intensity (1–2 FLOPs per element) favors direct AXI4 DDR3L streaming. hls_opt hits 82.85 MFLOP/s (1.52× het_2hpu_vpu, 50.57× big_core_opt) with minimal MMIO dispatch overhead.',
    sizes: [16, 64, 256, 1024, 4096, 16384, 65536],
    series: {
      big_core_opt: [1.57, 1.64, 1.65, 1.64, 1.66, 1.65, 1.64],
      het_2hpu_opt: [1.32, 4.53, 11.79, 18.35, 21.38, 22.25, 22.48],
      het_2hpu_fast: [1.2, 4.23, 11.3, 18.11, 21.27, 22.54, 23.83],
      het_3hpu: [0.86, 3.21, 9.9, 19.34, 25.61, 29.76, 31.77],
      het_2hpu_vpu: [1.08, 4.11, 13.85, 30.9, 42.94, 48.67, 54.6],
      hls_opt: [7.55, 21.37, 52.03, 74.91, 80.68, 82.41, 82.85],
    },
    maxThroughput: {
      big_core_opt: 1.64,
      het_2hpu_opt: 22.48,
      het_2hpu_fast: 23.83,
      het_3hpu: 31.77,
      het_2hpu_vpu: 54.6,
      hls_opt: 82.85,
    },
    maxCycles: {
      big_core_opt: 8000606,
      het_2hpu_opt: 583095,
      het_2hpu_fast: 578924,
      het_3hpu: 412537,
      het_2hpu_vpu: 240068,
      hls_opt: 158204,
    },
  },
];

export const KEY_FINDINGS = [
  {
    title: 'Vector coprocessors beat core scaling',
    body: 'Scaling from 2 to 3 scalar FPU workers (het_3hpu) pushes the Spartan-7 to 99.6% occupied slices for a 1.45×–1.50× speedup. Pairing 2 integer RV32IMC controllers with 4-lane FP32 HLS VPUs (het_2hpu_vpu) uses fewer LUTs (27,851 vs. 29,268) and delivers 11.36× higher GEMM throughput.',
  },
  {
    title: 'Arithmetic intensity picks the winner',
    body: 'hls_opt dominates streaming BLAS-1 (dot: 198.55 MF/s, axpy: 82.85 MF/s) and small N via direct dual-AXI4 DDR3L access and near-zero dispatch latency. Past N = 128–256 on BLAS-2/3 and CG, het_2hpu_vpu overtakes it with 8 concurrent FP32 MACs from local dual-port BRAMs.',
  },
  {
    title: 'Physical closure required MIG FSM tuning',
    body: 'Under heavy routing congestion on het_2hpu_vpu, default OOC synthesis of mig_7series_0 hit a -0.276 ns setup violation on the 166.67 MHz DDR domain. Switching to one-hot FSM extraction, PerformanceOptimized synthesis, and AggressiveExplore post-route closed all clocks with WNS = +0.123 ns.',
  },
  {
    title: 'Cache capacity rollover vs. scratchpad determinism',
    body: 'big_core_opt peaks at GEMV N = 128 (10.55 MF/s) and CG N = 64 (15.38 MF/s) before spilling its 32 KB D-cache. Explicit CDMA-managed 32 KB scratchpads eliminate unpredictable cacheline stalls across large working sets.',
  },
] as const;

export const SELECTION_GUIDELINES = [
  {
    arch: 'big_core_opt',
    when: 'Minimal area (58.4% LUT, 5% DSP, 1.098 W) and general-purpose control code under 25 MFLOP/s.',
  },
  {
    arch: 'het_2hpu_fast',
    when: 'All-RISC-V cluster with zero custom HLS IP: 105.26 MHz closure and -18.8 pp less LUT area than het_3hpu.',
  },
  {
    arch: 'hls_opt',
    when: 'Streaming BLAS-1 (DOT, AXPY) or very small problems (N ≤ 64) sensitive to dispatch latency.',
  },
  {
    arch: 'het_2hpu_vpu',
    when: 'Best overall compute and efficiency (695.5 MF/s/W, 15.98 MF/s/DSP) for GEMV, GEMM, and iterative solvers.',
  },
] as const;

export function getMetricValue(
  workload: WorkloadData,
  arch: ArchitecturePPA,
  metric: EfficiencyMetric
): number {
  const mf = workload.maxThroughput[arch.id];
  switch (metric) {
    case 'throughput':
      return mf;
    case 'power':
      return mf / arch.powerW;
    case 'area':
      return mf / (arch.luts / 1000);
    case 'dsp':
      return mf / arch.dsp48;
  }
}

export function getMetricMeta(metric: EfficiencyMetric): { label: string; unit: string; short: string } {
  switch (metric) {
    case 'throughput':
      return { label: 'Throughput', unit: 'MFLOP/s', short: 'MF/s' };
    case 'power':
      return { label: 'Energy efficiency', unit: 'MFLOP/s/W', short: 'MF/s/W' };
    case 'area':
      return { label: 'Area efficiency', unit: 'MFLOP/s/kLUT', short: 'MF/s/kLUT' };
    case 'dsp':
      return { label: 'DSP efficiency', unit: 'MFLOP/s/DSP', short: 'MF/s/DSP' };
  }
}
