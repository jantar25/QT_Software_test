import { BarChart3, Info } from 'lucide-react';
import React, { useState } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { CATEGORY_CONFIG, CHART_COLORS } from '../utils/Constants';
import { useResponsiveDimensions } from '../hooks/useResponsiveDimension';
import { getActiveCategories, getBarConfig, getChartMargins } from '../utils/chartUtils';
import { generatePeriodLabel } from '../utils/helper';

interface BookingStatisticsProps {
    viewMode: string;
    isLoading?: boolean;
    analyticsData?: {
        startDate?: string;
        endDate?: string;
        issuedBookings: number;
        reservedBookings: number;
        cancelledBookings: number;
        failedBookings: number;
    }[];
}

const Statistics: React.FC<BookingStatisticsProps> = ({
    viewMode,
    isLoading = false,
    analyticsData = []
}) => {
    const [hoveredBar, setHoveredBar] = useState<string | null>(null);
    const dimensions = useResponsiveDimensions();

    const chartData = analyticsData.map((item, index) => ({
        name: generatePeriodLabel(item, index, viewMode),
        Issued: item.issuedBookings,
        Reserved: item.reservedBookings,
        Cancelled: item.cancelledBookings,
        Failed: item.failedBookings,
    }));

    const CustomTooltip = ({ active, payload, label }: any) => {
        if (!active || !payload || !payload.length) return null;

        return (
            <div className="bg-white p-4 border border-gray-200 shadow-xl rounded-lg text-sm transition-all duration-150 ease-in-out">
                <p className="font-semibold mb-2 text-gray-800 border-b pb-1.5">{label}</p>
                {payload.map((entry: any, index: number) => (
                    <div key={`item-${index}`} className="flex items-center py-1.5 justify-between">
                        <div className="flex items-center">
                            <div className="w-3 h-3 rounded-full mr-2.5" style={{ backgroundColor: entry.color }} />
                            <span className="mr-1.5 text-gray-700">{entry.name}:</span>
                        </div>
                        <span className="font-medium ml-6">{entry.value.toLocaleString()}</span>
                    </div>
                ))}
            </div>
        );
    };

    const activeCategories = getActiveCategories(analyticsData, CATEGORY_CONFIG);
    const barConfig = getBarConfig(chartData.length, dimensions.isMobile);
    const chartMargins = getChartMargins(dimensions.isMobile);

    if (isLoading) {
        return (
            <div className="bg-white rounded-xl shadow-sm p-5 w-full border border-gray-100">
                <div className="w-full h-64 sm:h-72 mb-6 flex items-center justify-center">
                    <div className="animate-pulse flex flex-col items-center justify-center w-full h-full">
                        <div className="h-4 bg-gray-200 rounded-full w-2/3 mb-3" />
                        <div className="h-4 bg-gray-200 rounded-full w-1/2 mb-3" />
                        <div className="h-4 bg-gray-200 rounded-full w-3/5" />
                    </div>
                </div>
            </div>
        );
    }

    if (chartData.length === 0) {
        return (
            <div className="bg-white rounded-xl shadow-sm p-5 w-full border border-gray-100">
                <div className="w-full h-64 sm:h-72 mb-6 flex items-center justify-center">
                    <div className="flex flex-col items-center justify-center text-gray-500 h-full">
                        <BarChart3 size={32} className="mb-3 text-gray-400" />
                        <p className="text-sm">No data available for the selected period</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl shadow-sm p-5 w-full border border-gray-100">
            <div className="flex justify-between items-center mb-6 pb-2 border-b border-gray-100">
                <div className="flex items-center gap-2.5">
                    <div className="bg-blue-50 p-1.5 rounded-md">
                        <BarChart3 className="text-blue-600" size={18} />
                    </div>
                    <h2 className="text-base sm:text-lg font-semibold text-gray-800">Booking Statistics</h2>
                </div>

                <div className="flex items-center gap-3">
                    <div className="group relative">
                        <Info size={16} className="text-gray-500 cursor-help hover:text-gray-700 transition-colors" />
                        <div className="absolute right-0 bottom-full hidden group-hover:block bg-white p-3 shadow-lg rounded-lg border border-gray-200 text-xs w-56 mb-2 z-10">
                            <p className="text-gray-800">View booking statistics for the selected time period. Data includes issued, reserved, cancelled, and failed bookings.</p>
                        </div>
                    </div>
                    <div className="px-3 py-1.5 text-xs bg-blue-50 text-blue-700 rounded-md font-medium">{viewMode}</div>
                </div>
            </div>

            <div className="w-full h-64 sm:h-72 mb-6 flex items-center justify-center">
                <ResponsiveContainer width="99%" height="100%">
                    <BarChart
                        data={chartData}
                        margin={chartMargins}
                        barSize={barConfig.size}
                        barGap={barConfig.gap}
                        barCategoryGap={barConfig.categoryGap}
                    >
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                        <XAxis
                            dataKey="name"
                            axisLine={{ stroke: CHART_COLORS.border, strokeWidth: 1 }}
                            tickLine={false}
                            tick={{
                                fontSize: 12,
                                fill: CHART_COLORS.text.secondary,
                                fontWeight: 500,
                            }}
                            dy={10}
                        />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{
                                fontSize: 11,
                                fill: CHART_COLORS.text.tertiary,
                            }}
                            width={30}
                        />
                        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0, 0, 0, 0.04)' }} wrapperStyle={{ outline: 'none' }} />

                        {activeCategories.map((category, index) => (
                            <Bar
                                key={`bar-${index}`}
                                dataKey={category.dataKey}
                                fill={category.fill}
                                radius={[4, 4, 0, 0]}
                                onMouseEnter={() => setHoveredBar(category.dataKey)}
                                onMouseLeave={() => setHoveredBar(null)}
                                animationDuration={800}
                            />
                        ))}
                    </BarChart>
                </ResponsiveContainer>
            </div>

            <div className="flex flex-wrap justify-center items-center gap-5 sm:gap-6 mt-2 pb-1">
                {activeCategories.map((item, idx) => (
                    <div
                        key={idx}
                        className={`flex items-center px-3 py-1.5 rounded-full ${hoveredBar === null || hoveredBar === item.dataKey ? 'bg-gray-50' : 'bg-white opacity-75'
                            }`}
                    >
                        <div className="w-3.5 h-3.5 rounded-full mr-2.5" style={{ backgroundColor: item.fill }} />
                        <span className="text-sm font-medium text-gray-700">{item.dataKey}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Statistics;