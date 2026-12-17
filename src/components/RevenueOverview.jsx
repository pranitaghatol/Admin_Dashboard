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

const revenueData = [
  { month: "Jan", revenue: 12000 },
  { month: "Feb", revenue: 18000 },
  { month: "Mar", revenue: 15000 },
  { month: "Apr", revenue: 25000 },
  { month: "May", revenue: 22000 },
  { month: "Jun", revenue: 32000 },
  { month: "Jul", revenue: 28000 },
  { month: "Aug", revenue: 38000 },
  { month: "Sep", revenue: 35000 },
  { month: "Oct", revenue: 45000 },
  { month: "Nov", revenue: 42000 },
  { month: "Dec", revenue: 55000 },
];

const RevenueOverview = () => {
  return (
    <div className="w-full rounded-xl bg-white p-5 shadow-sm">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Revenue Overview</h2>
          <p className="mt-1 text-sm text-gray-500">
            Monthly revenue performance
          </p>
        </div>

        <select className="rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none">
          <option>2026</option>
          <option>2025</option>
          <option>2024</option>
        </select>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-lg bg-blue-50 p-4">
          <p className="text-sm text-gray-500">Total Revenue</p>
          <h3 className="mt-2 text-2xl font-bold text-gray-800">₹4,00,000</h3>
          <p className="mt-1 text-sm font-medium text-green-600">
            +12.5% from last year
          </p>
        </div>

        <div className="rounded-lg bg-green-50 p-4">
          <p className="text-sm text-gray-500">Monthly Revenue</p>
          <h3 className="mt-2 text-2xl font-bold text-gray-800">₹55,000</h3>
          <p className="mt-1 text-sm font-medium text-green-600">
            +8.2% from last month
          </p>
        </div>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip
              formatter={(value) => [
                `₹${value.toLocaleString("en-IN")}`,
                "Revenue",
              ]}
            />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#2563eb"
              strokeWidth={3}
              dot={{ r: 4 }}
              activeDot={{ r: 7 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RevenueOverview;

// import React from "react";
// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts";

// const revenueData = [
//   { month: "Jan", revenue: 12000 },
//   { month: "Feb", revenue: 18000 },
//   { month: "Mar", revenue: 15000 },
//   { month: "Apr", revenue: 25000 },
//   { month: "May", revenue: 22000 },
//   { month: "Jun", revenue: 32000 },
//   { month: "Jul", revenue: 28000 },
//   { month: "Aug", revenue: 38000 },
//   { month: "Sep", revenue: 35000 },
//   { month: "Oct", revenue: 45000 },
//   { month: "Nov", revenue: 42000 },
//   { month: "Dec", revenue: 55000 },
// ];

// const RevenueOverview = () => {
//   return (
//     <div className="w-full rounded-xl bg-white p-5 shadow-sm">
//       <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
//         <div>
//           <h2 className="text-xl font-bold text-gray-800">Revenue Overview</h2>
//           <p className="mt-1 text-sm text-gray-500">
//             Monthly revenue performance
//           </p>
//         </div>

//         <select className="rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none">
//           <option>2026</option>
//           <option>2025</option>
//           <option>2024</option>
//         </select>
//       </div>

//       <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
//         <div className="rounded-lg bg-blue-50 p-4">
//           <p className="text-sm text-gray-500">Total Revenue</p>
//           <h3 className="mt-2 text-2xl font-bold text-gray-800">₹4,00,000</h3>
//           <p className="mt-1 text-sm font-medium text-green-600">
//             +12.5% from last year
//           </p>
//         </div>

//         <div className="rounded-lg bg-green-50 p-4">
//           <p className="text-sm text-gray-500">Monthly Revenue</p>
//           <h3 className="mt-2 text-2xl font-bold text-gray-800">₹55,000</h3>
//           <p className="mt-1 text-sm font-medium text-green-600">
//             +8.2% from last month
//           </p>
//         </div>
//       </div>

//       <div className="h-72 w-full">
//         <ResponsiveContainer width="100%" height="100%">
//           <LineChart data={revenueData}>
//             <CartesianGrid strokeDasharray="3 3" vertical={false} />
//             <XAxis dataKey="month" />
//             <YAxis />
//             <Tooltip
//               formatter={(value) => [
//                 `₹${value.toLocaleString("en-IN")}`,
//                 "Revenue",
//               ]}
//             />
//             <Line
//               type="monotone"
//               dataKey="revenue"
//               stroke="#2563eb"
//               strokeWidth={3}
//               dot={{ r: 4 }}
//               activeDot={{ r: 7 }}
//             />
//           </LineChart>
//         </ResponsiveContainer>
//       </div>
//     </div>
//   );
// };

// export default RevenueOverview;
