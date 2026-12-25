import { useMemo, useState } from 'react';
import {
  ARCHITECTURES,
  WORKLOADS,
  getMetricMeta,
  getMetricValue,
  type ArchId,
  type EfficiencyMetric,
  type WorkloadId,
} from '../data/ece396';

const METRIC_OPTIONS: { id: EfficiencyMetric; label: string }[] = [
  { id: 'throughput', label: 'Throughput' },
  { id: 'power', label: 'MF/s/W' },
  { id: 'area', label: 'MF/s/kLUT' },
  { id: 'dsp', label: 'MF/s/DSP' },
];

type TopoTab = 'single' | 'cluster' | 'vpu' | 'hls';

const TOPO_TABS: { id: TopoTab; label: string; arch: ArchId; caption: string }[] = [
  {
    id: 'single',
    label: 'big_core_opt',
    arch: 'big_core_opt',
    caption: 'Single MicroBlaze-V (RV32IMF) with FPU, BTC, 64 KB LMB, and 32 KB I/D-cache backed by DDR3L.',
  },
  {
    id: 'cluster',
    label: 'het_2hpu_fast / 3hpu',
    arch: 'het_2hpu_fast',
    caption: 'Orchestrator + 2 or 3 lean scalar FP32 worker HPUs connected via AXI Mailbox and per-HPU AXI CDMA.',
  },
  {
    id: 'vpu',
    label: 'het_2hpu_vpu',
    arch: 'het_2hpu_vpu',
    caption: '2 integer control HPUs paired with 4-lane FP32 HLS vector units fed directly from 32 KB dual-port scratchpads.',
  },
  {
    id: 'hls',
    label: 'hls_opt',
    arch: 'hls_opt',
    caption: 'Minimal RV32IM host dispatching a unified Vitis HLS BLAS/CG IP streaming directly over dual AXI4 masters.',
  },
];

const SERIES_STROKE: Record<ArchId, string> = {
  het_2hpu_vpu: '#C98E0E',
  hls_opt: '#5B43B8',
  het_3hpu: '#6C6384',
  het_2hpu_fast: '#8E86A3',
  het_2hpu_opt: '#B2ABC4',
  big_core_opt: '#CFC9DE',
};

function formatVal(v: number): string {
  if (v >= 100) return v.toFixed(1);
  return v.toFixed(2);
}

