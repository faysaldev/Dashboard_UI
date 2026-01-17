import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Dropdown } from "antd";

const RevenueAnalytics = () => {
  const data = [
    { name: "10:30 AM", value: 4000 },
    { name: "11:00 AM", value: 7000 },
    { name: "11:30 AM", value: 5000 },
    { name: "12:30 AM", value: 10000 },
    { name: "01:30 PM", value: 7000 },
    { name: "01:30 PM", value: 4000 },
    { name: "01:30 PM", value: 8000 },
    { name: "03:30 PM", value: 7000 },
    { name: "03:30 PM", value: 5000 },
    { name: "03:30 PM", value: 7000 },
  ];

  const items = [
    { key: "1", label: "Daily" },
    { key: "2", label: "Weekly" },
    { key: "3", label: "Monthly" },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-md  font-semibold text-gray-800">
          Revenue Analytics
        </h3>
        <Dropdown menu={{ items }}>
          <button className="text-gray-500 text-sm border rounded-md px-3 py-1 hover:bg-gray-50">
            Monthly
          </button>
        </Dropdown>
      </div>

      <ResponsiveContainer width="100%" height={320}>
        <BarChart
          data={data}
          barSize={30}
          margin={{ top: 10, right: 10, left: 0, bottom: 10 }}
        >
          <CartesianGrid vertical={false} strokeDasharray="3 3" />
          <XAxis dataKey="name" tickLine={false} axisLine={false} />
          <YAxis
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => `${v / 1000}k`}
          />
          <Tooltip
            cursor={{ fill: "rgba(255, 129, 129, 0.1)" }}
            contentStyle={{
              borderRadius: "10px",
              border: "none",
              boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
            }}
            formatter={(value) => [`${value / 1000}k`, "Revenue"]}
          />
          <Bar
            dataKey="value"
            radius={[10, 10, 0, 0]}
            fill="#28283680"
            activeBar={{ fill: "#28283680", radius: [10, 10, 0, 0] }}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RevenueAnalytics;
