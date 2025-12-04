
"use client";

import {
    ComposedChart,
    Bar,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";
import { useState } from "react";
import { useTheme } from "next-themes";

interface ActivityChartProps {
    data: any[];
}

export default function ActivityChart({ data }: ActivityChartProps) {
    const [metric, setMetric] = useState<"totalFee" | "avgFee">("totalFee");
    const { theme } = useTheme();
    const isDark = theme === "dark";

    if (!data || data.length === 0) return null;

    const formattedData = data.map((item) => ({
        ...item,
        date: item.date.date,
    }));

    return (
        <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">Network Activity (30 Days)</h3>
                <div className="flex space-x-2">
                    <button
                        onClick={() => setMetric("totalFee")}
                        className={`px-3 py-1 rounded-md text-sm ${metric === "totalFee"
                            ? "bg-zcash-100 text-zcash-700 dark:bg-zcash-900 dark:text-zcash-300"
                            : "text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
                            }`}
                    >
                        Total Fees
                    </button>
                    <button
                        onClick={() => setMetric("avgFee")}
                        className={`px-3 py-1 rounded-md text-sm ${metric === "avgFee"
                            ? "bg-zcash-100 text-zcash-700 dark:bg-zcash-900 dark:text-zcash-300"
                            : "text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
                            }`}
                    >
                        Avg Fee
                    </button>
                </div>
            </div>
            <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={formattedData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "#374151" : "#e5e7eb"} />
                        <XAxis dataKey="date" tick={{ fontSize: 12, fill: isDark ? "#9ca3af" : "#6b7280" }} tickLine={false} axisLine={false} />
                        <YAxis yAxisId="left" orientation="left" stroke="#1f77b4" tick={{ fontSize: 12, fill: isDark ? "#9ca3af" : "#6b7280" }} tickLine={false} axisLine={false} />
                        <YAxis yAxisId="right" orientation="right" stroke={metric === "totalFee" ? "#2ca02c" : "#ff7f0e"} tick={{ fontSize: 12, fill: isDark ? "#9ca3af" : "#6b7280" }} tickLine={false} axisLine={false} />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: isDark ? "#1f2937" : "#ffffff",
                                borderColor: isDark ? "#374151" : "#e5e7eb",
                                color: isDark ? "#ffffff" : "#000000"
                            }}
                        />
                        <Legend wrapperStyle={{ color: isDark ? "#9ca3af" : "#374151" }} />
                        <Bar yAxisId="left" dataKey="count" name="Tx Count" fill="#1f77b4" barSize={20} fillOpacity={0.6} />
                        <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey={metric}
                            name={metric === "totalFee" ? "Total Fees" : "Avg Fee"}
                            stroke={metric === "totalFee" ? "#2ca02c" : "#ff7f0e"}
                            strokeWidth={2}
                            dot={false}
                        />
                    </ComposedChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
