
"use client";

interface AddressStatsProps {
    stats: any;
    address: string;
}

export default function AddressStats({ stats, address }: AddressStatsProps) {
    if (!stats || !stats.data) return null;

    const s_in = stats.data.bitcoin.inputs[0] || {};
    const s_out = stats.data.bitcoin.outputs[0] || {};

    const total_rx = s_out.value || 0;
    const total_sent = s_in.value || 0;
    const balance = total_rx - total_sent;

    return (
        <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 mb-8">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 break-all">Address: {address}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200 dark:border-green-800">
                    <p className="text-sm text-green-600 dark:text-green-400 font-medium">Total Received</p>
                    <p className="text-2xl font-bold text-green-900 dark:text-green-100">{total_rx.toLocaleString(undefined, { minimumFractionDigits: 4 })} ZEC</p>
                </div>
                <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border border-red-200 dark:border-red-800">
                    <p className="text-sm text-red-600 dark:text-red-400 font-medium">Total Sent</p>
                    <p className="text-2xl font-bold text-red-900 dark:text-red-100">{total_sent.toLocaleString(undefined, { minimumFractionDigits: 4 })} ZEC</p>
                </div>
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                    <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">Current Balance</p>
                    <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">{balance.toLocaleString(undefined, { minimumFractionDigits: 4 })} ZEC</p>
                </div>
            </div>
        </div>
    );
}
