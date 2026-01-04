import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

export default function LineChartView({ months, lines }) {
  // Convert lines → chart-friendly format
  const data = lines[0].monthly.map((_, i) => ({
    month: lines[0].labels[i],
    year: lines[0].years[i],
    ...Object.fromEntries(
      lines.map(l => [l.name, l.monthly[i]])
    )
  }));



  return (
    <div style={{ width: "100%", height: 350 }}>
      <ResponsiveContainer>
        <LineChart data={data}>

          <XAxis
            dataKey="month"
            tickLine={false} />

          <XAxis
            dataKey="year"
            xAxisId="year"
            axisLine={false}
            tickLine={false}
            interval={0} />

          <YAxis />
          <Tooltip />
          <Legend />

          {lines.map(line => (
            <Line
              key={line.id}
              type="monotone"
              dataKey={line.name}
              stroke={line.color}
              strokeWidth={2}
              dot={false}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
