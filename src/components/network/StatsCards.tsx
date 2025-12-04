
"use client";

import { motion } from "framer-motion";
import { clsx } from "clsx";

interface StatsCardsProps {
    latestBlock: {
        height: number;
        difficulty: number;
        blockSize: number;
        transactionCount: number;
    } | null;
}

export default function StatsCards({ latestBlock }: StatsCardsProps) {
    if (!latestBlock) return null;

    const stats = [
        { name: "Latest Block Height", value: latestBlock.height.toLocaleString(), color: "bg-blue-500" },
        { name: "Difficulty", value: latestBlock.difficulty.toExponential(2), color: "bg-purple-500" },
        { name: "Block Size", value: `${(latestBlock.blockSize / 1000).toFixed(1)} kB`, color: "bg-green-500" },
        { name: "Tx Count (Latest)", value: latestBlock.transactionCount, color: "bg-orange-500" },
    ];

    return (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((item, index) => (
                <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg"
                >
                    <div className="p-5">
                        <div className="flex items-center">
                            <div className={clsx("flex-shrink-0 rounded-md p-3", item.color)}>
                                {/* Icon placeholder or just color block */}
                                <div className="h-6 w-6 text-white" />
                            </div>
                            <div className="ml-5 w-0 flex-1">
                                <dl>
                                    <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">{item.name}</dt>
                                    <dd>
                                        <div className="text-lg font-medium text-gray-900 dark:text-white">{item.value}</div>
                                    </dd>
                                </dl>
                            </div>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
