
"use client";

import { useEffect, useState } from "react";
import { fetchLandingData } from "@/lib/bitquery";
import StatsCards from "./network/StatsCards";
import ActivityChart from "./network/ActivityChart";
import LatestBlocks from "./network/LatestBlocks";
import LatestTransactions from "./network/LatestTransactions";
import TopMiners from "./network/TopMiners";

export default function NetworkOverview() {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadData() {
            try {
                const res = await fetchLandingData();
                setData(res);
            } catch (error) {
                console.error("Failed to fetch data", error);
            } finally {
                setLoading(false);
            }
        }
        loadData();
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    if (!data) {
        return <div className="text-center py-10 text-red-500">Failed to load network data.</div>;
    }

    const latestBlock = data.blocks?.data?.bitcoin?.blocks?.[0] || null;
    const historyData = data.history?.data?.bitcoin?.transactions || [];
    const blocks = data.blocks?.data?.bitcoin?.blocks || [];
    const transactions = data.txs?.data?.bitcoin?.transactions || [];
    const miners = data.miners?.data?.bitcoin?.outputs || [];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
            <div className="md:flex md:items-center md:justify-between">
                <div className="flex-1 min-w-0">
                    <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
                        Zcash Network Overview
                    </h2>
                </div>
            </div>

            <StatsCards latestBlock={latestBlock} />

            <ActivityChart data={historyData} />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <LatestBlocks blocks={blocks} />
                <LatestTransactions transactions={transactions} />
            </div>

            <TopMiners miners={miners} />
        </div>
    );
}
