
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
    PieChart,
    Pie,
    Cell,
} from "recharts";

import { useTheme } from "next-themes";

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

export function SimpleBarChart({ data, xKey, yKey, title, color }: any) {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    if (!data || data.length === 0) return null;
    return (
        <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-4">
            <h4 className="text-md font-medium text-gray-900 dark:text-white mb-2">{title}</h4>
            <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "#374151" : "#e5e7eb"} />
                        <XAxis dataKey={xKey} tick={{ fontSize: 10, fill: isDark ? "#9ca3af" : "#6b7280" }} />
                        <YAxis tick={{ fontSize: 10, fill: isDark ? "#9ca3af" : "#6b7280" }} />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: isDark ? "#1f2937" : "#ffffff",
                                borderColor: isDark ? "#374151" : "#e5e7eb",
                                color: isDark ? "#ffffff" : "#000000"
                            }}
                        />
                        <Bar dataKey={yKey} fill={color} />
                    </ComposedChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}

export function DualAxisChart({ data, xKey, barKey, lineKey, title, barColor }: any) {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    if (!data || data.length === 0) return null;
    return (
        <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-4">
            <h4 className="text-md font-medium text-gray-900 dark:text-white mb-2">{title}</h4>
            <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "#374151" : "#e5e7eb"} />
                        <XAxis dataKey={xKey} tick={{ fontSize: 10, fill: isDark ? "#9ca3af" : "#6b7280" }} />
                        <YAxis yAxisId="left" orientation="left" stroke={barColor} tick={{ fontSize: 10, fill: isDark ? "#9ca3af" : "#6b7280" }} />
                        <YAxis yAxisId="right" orientation="right" stroke={isDark ? "#9ca3af" : "#000"} tick={{ fontSize: 10, fill: isDark ? "#9ca3af" : "#6b7280" }} />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: isDark ? "#1f2937" : "#ffffff",
                                borderColor: isDark ? "#374151" : "#e5e7eb",
                                color: isDark ? "#ffffff" : "#000000"
                            }}
                        />
                        <Legend wrapperStyle={{ color: isDark ? "#9ca3af" : "#374151" }} />
                        <Bar yAxisId="left" dataKey={barKey} name="Volume (ZEC)" fill={barColor} opacity={0.6} />
                        <Line yAxisId="right" type="monotone" dataKey={lineKey} name="Count" stroke={isDark ? "#d1d5db" : "#000"} dot={false} strokeWidth={2} />
                    </ComposedChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}

export function SimplePieChart({ data, nameKey, valueKey, title }: any) {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    if (!data || data.length === 0) return null;
    return (
        <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-4">
            <h4 className="text-md font-medium text-gray-900 dark:text-white mb-2">{title}</h4>
            <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            fill="#8884d8"
                            paddingAngle={5}
                            dataKey={valueKey}
                            nameKey={nameKey}
                            label
                        >
                            {data.map((entry: any, index: number) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{
                                backgroundColor: isDark ? "#1f2937" : "#ffffff",
                                borderColor: isDark ? "#374151" : "#e5e7eb",
                                color: isDark ? "#ffffff" : "#000000"
                            }}
                        />
                        <Legend wrapperStyle={{ color: isDark ? "#9ca3af" : "#374151" }} />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
