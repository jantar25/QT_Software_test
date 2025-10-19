import { BarChart3, Info } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { fetchUsersProto } from '../../lib/api';
import PageHeader from '../../components/ui/PageHeader';

const CHART_COLORS = {
  primary: '#16a34a',
  grid: '#ecfdf5',
  text: {
    primary: '#064e3b',
    secondary: '#065f46',
    tertiary: '#047857',
  },
  border: '#d1fae5',
};


const chartMargins = { top: 10, right: 20, left: 10, bottom: 20 };

const Dashboard: React.FC = () => {
  const [chartData, setChartData] = useState<{ date: string; count: number }[]>([]);
  const [isLoadingUsers, setIsLoadingUsers] = useState(false);

  useEffect(() => {
    async function load() {
      setIsLoadingUsers(true);
      const allUsers = await fetchUsersProto();
      setIsLoadingUsers(false);

      const counts: Record<string, number> = {};
      allUsers.forEach((u: any) => {
        const date = u.createdAt.split('T')[0];
        counts[date] = (counts[date] || 0) + 1;
      });

      const data = Object.entries(counts)
        .map(([date, count]) => ({ date, count }))
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

      setChartData(data);
    }

    load();
  }, []);

  return (
    <div className="p-4 max-w-full overflow-hidden ml-16 md:ml-0">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <PageHeader title="Dashboard" subtitle="Welcome back, Bulambo" />
      </div>

      {isLoadingUsers && (
        <div className="bg-white rounded-xl shadow-sm p-5 w-full border border-gray-100">
          <div className="w-full h-64 flex items-center justify-center">
            <div className="animate-pulse flex flex-col items-center justify-center w-full h-full">
              <div className="h-4 bg-gray-200 rounded-full w-2/3 mb-3" />
              <div className="h-4 bg-gray-200 rounded-full w-1/2 mb-3" />
              <div className="h-4 bg-gray-200 rounded-full w-3/5" />
            </div>
          </div>
        </div>
      )}

      {!isLoadingUsers && chartData.length > 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-5 w-full border border-gray-100">
          <div className="flex justify-between items-center mb-6 pb-2 border-b border-gray-100">
            <div className="flex items-center gap-2.5">
              <div className="bg-green-50 p-1.5 rounded-md">
                <BarChart3 className="text-green-600" size={18} />
              </div>
              <h2 className="text-base sm:text-lg font-semibold text-gray-800">
                User Creation Statistics
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <div className="group relative">
                <Info
                  size={16}
                  className="text-gray-500 cursor-help hover:text-gray-700 transition-colors"
                />
                <div className="absolute right-0 bottom-full hidden group-hover:block bg-white p-3 shadow-lg rounded-lg border border-gray-200 text-xs w-56 mb-2 z-10">
                  <p className="text-gray-800">
                    Shows the number of new users created per day over the last 7 days.
                  </p>
                </div>
              </div>
              <div className="px-3 py-1.5 text-xs bg-green-50 text-green-700 rounded-md font-medium">
                Weekly
              </div>
            </div>
          </div>

          <div className="w-full h-64 sm:h-72 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={chartMargins} barSize={40}>
                <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} vertical={false} />
                <XAxis
                  dataKey="date"
                  axisLine={{ stroke: CHART_COLORS.border }}
                  tickLine={false}
                  tick={{
                    fontSize: 12,
                    fill: CHART_COLORS.text.secondary,
                    fontWeight: 500,
                  }}
                  dy={10}
                />
                <YAxis
                  allowDecimals={false}
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fontSize: 11,
                    fill: CHART_COLORS.text.tertiary,
                  }}
                  width={30}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(0, 0, 0, 0.04)' }}
                  contentStyle={{
                    backgroundColor: '#fff',
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb',
                  }}
                  labelStyle={{ color: '#111827', fontWeight: 500 }}
                  itemStyle={{ color: CHART_COLORS.primary }}
                />
                <Bar
                  dataKey="count"
                  fill={CHART_COLORS.primary}
                  radius={[6, 6, 0, 0]}
                  animationDuration={800}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      ) : (
        !isLoadingUsers && (
          <div className="bg-white rounded-xl shadow-sm p-5 w-full border border-gray-100">
            <div className="w-full h-64 flex items-center justify-center">
              <div className="flex flex-col items-center justify-center text-gray-500 h-full">
                <BarChart3 size={32} className="mb-3 text-gray-400" />
                <p className="text-sm">No user data available</p>
              </div>
            </div>
          </div>
        )
      )}
    </div>
  );
};

export default Dashboard;
