import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, LabelList
} from 'recharts';
import { CATEGORIES } from '../data/mockData';

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const data = payload[0];
  return (
    <div style={{
      background: 'var(--bg-card-elevated)',
      border: '1px solid var(--border-primary)',
      borderRadius: '12px',
      padding: '10px 14px',
      boxShadow: 'var(--shadow-md)',
      fontSize: 13,
      backdropFilter: 'blur(16px)',
    }}>
      <div style={{ fontWeight: 700, color: data.payload.color, marginBottom: 4 }}>{data.name}</div>
      <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--text-primary)' }}>
        ₹{data.value.toLocaleString('en-IN')}
      </div>
      <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
        {data.payload.percentage}% of total
      </div>
    </div>
  );
}

export default function SpendingChart({ transactions }) {
  const expenses = transactions.filter(t => t.type === 'expense');
  const totalExpenses = expenses.reduce((s, t) => s + t.amount, 0);

  const categoryTotals = {};
  expenses.forEach(t => {
    categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
  });

  const chartData = Object.entries(categoryTotals)
    .map(([catId, amount]) => {
      const cat = CATEGORIES.find(c => c.id === catId);
      return {
        name: cat?.label || catId,
        value: amount,
        color: cat?.color || '#94A3B8',
        percentage: Math.round((amount / totalExpenses) * 100),
      };
    })
    .sort((a, b) => b.value - a.value)
    .slice(0, 8); // Show top 8

  if (chartData.length === 0) {
    return (
      <div className="chart-container animate-in">
        <div className="card-header">
          <div>
            <div className="card-title">Spending Breakdown</div>
            <div className="card-subtitle">No expense data available</div>
          </div>
        </div>
        <div className="empty-state" style={{ padding: '40px 0' }}>
          <p>Add some transactions to see your spending breakdown</p>
        </div>
      </div>
    );
  }

  const maxVal = chartData[0]?.value || 1;

  return (
    <div className="chart-container animate-in">
      <div className="card-header">
        <div>
          <div className="card-title">Spending Breakdown</div>
          <div className="card-subtitle">Top categories · ₹{totalExpenses.toLocaleString('en-IN')} total</div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={290}>
        <BarChart
          data={chartData}
          layout="vertical"
          margin={{ top: 0, right: 60, left: -10, bottom: 0 }}
          barSize={14}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            horizontal={false}
            stroke="var(--border-primary)"
            opacity={0.4}
          />
          <XAxis
            type="number"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: 'var(--text-muted)' }}
            tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`}
          />
          <YAxis
            type="category"
            dataKey="name"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: 'var(--text-secondary)', fontWeight: 500 }}
            width={100}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--bg-secondary)', opacity: 0.4, radius: 8 }} />
          <Bar dataKey="value" name="Spent" radius={[0, 8, 8, 0]} animationDuration={800} animationBegin={200}>
            {chartData.map((entry, i) => (
              <Cell key={i} fill={entry.color} fillOpacity={0.85} />
            ))}
            <LabelList
              dataKey="percentage"
              position="right"
              formatter={v => `${v}%`}
              style={{ fontSize: 11, fontWeight: 600, fill: 'var(--text-muted)' }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
