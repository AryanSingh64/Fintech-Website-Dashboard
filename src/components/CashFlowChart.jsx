import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend
} from 'recharts';
import { monthlyData } from '../data/mockData';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  function fmt(val) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  }

  return (
    <div style={{
      background: 'var(--bg-card-elevated)',
      border: '1px solid var(--border-primary)',
      borderRadius: 'var(--radius-md)',
      padding: '12px 16px',
      boxShadow: 'var(--shadow-md)',
      fontSize: 13,
    }}>
      <div style={{ fontWeight: 700, marginBottom: 6, color: 'var(--text-primary)' }}>{label}</div>
      {payload.map(entry => (
        <div key={entry.name} style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          marginTop: 4,
          color: entry.color,
          fontFamily: 'var(--font-mono)',
        }}>
          <span style={{
            width: 8, height: 8, borderRadius: '50%',
            background: entry.color, flexShrink: 0
          }} />
          <span style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-display)' }}>
            {entry.name}:
          </span>
          <span style={{ fontWeight: 600 }}>{fmt(entry.value)}</span>
        </div>
      ))}
    </div>
  );
}

export default function CashFlowChart() {
  return (
    <div className="chart-container animate-in">
      <div className="card-header">
        <div>
          <div className="card-title">Monthly Cash Flow</div>
          <div className="card-subtitle">Income vs expenses over the last 6 months</div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={monthlyData} margin={{ top: 5, right: 10, left: -15, bottom: 5 }}>
          <defs>
            <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--chart-income, #22C55E)" stopOpacity={0.25} />
              <stop offset="95%" stopColor="var(--chart-income, #22C55E)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--chart-expense, #EF4444)" stopOpacity={0.2} />
              <stop offset="95%" stopColor="var(--chart-expense, #EF4444)" stopOpacity={0} />
            </linearGradient>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="var(--border-primary)"
            opacity={0.5}
          />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: 'var(--text-muted)', fontWeight: 500 }}
            dy={10}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: 'var(--text-muted)', fontWeight: 500 }}
            tickFormatter={v => `₹${(v/1000).toFixed(0)}k`}
            dx={-10}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'var(--border-secondary)', strokeWidth: 1, strokeDasharray: '4 4' }} />
          <Legend
            wrapperStyle={{ fontSize: 12, paddingTop: 16, fontWeight: 500 }}
            iconType="circle"
            iconSize={10}
          />
          <Area
            type="natural"
            dataKey="income"
            name="Income"
            stroke="var(--chart-income, #22C55E)"
            strokeWidth={3}
            fill="url(#incomeGrad)"
            dot={{ r: 4, fill: 'var(--bg-card)', stroke: 'var(--chart-income, #22C55E)', strokeWidth: 2 }}
            activeDot={{ r: 6, strokeWidth: 0, fill: 'var(--chart-income, #22C55E)' }}
            filter="url(#glow)"
          />
          <Area
            type="natural"
            dataKey="expenses"
            name="Expenses"
            stroke="var(--chart-expense, #EF4444)"
            strokeWidth={3}
            fill="url(#expenseGrad)"
            dot={{ r: 4, fill: 'var(--bg-card)', stroke: 'var(--chart-expense, #EF4444)', strokeWidth: 2 }}
            activeDot={{ r: 6, strokeWidth: 0, fill: 'var(--chart-expense, #EF4444)' }}
            filter="url(#glow)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
