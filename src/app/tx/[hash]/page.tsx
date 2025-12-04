
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { fetchTransactionDetails } from "@/lib/bitquery";
import { ArrowLeft } from "lucide-react";

export default function TransactionDetailsPage() {
    const params = useParams();
    const hash = params.hash as string;
    const router = useRouter();
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadData() {
            if (!hash) return;
            try {
                const res = await fetchTransactionDetails(hash);
                setData(res);
            } catch (error) {
                console.error("Failed to fetch tx data", error);
            } finally {
                setLoading(false);
            }
        }
        loadData();
    }, [hash]);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-zcash-600"></div>
            </div>
        );
    }

    if (!data || !data.details?.data?.bitcoin?.transactions?.[0]) {
        return <div className="text-center py-10 text-red-500">Failed to load transaction data.</div>;
    }

    const tx = data.details.data.bitcoin.transactions[0];
    const inputs = data.inputs?.data?.bitcoin?.inputs || [];
    const outputs = data.outputs?.data?.bitcoin?.outputs || [];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <button
                onClick={() => router.back()}
                className="mb-6 inline-flex items-center text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
                <ArrowLeft className="w-4 h-4 mr-1" />
                Back
            </button>

            <div className="bg-white dark:bg-gray-800 shadow rounded-lg overflow-hidden mb-8">
                <div className="px-4 py-5 sm:px-6 border-b border-gray-200 dark:border-gray-700">
                    <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">Transaction Details</h3>
                    <p className="mt-1 max-w-2xl text-sm text-gray-500 dark:text-gray-400 break-all">{hash}</p>
                </div>
                <div className="px-4 py-5 sm:p-6">
                    <dl className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
                        <div className="sm:col-span-1">
                            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Block Height</dt>
                            <dd className="mt-1 text-sm text-gray-900 dark:text-white">{tx.block.height}</dd>
                        </div>
                        <div className="sm:col-span-1">
                            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Timestamp</dt>
                            <dd className="mt-1 text-sm text-gray-900 dark:text-white">{tx.block.timestamp.time}</dd>
                        </div>
                        <div className="sm:col-span-1">
                            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Fee</dt>
                            <dd className="mt-1 text-sm text-gray-900 dark:text-white">{tx.feeValue.toFixed(6)} ZEC</dd>
                        </div>
                        <div className="sm:col-span-1">
                            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Output</dt>
                            <dd className="mt-1 text-sm text-gray-900 dark:text-white">{tx.outputValue.toFixed(4)} ZEC</dd>
                        </div>
                    </dl>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white dark:bg-gray-800 shadow rounded-lg overflow-hidden">
                    <div className="px-4 py-5 sm:px-6 border-b border-gray-200 dark:border-gray-700">
                        <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">Inputs ({inputs.length})</h3>
                    </div>
                    <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                        {inputs.length === 0 ? (
                            <li className="px-4 py-4 text-sm text-gray-500 dark:text-gray-400">Coinbase (Mined)</li>
                        ) : (
                            inputs.map((input: any, idx: number) => (
                                <li key={idx} className="px-4 py-4">
                                    <div className="flex justify-between">
                                        <div className="text-sm font-medium text-zcash-600 dark:text-zcash-400 truncate w-2/3">
                                            {input.address ? input.address.address : "Shielded / Unknown"}
                                        </div>
                                        <div className="text-sm text-gray-900 dark:text-white">{input.value.toFixed(4)} ZEC</div>
                                    </div>
                                </li>
                            ))
                        )}
                    </ul>
                </div>

                <div className="bg-white dark:bg-gray-800 shadow rounded-lg overflow-hidden">
                    <div className="px-4 py-5 sm:px-6 border-b border-gray-200 dark:border-gray-700">
                        <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">Outputs ({outputs.length})</h3>
                    </div>
                    <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                        {outputs.map((output: any, idx: number) => (
                            <li key={idx} className="px-4 py-4">
                                <div className="flex justify-between">
                                    <div className="text-sm font-medium text-zcash-600 dark:text-zcash-400 truncate w-2/3">
                                        {output.address ? output.address.address : "Shielded / Unknown"}
                                    </div>
                                    <div className="text-sm text-gray-900 dark:text-white">{output.value.toFixed(4)} ZEC</div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}
