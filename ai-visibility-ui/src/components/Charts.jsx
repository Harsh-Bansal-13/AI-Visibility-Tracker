"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";

const COLORS = ["#2563eb", "#16a34a", "#dc2626", "#9333ea"];

export default function Charts({ data }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">

      {/* AI Visibility */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold mb-3">AI Visibility (%)</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={data}>
            <XAxis dataKey="brand" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="aiVisibility" fill="#2563eb" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Citation Share */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold mb-3">Citation Share (%)</h3>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={data}
              dataKey="citationShare"
              nameKey="brand"
              innerRadius={60}
              outerRadius={90}
              label
            >
              {data.map((_, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* First Mention */}
      <div className="bg-white p-4 rounded shadow md:col-span-2">
        <h3 className="font-semibold mb-3">First Mention Rate (%)</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={data}>
            <XAxis dataKey="brand" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="firstMentionRate" fill="#16a34a" />
          </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}
