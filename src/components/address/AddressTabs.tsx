
"use client";

import { useState } from "react";
import { clsx } from "clsx";
import Link from "next/link";
import { SimpleBarChart, DualAxisChart, SimplePieChart } from "./AddressCharts";
import MoneyFlowGraph from "./MoneyFlowGraph";

interface AddressTabsProps {
    data: any;
    address: string;
}

export default function AddressTabs({ data, address }: AddressTabsProps) {
    const [activeTab, setActiveTab] = useState("transactions");

    const tabs = [
        { id: "transactions", name: "Transactions" },
        { id: "inflow", name: "Inflow" },
        { id: "outflow", name: "Outflow" },
        { id: "graph", name: "Money Graph" },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case "transactions":
                const txs = data.txs?.data?.bitcoin?.transactions || [];
                const txStats = data.txs?.data?.bitcoin?.stats || [];
                const formattedTxStats = txStats.map((item: any) => ({ ...item, date: item.date.date }));
                const totalTxCount = txStats.reduce((acc: number, item: any) => acc + item.count, 0);

                return (
                    <div className="space-y-6">
                        {/* 1. Total Transactions Card */}
                        <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
                            <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Total Transactions</h4>
                            <p className="text-3xl font-bold text-zcash-600">{totalTxCount}</p>
                        </div>

                        {/* 2. Charts (Reordered to Top) */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <SimpleBarChart data={formattedTxStats} xKey="date" yKey="count" title="Transactions By Date" color="#1f77b4" />
                            <SimpleBarChart data={formattedTxStats} xKey="date" yKey="feeValue" title="Gas Spent By Date" color="#ff7f0e" />
                        </div>

                        {/* 3. Transactions Table */}
                        <div className="bg-white dark:bg-gray-800 shadow rounded-lg overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                    <thead className="bg-gray-50 dark:bg-gray-700">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Time</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Hash</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Inputs</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Outputs</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                                        {txs.map((tx: any) => (
                                            <tr key={tx.hash}>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{tx.block.timestamp.time}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-zcash-600 truncate max-w-xs">
                                                    <Link href={`/tx/${tx.hash}`} className="hover:underline">
                                                        {tx.hash}
                                                    </Link>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{tx.inputCount}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{tx.outputCount}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                );
            case "inflow":
                const inStats = data.inflow?.data?.bitcoin?.stats || [];
                const inTypes = data.inflow?.data?.bitcoin?.types || [];
                const inLatest = data.inflow?.data?.bitcoin?.latest || [];
                const formattedInStats = inStats.map((item: any) => ({ ...item, date: item.date.date }));
                const formattedInTypes = inTypes.map((item: any) => ({ type: item.outputScriptType.type, value: item.value }));

                return (
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            <div className="lg:col-span-2">
                                <DualAxisChart data={formattedInStats} xKey="date" barKey="value" lineKey="count" title="Inbound (Volume vs Count)" barColor="green" />
                            </div>
                            <div>
                                <SimplePieChart data={formattedInTypes} nameKey="type" valueKey="value" title="Inbound Types" />
                            </div>
                        </div>
                        <div className="bg-white dark:bg-gray-800 shadow rounded-lg overflow-hidden">
                            <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700"><h3 className="text-lg font-medium text-gray-900 dark:text-white">Latest Inbound</h3></div>
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                    <thead className="bg-gray-50 dark:bg-gray-700">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Time</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Amount</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Type</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Hash</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                                        {inLatest.map((item: any, idx: number) => (
                                            <tr key={idx}>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{item.block.timestamp.time}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 font-medium">+{item.value.toFixed(4)} ZEC</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{item.outputScriptType.type}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400 truncate max-w-xs">
                                                    <Link href={`/tx/${item.transaction.hash}`} className="hover:underline text-zcash-600 dark:text-zcash-400">
                                                        {item.transaction.hash}
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                );
            case "outflow":
                const outStats = data.outflow?.data?.bitcoin?.stats || [];
                const outTypes = data.outflow?.data?.bitcoin?.types || [];
                const outLatest = data.outflow?.data?.bitcoin?.latest || [];
                const formattedOutStats = outStats.map((item: any) => ({ ...item, date: item.date.date }));

                const totalOutVol = outTypes.reduce((acc: number, item: any) => acc + item.value, 0);
                const totalOutCount = outTypes.reduce((acc: number, item: any) => acc + item.count, 0);

                return (
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            <div className="lg:col-span-2">
                                <DualAxisChart data={formattedOutStats} xKey="date" barKey="value" lineKey="count" title="Outbound (Volume vs Count)" barColor="red" />
                            </div>
                            <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 flex flex-col justify-center">
                                <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Outbound Summary</h4>
                                <div className="mb-4">
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Total Volume Sent</p>
                                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalOutVol.toFixed(4)} ZEC</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Total Count</p>
                                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalOutCount}</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-gray-800 shadow rounded-lg overflow-hidden">
                            <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700"><h3 className="text-lg font-medium text-gray-900 dark:text-white">Latest Outbound</h3></div>
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                    <thead className="bg-gray-50 dark:bg-gray-700">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Time</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Amount</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Hash</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                                        {outLatest.map((item: any, idx: number) => (
                                            <tr key={idx}>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{item.block.timestamp.time}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600 font-medium">-{item.value.toFixed(4)} ZEC</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400 truncate max-w-xs">
                                                    <Link href={`/tx/${item.transaction.hash}`} className="hover:underline text-zcash-600 dark:text-zcash-400">
                                                        {item.transaction.hash}
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                );
            case "graph":
                return <MoneyFlowGraph data={data.graph?.data?.bitcoin} address={address} />;
            default:
                return null;
        }
    };

    return (
        <div>
            <div className="border-b border-gray-200 dark:border-gray-700 mb-6">
                <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={clsx(
                                activeTab === tab.id
                                    ? "border-zcash-500 text-zcash-600 dark:text-zcash-400"
                                    : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300",
                                "whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm"
                            )}
                        >
                            {tab.name}
                        </button>
                    ))}
                </nav>
            </div>
            {renderContent()}
        </div>
    );
}
