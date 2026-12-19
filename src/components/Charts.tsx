import React, { useState } from 'react';
import { useAppPrefs } from '../i18n/AppPrefsContext';

export interface ChartPoint {
  label: string;
  value: number;
  dateLabel?: string;
  highlight?: boolean;
}

export const SmoothAreaChart: React.FC<{
  data: ChartPoint[];
  secondaryData?: ChartPoint[];
  color?: string;
  secondaryColor?: string;
  yLabels: string[];
  maxVal: number;
  tooltipPrefix?: string;
  tooltipSuffix?: string;
  formatTooltipVal?: (v: number) => string;
  height?: number;
}> = ({
  data,
  secondaryData,
  color = '#D96426',
  secondaryColor = '#DC2626',
  yLabels,
  maxVal,
  tooltipSuffix = '',
  formatTooltipVal,
  height = 185,
}) => {
  const defaultIdx = Math.max(
    0,
    data.findIndex((d) => d.highlight) >= 0 ? data.findIndex((d) => d.highlight) : data.length - 1
  );
  const [hoverIdx, setHoverIdx] = useState<number>(defaultIdx);

  const w = 520;
  const h = height;
  const padL = 42;
  const padR = 16;
  const padT = 36;
  const padB = 26;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const toCoords = (pts: ChartPoint[]) =>
    pts.map((p, i) => ({
      x: padL + (i / Math.max(1, pts.length - 1)) * plotW,
      y: padT + plotH - (p.value / maxVal) * plotH,
      ...p,
    }));

  const buildSmoothPath = (coords: { x: number; y: number }[]) => {
    if (!coords.length) return '';
    return coords.reduce((acc, pt, i, arr) => {
      if (i === 0) return `M ${pt.x} ${pt.y}`;
      const prev = arr[i - 1];
      const cx1 = prev.x + (pt.x - prev.x) * 0.45;
      const cx2 = pt.x - (pt.x - prev.x) * 0.45;
      return `${acc} C ${cx1} ${prev.y}, ${cx2} ${pt.y}, ${pt.x} ${pt.y}`;
    }, '');
  };

  const mainCoords = toCoords(data);
  const linePath = buildSmoothPath(mainCoords);
  const areaPath = `${linePath} L ${mainCoords[mainCoords.length - 1].x} ${padT + plotH} L ${mainCoords[0].x} ${padT + plotH} Z`;

  const secCoords = secondaryData ? toCoords(secondaryData) : null;
  const secPath = secCoords ? buildSmoothPath(secCoords) : '';
  const secArea = secCoords
    ? `${secPath} L ${secCoords[secCoords.length - 1].x} ${padT + plotH} L ${secCoords[0].x} ${padT + plotH} Z`
    : '';

  const active = mainCoords[hoverIdx] || mainCoords[defaultIdx];
  const gradId = `grad-${color.replace('#', '')}-${yLabels.length}`;
  const secGradId = `grad-${secondaryColor.replace('#', '')}`;

  const valText = formatTooltipVal
    ? formatTooltipVal(active.value)
    : `${active.value.toLocaleString('en-US')}${tooltipSuffix}`;

  const tooltipW = Math.max(82, valText.length * 7.2 + 24);
  const tooltipX = Math.min(Math.max(active.x - tooltipW / 2, padL), w - tooltipW - 4);
  const tooltipY = Math.max(2, active.y - (active.dateLabel ? 46 : 30));

  return (
    <div className="relative w-full select-none">
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto overflow-visible">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.34" />
            <stop offset="100%" stopColor={color} stopOpacity="0.02" />
          </linearGradient>
          {secondaryData && (
            <linearGradient id={secGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={secondaryColor} stopOpacity="0.22" />
              <stop offset="100%" stopColor={secondaryColor} stopOpacity="0.01" />
            </linearGradient>
          )}
        </defs>

        {/* Horizontal grid lines */}
        {yLabels.map((lbl, idx) => {
          const y = padT + (idx / Math.max(1, yLabels.length - 1)) * plotH;
          return (
            <g key={lbl}>
              <line x1={padL} y1={y} x2={w - padR} y2={y} stroke="var(--ss-chart-grid)" strokeWidth="1" />
              <text x={padL - 8} y={y + 4} textAnchor="end" fontSize="11" fill="var(--ss-chart-text)">
                {lbl}
              </text>
            </g>
          );
        })}

        {/* Area & Line */}
        <path d={areaPath} fill={`url(#${gradId})`} className="animate-area-fade" />
        <path d={linePath} fill="none" stroke={color} strokeWidth="2.6" strokeLinecap="round" className="animate-draw-line" />

        {secCoords && (
          <>
            <path d={secArea} fill={`url(#${secGradId})`} className="animate-area-fade" />
            <path d={secPath} fill="none" stroke={secondaryColor} strokeWidth="2.2" strokeLinecap="round" className="animate-draw-line" />
          </>
        )}

        {/* Dashed guideline for active point */}
        <line
          x1={active.x}
          y1={active.y}
          x2={active.x}
          y2={padT + plotH}
          stroke={color}
          strokeDasharray="3 3"
          strokeWidth="1.2"
          opacity="0.7"
          className="transition-all duration-200"
        />

        {/* Points */}
        {mainCoords.map((pt, idx) => {
          const isAct = idx === hoverIdx;
          return (
            <g key={pt.label} className="cursor-pointer" onMouseEnter={() => setHoverIdx(idx)}>
              <circle cx={pt.x} cy={pt.y} r="12" fill="transparent" />
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isAct ? 5.5 : 3.6}
                fill="var(--ss-surface)"
                stroke={color}
                strokeWidth={isAct ? 3 : 2.2}
                className="transition-all duration-200"
              />
            </g>
          );
        })}

        {secCoords &&
          secCoords.map((pt, idx) => (
            <circle
              key={`s-${idx}`}
              cx={pt.x}
              cy={pt.y}
              r="3"
              fill="var(--ss-surface)"
              stroke={secondaryColor}
              strokeWidth="2"
            />
          ))}

        {/* X Axis labels */}
        {mainCoords.map((pt, idx) => {
          if (mainCoords.length > 9 && idx % 2 === 1 && idx !== mainCoords.length - 1) return null;
          return (
            <text
              key={`x-${idx}`}
              x={pt.x}
              y={h - 6}
              textAnchor="middle"
              fontSize="11"
              fill="var(--ss-chart-text)"
            >
              {pt.label}
            </text>
          );
        })}

        {/* Floating Tooltip Pill */}
        <g transform={`translate(${tooltipX}, ${tooltipY})`} className="transition-transform duration-200 ease-out">
          <rect
            width={tooltipW}
            height={active.dateLabel ? 38 : 24}
            rx="7"
            fill={active.dateLabel ? '#6B2F16' : '#8A3714'}
          />
          {active.dateLabel ? (
            <>
              <text x={tooltipW / 2} y={14} textAnchor="middle" fontSize="10" fill="#F9E5D8">
                {active.dateLabel}
              </text>
              <text x={tooltipW / 2} y={29} textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">
                {valText}
              </text>
            </>
          ) : (
            <text x={tooltipW / 2} y={16} textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">
              {valText}
            </text>
          )}
        </g>
      </svg>
    </div>
  );
};

