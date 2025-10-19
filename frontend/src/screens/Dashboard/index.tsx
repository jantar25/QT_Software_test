import { ChevronDown } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

import { fetchPublicKey, fetchUsersProto } from "../../lib/api";
import { verifySignature } from "../../lib/cryptoVerify";
import Statistics from '../../components/Statistics';
import { timeRangeOptions } from '../../utils/Constants';
import PageHeader from '../../components/ui/PageHeader';

const Dashboard: React.FC = () => {
  const [chartData, setChartData] = useState<any[]>([]);

  const [timeRange, setTimeRange] = useState(timeRangeOptions[0].value);
  const isLoading = false;
  const bookingStats = {
    totalBookings: 0,
    completedBookings: 0,
    cancelledBookings: 0,
  };
  const analyticsData: any[] = [];
  const selectedViewMode = '';

    const handleTimeRangeChange = (range: string) => {
        setTimeRange(range);
    };

    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const selectedOption = timeRangeOptions.find((option) => option.value === timeRange);

    useEffect(() => {
        async function load() {
        const pubKey = await fetchPublicKey();
        const allUsers = await fetchUsersProto();
        const verifiedUsers = [];

        for (const u of allUsers) {
            const valid = await verifySignature(pubKey, u.email, u.signature);
            if (valid) verifiedUsers.push(u);
        }

        // Chart: group users by date
        const counts: Record<string, number> = {};
        verifiedUsers.forEach((u: any) => {
            const date = u.createdAt.split("T")[0];
            counts[date] = (counts[date] || 0) + 1;
        });
        const data = Object.entries(counts).map(([date, count]) => ({ date, count }));
        setChartData(data);
        }
        load();
    }, []);

    return (
        <div className="p-4 max-w-full overflow-hidden ml-16 md:ml-0">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                <PageHeader title="Dashboard" subtitle={`Welcome back, Bulambo`} />

                <div className="mt-3 sm:mt-0 flex items-center gap-3">
                    <div className="relative">
                        <button
                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            className="flex items-center gap-2 px-3 py-2 text-sm bg-white border border-gray-200 rounded-md hover:bg-gray-50 transition-colors shadow-sm"
                        >
                            <span className="font-medium text-gray-700">{selectedOption?.label || 'MONTHLY'}</span>
                            <ChevronDown size={16} className={`text-gray-500 transition-transform ${isDropdownOpen ? 'transform rotate-180' : ''}`} />
                        </button>

                        {isDropdownOpen && (
                            <div className="absolute right-0 mt-1 w-40 bg-white rounded-md shadow-lg z-10 border border-gray-100">
                                {timeRangeOptions.map((option) => (
                                    <button
                                        key={option.value}
                                        className={`block w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${timeRange === option.value ? 'bg-gray-50 text-primary-navy font-medium' : 'text-gray-700'
                                            }`}
                                        onClick={() => {
                                            handleTimeRangeChange(option.value);
                                            setIsDropdownOpen(false);
                                        }}
                                    >
                                        {option.label}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="border rounded-lg p-4 bg-white shadow">
                <h2 className="text-xl mb-2">Users Created per Day</h2>
                <LineChart width={600} height={300} data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Line type="monotone" dataKey="count" stroke="#2563eb" />
                </LineChart>
            </div>

            <div className="grid grid-cols-1 gap-6 mb-6">
                <Statistics
                    {...({ bookingStats, timeRange, viewMode: selectedViewMode, isLoading, analyticsData } as any)}
                />
            </div>
        </div>
    );
};

export default Dashboard;