export default function ResearchExplorer() {
  const [workloadId, setWorkloadId] = useState<WorkloadId>('gemm');
  const [metric, setMetric] = useState<EfficiencyMetric>('throughput');
  const [topoTab, setTopoTab] = useState<TopoTab>('vpu');
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const workload = useMemo(
    () => WORKLOADS.find((w) => w.id === workloadId) ?? WORKLOADS[0],
    [workloadId]
  );

  const metricMeta = getMetricMeta(metric);

  const ranked = useMemo(() => {
    const rows = ARCHITECTURES.map((arch) => ({
      arch,
      value: getMetricValue(workload, arch, metric),
      cycles: workload.maxCycles[arch.id],
    }));
    rows.sort((a, b) => b.value - a.value);
    return rows;
  }, [workload, metric]);

  const maxBar = ranked[0]?.value ?? 1;
  const winner = ranked[0];
  const activeTopo = TOPO_TABS.find((t) => t.id === topoTab) ?? TOPO_TABS[2];

  // Primary scaling chart dimensions (wider + taller hero chart)
  const chartW = 680;
  const chartH = 304;
  const padL = 52;
  const padR = 20;
  const padT = 20;
  const padB = 40;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;

  const yMaxRaw = useMemo(() => {
    let m = 0;
    for (const a of ARCHITECTURES) {
      for (const v of workload.series[a.id]) {
        if (v > m) m = v;
      }
    }
    return m;
  }, [workload]);

  const yMax = useMemo(() => {
    if (yMaxRaw <= 100) return Math.ceil(yMaxRaw / 20) * 20;
    if (yMaxRaw <= 250) return Math.ceil(yMaxRaw / 50) * 50;
    return Math.ceil(yMaxRaw / 200) * 200;
  }, [yMaxRaw]);

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => Math.round(yMax * t));

  const xPos = (i: number) =>
    workload.sizes.length === 1
      ? padL + plotW / 2
      : padL + (i / (workload.sizes.length - 1)) * plotW;

  const yPos = (v: number) => padT + plotH - (v / yMax) * plotH;

  const activeHoverIdx =
    hoverIdx !== null && hoverIdx < workload.sizes.length
      ? hoverIdx
      : workload.sizes.length - 1;

  return (
    <div className="space-y-8">
      {/* Segmented Controls Bar */}
      <div className="ds-card p-5 space-y-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <div className="font-mono text-xs text-[var(--text-muted)]">Workload</div>
            <div className="ds-segmented" role="tablist" aria-label="Select workload">
              {WORKLOADS.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  role="tab"
                  aria-selected={w.id === workloadId}
                  onClick={() => {
                    setWorkloadId(w.id);
                    setHoverIdx(null);
                  }}
                  className="ds-segmented-btn font-mono"
                >
                  {w.shortLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="font-mono text-xs text-[var(--text-muted)]">Metric</div>
            <div className="ds-segmented" role="tablist" aria-label="Select metric">
              {METRIC_OPTIONS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={m.id === metric}
                  onClick={() => setMetric(m.id)}
                  className="ds-segmented-btn"
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="border-t border-[var(--border)] pt-4 text-sm text-[var(--text-secondary)] leading-relaxed">
          <span className="font-mono text-xs text-[var(--accent)] font-medium mr-2">
            {workload.label}
          </span>
          {workload.summary}
        </p>
      </div>

      {/* Asymmetric Chart Hierarchy: 7-col primary scaling chart + 5-col ranked list */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Main Scaling Chart */}
        <div className="ds-card p-6 lg:col-span-7 flex flex-col">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h2 className="font-display text-lg font-medium text-[var(--text)]">
                Problem-size scaling
              </h2>
              <p className="text-xs text-[var(--text-muted)] mt-1 font-mono">
                {workload.sizeAxisLabel} · MFLOP/s
              </p>
            </div>
            <div className="font-mono text-xs text-[var(--text-secondary)] tabular-nums shrink-0 bg-[var(--surface-subtle)] px-2 py-1 rounded-md">
              N = {workload.sizes[activeHoverIdx].toLocaleString()}
            </div>
          </div>

          <div className="w-full overflow-x-auto flex-1">
            <svg
              viewBox={`0 0 ${chartW} ${chartH}`}
              className="w-full h-auto min-w-[360px]"
              role="img"
              aria-label={`Scaling throughput chart for ${workload.label}`}
            >
              {yTicks.map((tick) => {
                const y = yPos(tick);
                return (
                  <g key={tick}>
                    <line
                      x1={padL}
                      y1={y}
                      x2={chartW - padR}
                      y2={y}
                      stroke="var(--chart-grid)"
                      strokeWidth="1"
                    />
                    <text
                      x={padL - 10}
                      y={y + 3.5}
                      textAnchor="end"
                      fill="#6C6384"
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="11"
                    >
                      {tick}
                    </text>
                  </g>
                );
              })}

              {/* Vertical guide line */}
              <line
                x1={xPos(activeHoverIdx)}
                y1={padT}
                x2={xPos(activeHoverIdx)}
                y2={padT + plotH}
                stroke="rgba(166, 114, 0, 0.45)"
                strokeWidth="1"
                strokeDasharray="3 3"
              />

              {/* Series polylines (draw secondary first, leader on top) */}
              {([...ARCHITECTURES].sort((a, b) =>
                a.id === workload.winnerId ? 1 : b.id === workload.winnerId ? -1 : 0
              )).map((arch) => {
                const pts = workload.series[arch.id]
                  .map((v, i) => `${xPos(i)},${yPos(v)}`)
                  .join(' ');
                const isLead = arch.id === workload.winnerId;
                const isTopTwo = arch.id === 'het_2hpu_vpu' || arch.id === 'hls_opt';
                return (
                  <polyline
                    key={arch.id}
                    points={pts}
                    fill="none"
                    stroke={SERIES_STROKE[arch.id]}
                    strokeWidth={isLead ? 2.5 : isTopTwo ? 2 : 1.4}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                );
              })}

              {/* Active dots */}
              {ARCHITECTURES.map((arch) => {
                const v = workload.series[arch.id][activeHoverIdx];
                return (
                  <circle
                    key={arch.id}
                    cx={xPos(activeHoverIdx)}
                    cy={yPos(v)}
                    r={arch.id === workload.winnerId ? 4.5 : 3}
                    fill={SERIES_STROKE[arch.id]}
                    stroke="#FFFFFF"
                    strokeWidth="1.2"
                  />
                );
              })}

              {/* X labels */}
              {workload.sizes.map((size, i) => (
                <text
                  key={size}
                  x={xPos(i)}
                  y={chartH - 12}
                  textAnchor="middle"
                  fill={i === activeHoverIdx ? '#1B1330' : '#6C6384'}
                  fontWeight={i === activeHoverIdx ? '500' : '400'}
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="11"
                >
                  {size >= 1024 ? `${size / 1024}K` : size}
                </text>
              ))}

              {/* Hover bands */}
              {workload.sizes.map((size, i) => {
                const bandW = plotW / workload.sizes.length;
                return (
                  <rect
                    key={size}
                    x={xPos(i) - bandW / 2}
                    y={padT}
                    width={bandW}
                    height={plotH + 24}
                    fill="transparent"
                    style={{ cursor: 'crosshair' }}
                    onMouseEnter={() => setHoverIdx(i)}
                    onFocus={() => setHoverIdx(i)}
                    onClick={() => setHoverIdx(i)}
                  />
                );
              })}
            </svg>
          </div>

          <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2 border-t border-[var(--border)] pt-4 text-xs tabular-nums">
            {(['het_2hpu_vpu', 'hls_opt', 'het_3hpu', 'het_2hpu_fast', 'het_2hpu_opt', 'big_core_opt'] as ArchId[]).map((id) => (
              <div key={id} className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 min-w-0">
                  <span
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{ backgroundColor: SERIES_STROKE[id] }}
                  />
                  <span className="font-mono text-[11px] text-[var(--text-secondary)] truncate">
                    {id}
                  </span>
                </span>
                <span className="font-mono text-[11px] text-[var(--text)]">
                  {workload.series[id][activeHoverIdx].toFixed(1)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Ranked List with thin transform-animated bars */}
        <div className="ds-card p-6 lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h2 className="font-display text-lg font-medium text-[var(--text)]">
                  {metricMeta.label}
                </h2>
                <p className="text-xs text-[var(--text-muted)] mt-1 font-mono">
                  {workload.maxSizeLabel} · {metricMeta.unit}
                </p>
              </div>
              {winner && (
                <div className="text-right shrink-0">
                  <div className="font-mono text-2xl leading-none font-medium text-[var(--accent)] tabular-nums">
                    {formatVal(winner.value)}
                  </div>
                  <div className="text-[11px] font-mono text-[var(--text-muted)] mt-1">
                    {winner.arch.shortLabel}
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-4">
              {ranked.map((row, idx) => {
                const ratio = Math.max(0.02, row.value / maxBar);
                const isWinner = idx === 0;
                return (
                  <div key={row.arch.id} className="space-y-2">
                    <div className="flex items-baseline justify-between gap-2 text-xs">
                      <span
                        className={`font-mono ${
                          isWinner ? 'text-[var(--text)] font-medium' : 'text-[var(--text-secondary)]'
                        }`}
                      >
                        {row.arch.shortLabel}
                      </span>
                      <div className="flex items-baseline gap-3 tabular-nums">
                        <span className="font-mono text-[11px] text-[var(--text-muted)]">
                          {(row.cycles / 1_000_000).toFixed(2)}M cyc
                        </span>
                        <span
                          className={`font-mono min-w-[56px] text-right ${
                            isWinner ? 'text-[var(--accent)] font-medium' : 'text-[var(--text)]'
                          }`}
                        >
                          {formatVal(row.value)}
                        </span>
                      </div>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[var(--surface-subtle)] overflow-hidden">
                      <div
                        className="h-full w-full rounded-full origin-left transition-transform duration-300 ease-out"
                        style={{
                          transform: `scaleX(${ratio})`,
                          backgroundColor: isWinner
                            ? '#C98E0E'
                            : idx === 1
                            ? '#5B43B8'
                            : '#CFC8E2',
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 border-t border-[var(--border)] pt-4 flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>Higher is better</span>
            <span className="font-mono">FP64 validated</span>
          </div>
        </div>
      </div>

      {/* Architecture Topology Switcher */}
      <div className="ds-card overflow-hidden">
        <div className="flex flex-col gap-4 border-b border-[var(--border)] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-lg font-medium text-[var(--text)]">
              Architecture topologies
            </h2>
            <p className="text-xs text-[var(--text-muted)] mt-1">
              Memory hierarchy and compute coupling across the four paradigms
            </p>
          </div>
          <div className="ds-segmented" role="tablist" aria-label="Select architecture topology">
            {TOPO_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={topoTab === t.id}
                onClick={() => setTopoTab(t.id)}
                className="ds-segmented-btn font-mono text-xs"
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6 bg-[#FAF8F4]">
          {topoTab === 'single' && (
            <svg viewBox="0 0 680 140" className="w-full h-auto" role="img" aria-label="big_core_opt topology">
              <rect x="40" y="28" width="210" height="84" rx="8" fill="#EAE3F5" stroke="#5B43B8" strokeWidth="1.2" />
              <text x="145" y="58" textAnchor="middle" fill="#1B1330" fontFamily="Space Grotesk, sans-serif" fontSize="13" fontWeight="500">MicroBlaze-V (RV32IMF)</text>
              <text x="145" y="76" textAnchor="middle" fill="#4E4566" fontFamily="JetBrains Mono, monospace" fontSize="9.5">FPU · BTC · 64 KB LMB</text>
              <text x="145" y="92" textAnchor="middle" fill="#6C6384" fontFamily="JetBrains Mono, monospace" fontSize="9">8-way unrolled C kernels</text>
              <line x1="250" y1="70" x2="294" y2="70" stroke="#C98E0E" strokeWidth="1.4" />
              <rect x="294" y="38" width="150" height="64" rx="8" fill="#FFFFFF" stroke="rgba(166, 114, 0, 0.45)" strokeWidth="1.1" />
              <text x="369" y="66" textAnchor="middle" fill="#1B1330" fontFamily="Space Grotesk, sans-serif" fontSize="12" fontWeight="500">32 KB I/D-Cache</text>
              <text x="369" y="84" textAnchor="middle" fill="#6C6384" fontFamily="JetBrains Mono, monospace" fontSize="9">Spills past N=128</text>
              <line x1="444" y1="70" x2="488" y2="70" stroke="#6C6384" strokeWidth="1.3" />
              <rect x="488" y="38" width="152" height="64" rx="8" fill="#FFFFFF" stroke="rgba(27, 19, 48, 0.18)" strokeWidth="1.1" />
              <text x="564" y="66" textAnchor="middle" fill="#1B1330" fontFamily="Space Grotesk, sans-serif" fontSize="12" fontWeight="500">128 MB DDR3L</text>
              <text x="564" y="84" textAnchor="middle" fill="#6C6384" fontFamily="JetBrains Mono, monospace" fontSize="9">1.098 W · 58.4% LUT</text>
            </svg>
          )}

          {topoTab === 'cluster' && (
            <svg viewBox="0 0 680 164" className="w-full h-auto" role="img" aria-label="het_2hpu_fast and het_3hpu topology">
              <rect x="28" y="42" width="144" height="80" rx="8" fill="#EAE3F5" stroke="#5B43B8" strokeWidth="1.2" />
              <text x="100" y="72" textAnchor="middle" fill="#1B1330" fontFamily="Space Grotesk, sans-serif" fontSize="12.5" fontWeight="500">Orchestrator</text>
              <text x="100" y="90" textAnchor="middle" fill="#4E4566" fontFamily="JetBrains Mono, monospace" fontSize="9">RV32IMC / RV32IM</text>
              <text x="100" y="106" textAnchor="middle" fill="#6C6384" fontFamily="JetBrains Mono, monospace" fontSize="8.5">AXI Mailbox IPC</text>

              <line x1="172" y1="82" x2="210" y2="42" stroke="#C98E0E" strokeWidth="1.3" />
              <line x1="172" y1="82" x2="210" y2="122" stroke="#C98E0E" strokeWidth="1.3" />

              {[20, 92].map((y, idx) => (
                <g key={y}>
                  <rect x="210" y={y} width="160" height="52" rx="7" fill="#FFFFFF" stroke="rgba(166, 114, 0, 0.45)" strokeWidth="1.1" />
                  <text x="290" y={y + 22} textAnchor="middle" fill="#1B1330" fontFamily="Space Grotesk, sans-serif" fontSize="11.5" fontWeight="500">
                    Worker HPU {idx} (FPU)
                  </text>
                  <text x="290" y={y + 38} textAnchor="middle" fill="#6C6384" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
                    32 KB SPAD · AXI CDMA
                  </text>
                  <line x1="370" y1={y + 26} x2="416" y2="82" stroke="#6C6384" strokeWidth="1.2" />
                </g>
              ))}

              <rect x="416" y="42" width="114" height="80" rx="8" fill="#FFFFFF" stroke="rgba(27, 19, 48, 0.2)" strokeWidth="1" strokeDasharray="4 3" />
              <text x="473" y="74" textAnchor="middle" fill="#4E4566" fontFamily="Space Grotesk, sans-serif" fontSize="11.5" fontWeight="500">+3rd HPU</text>
              <text x="473" y="92" textAnchor="middle" fill="#6C6384" fontFamily="JetBrains Mono, monospace" fontSize="8.5">het_3hpu</text>
              <text x="473" y="106" textAnchor="middle" fill="#6C6384" fontFamily="JetBrains Mono, monospace" fontSize="8.5">89.8% LUTs</text>
              <line x1="530" y1="82" x2="554" y2="82" stroke="#6C6384" strokeWidth="1.2" />

              <rect x="554" y="42" width="102" height="80" rx="8" fill="#FFFFFF" stroke="rgba(27, 19, 48, 0.2)" strokeWidth="1.2" />
              <text x="605" y="76" textAnchor="middle" fill="#1B1330" fontFamily="Space Grotesk, sans-serif" fontSize="12" fontWeight="500">DDR3L</text>
              <text x="605" y="94" textAnchor="middle" fill="#6C6384" fontFamily="JetBrains Mono, monospace" fontSize="8.5">128 MB</text>
            </svg>
          )}

          {topoTab === 'vpu' && (
            <svg viewBox="0 0 680 164" className="w-full h-auto" role="img" aria-label="het_2hpu_vpu topology">
              <rect x="24" y="42" width="132" height="80" rx="8" fill="#EAE3F5" stroke="#5B43B8" strokeWidth="1.2" />
              <text x="90" y="74" textAnchor="middle" fill="#1B1330" fontFamily="Space Grotesk, sans-serif" fontSize="12.5" fontWeight="500">Orchestrator</text>
              <text x="90" y="92" textAnchor="middle" fill="#4E4566" fontFamily="JetBrains Mono, monospace" fontSize="9">RV32IMC · Mailbox</text>
              <line x1="156" y1="82" x2="192" y2="44" stroke="#C98E0E" strokeWidth="1.3" />
              <line x1="156" y1="82" x2="192" y2="120" stroke="#C98E0E" strokeWidth="1.3" />

              {[16, 92].map((y, idx) => (
                <g key={y}>
                  <rect x="192" y={y} width="320" height="58" rx="8" fill="#FFFFFF" stroke="rgba(166, 114, 0, 0.45)" strokeWidth="1.2" />
                  <text x="206" y={y + 24} fill="#1B1330" fontFamily="Space Grotesk, sans-serif" fontSize="11.5" fontWeight="500">
                    HPU {idx} (RV32IMC)
                  </text>
                  <text x="206" y={y + 40} fill="#6C6384" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
                    C_USE_FPU = 0
                  </text>
                  <rect x="308" y={y + 10} width="98" height="38" rx="5" fill="#FDF7E7" stroke="#C98E0E" strokeWidth="1.2" />
                  <text x="357" y={y + 27} textAnchor="middle" fill="#8C5F00" fontFamily="Space Grotesk, sans-serif" fontSize="11" fontWeight="500">
                    hpu_vpu {idx}
                  </text>
                  <text x="357" y={y + 40} textAnchor="middle" fill="#6C6384" fontFamily="JetBrains Mono, monospace" fontSize="8">
                    4-lane FP32
                  </text>
                  <rect x="416" y={y + 10} width="84" height="38" rx="5" fill="#F7F4EE" stroke="rgba(27, 19, 48, 0.14)" strokeWidth="1" />
                  <text x="458" y={y + 27} textAnchor="middle" fill="#1B1330" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
                    32 KB TDP
                  </text>
                  <text x="458" y={y + 40} textAnchor="middle" fill="#6C6384" fontFamily="JetBrains Mono, monospace" fontSize="8">
                    Port A/B
                  </text>
                  <line x1="512" y1={y + 29} x2="554" y2="82" stroke="#5B43B8" strokeWidth="1.3" />
                </g>
              ))}

              <rect x="554" y="42" width="102" height="80" rx="8" fill="#FFFFFF" stroke="rgba(27, 19, 48, 0.2)" strokeWidth="1.2" />
              <text x="605" y="72" textAnchor="middle" fill="#1B1330" fontFamily="Space Grotesk, sans-serif" fontSize="12" fontWeight="500">DDR3L</text>
              <text x="605" y="88" textAnchor="middle" fill="#6C6384" fontFamily="JetBrains Mono, monospace" fontSize="8.5">2× AXI CDMA</text>
              <text x="605" y="102" textAnchor="middle" fill="#A67200" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="500">863 MF/s</text>
            </svg>
          )}

          {topoTab === 'hls' && (
            <svg viewBox="0 0 680 140" className="w-full h-auto" role="img" aria-label="hls_opt topology">
              <rect x="34" y="34" width="144" height="72" rx="8" fill="#EAE3F5" stroke="#5B43B8" strokeWidth="1.2" />
              <text x="106" y="64" textAnchor="middle" fill="#1B1330" fontFamily="Space Grotesk, sans-serif" fontSize="12" fontWeight="500">RV32IM Host</text>
              <text x="106" y="82" textAnchor="middle" fill="#4E4566" fontFamily="JetBrains Mono, monospace" fontSize="9">Low MMIO overhead</text>
              <line x1="178" y1="70" x2="218" y2="70" stroke="#6C6384" strokeWidth="1.3" />

              <rect x="218" y="24" width="234" height="92" rx="8" fill="#FDF7E7" stroke="#C98E0E" strokeWidth="1.3" />
              <text x="335" y="56" textAnchor="middle" fill="#8C5F00" fontFamily="Space Grotesk, sans-serif" fontSize="13" fontWeight="500">blas_accel (Vitis HLS)</text>
              <text x="335" y="74" textAnchor="middle" fill="#1B1330" fontFamily="JetBrains Mono, monospace" fontSize="9.5">92 DSP48 (76.7%) · 1.342 W</text>
              <text x="335" y="92" textAnchor="middle" fill="#6C6384" fontFamily="JetBrains Mono, monospace" fontSize="9">Unified streaming BLAS / CG</text>

              <line x1="452" y1="54" x2="514" y2="54" stroke="#C98E0E" strokeWidth="1.3" />
              <line x1="452" y1="86" x2="514" y2="86" stroke="#5B43B8" strokeWidth="1.3" />
              <text x="483" y="47" textAnchor="middle" fill="#6C6384" fontFamily="JetBrains Mono, monospace" fontSize="8">m_axi 0</text>
              <text x="483" y="100" textAnchor="middle" fill="#6C6384" fontFamily="JetBrains Mono, monospace" fontSize="8">m_axi 1</text>

              <rect x="514" y="34" width="132" height="72" rx="8" fill="#FFFFFF" stroke="rgba(27, 19, 48, 0.2)" strokeWidth="1.2" />
              <text x="580" y="64" textAnchor="middle" fill="#1B1330" fontFamily="Space Grotesk, sans-serif" fontSize="12" fontWeight="500">128 MB DDR3L</text>
              <text x="580" y="82" textAnchor="middle" fill="#6C6384" fontFamily="JetBrains Mono, monospace" fontSize="8.5">No CDMA copy hop</text>
            </svg>
          )}

          <p className="mt-4 text-sm text-[var(--text-secondary)]">
            <span className="font-mono text-xs text-[var(--accent)] font-medium mr-2">
              {activeTopo.label}
            </span>
            {activeTopo.caption}
          </p>
        </div>
      </div>

      {/* Complete Post-Route PPA Datasheet Table */}
      <div className="ds-card overflow-hidden">
        <div className="border-b border-[var(--border)] px-6 py-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-lg font-medium text-[var(--text)]">
              Post-route PPA summary (xc7s50csga324-1)
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              Extracted from routed Vivado 2025.2 utilization, timing, and power reports
            </p>
          </div>
          <span className="font-mono text-xs text-[var(--positive)]">
            0 failing endpoints (6/6)
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs tabular-nums">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--bg)] font-mono text-[var(--text-muted)]">
                <th className="py-3 px-4 font-medium">Architecture</th>
                <th className="py-3 px-4 font-medium text-right">LUTs (%)</th>
                <th className="py-3 px-4 font-medium text-right">Regs</th>
                <th className="py-3 px-4 font-medium text-right">BRAM36</th>
                <th className="py-3 px-4 font-medium text-right">DSP48</th>
                <th className="py-3 px-4 font-medium text-right">Power (W)</th>
                <th className="py-3 px-4 font-medium text-right">WNS (ns)</th>
                <th className="py-3 px-4 font-medium text-right">Fmax (MHz)</th>
                <th className="py-3 px-4 font-medium text-right">GEMM 256³</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {ARCHITECTURES.map((a) => {
                const isVpu = a.id === 'het_2hpu_vpu';
                const gemm = WORKLOADS[0].maxThroughput[a.id];
                return (
                  <tr
                    key={a.id}
                    className={`transition-colors hover:bg-[var(--surface-subtle)]/60 ${
                      isVpu ? 'bg-[var(--accent-soft)]' : ''
                    }`}
                  >
                    <td className="py-3 px-4">
                      <div className={`font-mono font-medium ${isVpu ? 'text-[var(--accent)]' : 'text-[var(--text)]'}`}>
                        {a.shortLabel}
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)] max-w-[280px] leading-snug mt-1">
                        {a.topology}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-[var(--text-secondary)]">
                      {a.luts.toLocaleString()} ({a.lutPct.toFixed(1)}%)
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-[var(--text-secondary)]">
                      {a.regs.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-[var(--text-secondary)]">
                      {a.bram36} ({a.bramPct.toFixed(0)}%)
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-[var(--text-secondary)]">
                      {a.dsp48} ({a.dspPct.toFixed(0)}%)
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-[var(--text-secondary)]">
                      {a.powerW.toFixed(3)}
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-[var(--positive)]">
                      +{a.wnsNs.toFixed(3)}
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-[var(--text-secondary)]">
                      {a.fmaxMhz.toFixed(2)}
                    </td>
                    <td className={`py-3 px-4 text-right font-mono font-medium ${isVpu ? 'text-[var(--accent)]' : 'text-[var(--text)]'}`}>
                      {gemm.toFixed(2)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
