import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Sample sales data (last 7 days)
const salesData = [
  { day: "Mon", sales: 1200 },
  { day: "Tue", sales: 900 },
  { day: "Wed", sales: 1500 },
  { day: "Thu", sales: 800 },
  { day: "Fri", sales: 2000 },
  { day: "Sat", sales: 1700 },
  { day: "Sun", sales: 2200 },
];

const AdminChart = ({ data = salesData }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-4">
      <h2 className="text-lg font-semibold mb-4">7-Day Sales Trend</h2>
      <br />
      <br />
      <br />
      <br />
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip
            formatter={(value) => `Rs. ${value}`}
            contentStyle={{ borderRadius: "10px" }}
          />

          <Line
            type="monotone"
            dataKey="sales"
            stroke="#f97316" // orange-500
            strokeWidth={3}
            dot={{ r: 5, stroke: "#f97316", strokeWidth: 2 }}
            activeDot={{ r: 8 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AdminChart;