export interface DonutSegment {
  label: string;
  value: string;
  percent: number;
  color: string;
}

export const DonutChart: React.FC<{
  segments: DonutSegment[];
  centerTop: string;
  centerSub: string;
  size?: number;
}> = ({ segments, centerTop, centerSub, size = 148 }) => {
  const { tr } = useAppPrefs();
  const r = 48;
  const c = 2 * Math.PI * r;
  let offset = 0;

  return (
    <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
          <circle cx="60" cy="60" r={r} fill="none" stroke="var(--ss-donut-track)" strokeWidth="18" />
          {segments.map((seg, i) => {
            const dash = (seg.percent / 100) * c;
            const el = (
              <circle
                key={seg.label}
                cx="60"
                cy="60"
                r={r}
                fill="none"
                stroke={seg.color}
                strokeWidth="18"
                strokeDasharray={`${dash} ${c - dash}`}
                strokeDashoffset={-offset}
                className="animate-donut-sweep transition-opacity duration-200 hover:opacity-85"
                style={{ animationDelay: `${i * 75}ms` }}
              />
            );
            offset += dash;
            return el;
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center leading-tight pointer-events-none">
          <span className="text-[18px] font-extrabold text-[#241008] tabular-nums">{tr(centerTop)}</span>
          <span className="text-[11px] font-medium text-[#6E5A4F]">{tr(centerSub)}</span>
        </div>
      </div>
      <div className="w-full flex-1 space-y-2 min-w-0">
        {segments.map((seg) => (
          <div key={seg.label} className="flex items-center justify-between gap-2 text-[12px]">
            <span className="flex items-center gap-2 min-w-0 text-[#3E271C] font-medium">
              <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: seg.color }} />
              <span className="truncate">{tr(seg.label)}</span>
            </span>
            <span className="font-bold text-[#241008] tabular-nums shrink-0">{tr(seg.value)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
