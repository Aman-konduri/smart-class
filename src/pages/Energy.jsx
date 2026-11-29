import React, { useState } from 'react';
import { Zap, IndianRupee, TrendingDown } from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { ENERGY_DATASETS } from '../data/mockData';
import { useClassroom } from '../hooks/useClassroom';
import StatCard from '../components/StatCard';
import ChartCard, { CustomChartTooltip } from '../components/ChartCard';
import TextScramble from '../components/TextScramble';

const PERIODS = [
  { id: 'day', label: 'Day' },
  { id: 'week', label: 'Week' },
  { id: 'month', label: 'Month' },
];

/**
 * Energy Analytics Page (Light-touch motion + smooth animated tooltips)
 */
export default function Energy() {
  const { theme } = useClassroom();
  const [period, setPeriod] = useState('day');

  // TODO: Fetch from GET /api/v1/energy?range=${period}
  const activeData = ENERGY_DATASETS[period];
  const axisColor = theme === 'dark' ? '#8E97A2' : '#59636E';
  const gridColor = theme === 'dark' ? 'rgba(232,230,225,0.08)' : 'rgba(31,35,40,0.08)';
  const sageColor = theme === 'dark' ? '#7FA391' : '#4F6F60';
  const slateColor = theme === 'dark' ? '#8E97A2' : '#59636E';

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-5">
        <div>
          <span className="hud-index block">03 // POWER ANALYTICS</span>
          <h1 className="mt-1 font-display text-2xl font-bold text-[var(--text)] sm:text-3xl">
            <TextScramble text="Energy Consumption" trigger="mount" />
          </h1>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Smart sub-meter monitoring across lighting, HVAC fans, and AV equipment
          </p>
        </div>

        <div
          role="group"
          aria-label="Select energy reporting period"
          className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--card)] p-1 backdrop-blur-md"
        >
          {PERIODS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPeriod(p.id)}
              aria-pressed={period === p.id}
              className={`min-h-[44px] rounded-md px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] transition md:min-h-0 ${
                period === p.id
                  ? 'bg-[var(--text)] text-[var(--bg)] shadow'
                  : 'text-[var(--muted)] hover:text-[var(--text)]'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        <StatCard
          enableTilt={false}
          title={`Total Usage (${period.toUpperCase()})`}
          value={`${activeData.summary.totalKwh} kWh`}
          icon={Zap}
          accent="sky"
          subtitle="Measured via classroom smart CT clamp"
        />
        <StatCard
          enableTilt={false}
          title="Estimated Cost"
          value={`₹${activeData.summary.estimatedCost.toFixed(2)}`}
          icon={IndianRupee}
          accent="teal"
          subtitle="Calculated at institutional tariff ₹8.50/kWh"
        />
        <div className="col-span-2 md:col-span-1">
          <StatCard
            enableTilt={false}
            title="Savings vs Prior Period"
            value={`-${activeData.summary.savingsPercent}%`}
            icon={TrendingDown}
            accent="emerald"
            badge={{
              label: 'Eco Gain',
              className:
                'bg-emerald-500/15 text-emerald-600 border-emerald-500/30 dark:text-emerald-300',
            }}
            subtitle="Saved via Smart Occupancy Auto-Off"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ChartCard
            title="Hourly Load Curve (kWh)"
            subtitle="Peak lecture hours vs afternoon taper"
          >
            <div className="h-52 w-full md:h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={activeData.hourly} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                  <XAxis dataKey="label" stroke={axisColor} fontSize={12} />
                  <YAxis stroke={axisColor} fontSize={12} />
                  <Tooltip content={<CustomChartTooltip unit=" kWh" />} />
                  <Line
                    type="monotone"
                    dataKey="kwh"
                    name="Usage"
                    stroke={sageColor}
                    strokeWidth={3}
                    dot={{ r: 4, fill: sageColor }}
                    activeDot={{ r: 6 }}
                    animationDuration={650}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </div>

        <div className="lg:col-span-5">
          <ChartCard
            title="Load Split by Category"
            subtitle="Lights vs Ceiling Fans vs Others (%)"
          >
            <div className="h-56 w-full md:h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={activeData.breakdown}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="46%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={3}
                  >
                    {activeData.breakdown.map((item) => (
                      <Cell key={item.name} fill={item.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomChartTooltip unit="%" />} />
                  <Legend verticalAlign="bottom" height={36} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </div>
      </div>

      <ChartCard
        title="Smart Eco Usage vs Manual Baseline (kWh)"
        subtitle="Comparison showing electricity saved by automated classroom controls"
      >
        <div className="h-52 w-full md:h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={activeData.comparison} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="label" stroke={axisColor} fontSize={12} />
              <YAxis stroke={axisColor} fontSize={12} />
              <Tooltip content={<CustomChartTooltip unit=" kWh" />} />
              <Legend />
              <Bar
                dataKey="current"
                name="Actual Smart Usage"
                fill={sageColor}
                radius={[6, 6, 0, 0]}
                animationDuration={650}
              />
              <Bar
                dataKey="baseline"
                name="Manual Baseline"
                fill={slateColor}
                opacity={0.45}
                radius={[6, 6, 0, 0]}
                animationDuration={650}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </ChartCard>
    </div>
  );
}
