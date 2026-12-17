import { bidsPlot, departmentPlot, financialPlot } from "./desktop-chart-geometry";

export function BidsChart() {
  const { width, height, left, right, top, bottom, bars, ticks, count } = bidsPlot;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      role="img"
      aria-label={`${count} bids won in 2026, grouped by week`}
      className="block h-60 w-full text-xs text-muted-foreground"
    >
      {[0, 1, 2, 3].map((value) => {
        const y = bottom - (value / 3) * (bottom - top);
        return (
          <g key={value}>
            <line x1={left} x2={right} y1={y} y2={y} stroke="var(--border)" strokeOpacity="0.5" strokeDasharray="3 4" />
            <text x={left - 8} y={y} textAnchor="end" dominantBaseline="central" fill="currentColor">
              {value}
            </text>
          </g>
        );
      })}
      {bars.map((bar, index) =>
        "path" in bar ? (
          <path key={index} d={bar.path} fill="var(--color-blue-700)" />
        ) : (
          <rect key={index} x={bar.x} y={bar.y} width={bar.width} height={bar.height} fill="var(--destructive)" />
        ),
      )}
      {ticks.map(({ x, label }) => (
        <text key={label} x={x} y={bottom + 10} textAnchor="middle" dominantBaseline="hanging" fill="currentColor">
          {label}
        </text>
      ))}
    </svg>
  );
}

export function DepartmentChart() {
  return (
    <svg
      viewBox={`0 0 ${departmentPlot.width} ${departmentPlot.height}`}
      width={departmentPlot.width}
      height={departmentPlot.height}
      role="img"
      aria-label="Active contract value: CCI 33%, Ministry of Defense 27%, Railway 16%, Education 11%, Aviation and Defense 8%, DH 5%"
      className="block h-48 w-full shrink-0"
    >
      {departmentPlot.departments.map((department) => (
        <g key={department.name}>
          <path d={department.path} fill={department.color} />
          {department.label && (
            <text
              x={department.labelX}
              y={department.labelY}
              textAnchor="middle"
              dominantBaseline="central"
              fill={department.textColor}
              className="text-[11px] font-medium tabular-nums"
            >
              {department.label}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

export function DepartmentLegend() {
  return (
    <ul className="grid w-full grid-cols-2 gap-x-3 gap-y-2" aria-label="Departments">
      {departmentPlot.departments.map(({ name, color }) => (
        <li key={name} className="flex min-w-0 items-center gap-1.5 text-[11px] text-muted-foreground">
          <span aria-hidden="true" className="size-2 shrink-0 rounded-full" style={{ backgroundColor: color }} />
          <span className="truncate">{name}</span>
        </li>
      ))}
    </ul>
  );
}

export function RevenueChart() {
  const { width, height, left, right, areaPath, linePath, ticks, months } = financialPlot;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      role="img"
      aria-label="Monthly revenue for financial year 2026–27. Total turnover: 15.4 crore rupees."
      className="block h-60 w-full text-xs text-muted-foreground"
    >
      <defs>
        <linearGradient id="preview-revenue-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-blue-700)" stopOpacity="0.16" />
          <stop offset="100%" stopColor="var(--color-blue-700)" stopOpacity="0.01" />
        </linearGradient>
      </defs>
      {ticks.map(({ y, label }) => (
        <g key={label}>
          <line x1={left} x2={right} y1={y} y2={y} stroke="var(--border)" strokeOpacity="0.5" strokeDasharray="3 4" />
          <text x={left - 8} y={y} textAnchor="end" dominantBaseline="central" fill="currentColor">
            {label}
          </text>
        </g>
      ))}
      <path d={areaPath} fill="url(#preview-revenue-fill)" />
      <path d={linePath} fill="none" stroke="var(--color-blue-700)" strokeWidth="2" />
      {months.map(({ label, x }) => (
        <text
          key={label}
          x={x}
          y={financialPlot.bottom + 10}
          textAnchor="middle"
          dominantBaseline="hanging"
          fill="currentColor"
        >
          {label}
        </text>
      ))}
    </svg>
  );
}
