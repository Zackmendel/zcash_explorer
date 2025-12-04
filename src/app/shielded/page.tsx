"use client";

import { Download, Github, Shield, Zap, Lock, Layers, Database, Terminal } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function ShieldedViewerPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
            {/* Hero Section */}
            <div className="text-center space-y-6">
                <div className="flex justify-center">
                    <div className="p-3 bg-zcash-100 dark:bg-zcash-900/30 rounded-full">
                        <Shield className="w-12 h-12 text-zcash-600 dark:text-zcash-400" />
                    </div>
                </div>
                <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl">
                    Zcash Shielded Viewer
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                    A modern, lightweight desktop application for managing and viewing Zcash (ZEC) shielded transaction history.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
                    <a
                        href="https://github.com/Zackmendel/zcash_viewer/releases/download/v0.1.0/tauri-app_0.1.0_x64-setup.exe"
                        className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-zcash-600 hover:bg-zcash-700 md:text-lg transition-colors shadow-lg hover:shadow-xl"
                    >
                        <Download className="w-5 h-5 mr-2" />
                        Download for Windows (.exe)
                    </a>
                    <a
                        href="https://github.com/Zackmendel/zcash_viewer/releases/download/v0.1.0/tauri-app_0.1.0_x64_en-US.msi"
                        className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-zcash-700 bg-zcash-100 hover:bg-zcash-200 dark:bg-zcash-900/50 dark:text-zcash-300 dark:hover:bg-zcash-900/70 md:text-lg transition-colors"
                    >
                        <Download className="w-5 h-5 mr-2" />
                        Download MSI (.msi)
                    </a>
                    <a
                        href="https://github.com/Zackmendel/zcash_viewer"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 dark:border-gray-600 text-base font-medium rounded-md text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 md:text-lg transition-colors"
                    >
                        <Github className="w-5 h-5 mr-2" />
                        View on GitHub
                    </a>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                    Version 0.1.0 • ~8MB • Open Source
                </p>
            </div>

            {/* Why Desktop? Section */}
            <div className="bg-yellow-50 dark:bg-yellow-900/10 border-l-4 border-yellow-400 p-6 rounded-r-lg">
                <div className="flex">
                    <div className="flex-shrink-0">
                        <Terminal className="h-6 w-6 text-yellow-600 dark:text-yellow-500" />
                    </div>
                    <div className="ml-3">
                        <h3 className="text-lg font-medium text-yellow-800 dark:text-yellow-200">
                            Why is this a desktop app?
                        </h3>
                        <div className="mt-2 text-yellow-700 dark:text-yellow-300">
                            <p>
                                Zcash is a privacy chain requiring complex cryptography. Integrating full shielded support directly into a web browser is challenging due to WASM limitations and dependency issues with <code>zingolib</code> and <code>webzjs</code>. This desktop application bypasses those limitations by running a native Rust backend, ensuring secure and reliable synchronization with the Zcash network.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white dark:bg-gray-800 shadow rounded-xl p-6 space-y-4">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                        <Zap className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">Fast "Light Wallet" Sync</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                        Connects to public lightwalletd servers to sync only data relevant to your keys. Supports "Wallet Birthday" scanning to skip years of history and sync in seconds, unlike full nodes that require 300GB+ of storage.
                    </p>
                </div>

                <div className="bg-white dark:bg-gray-800 shadow rounded-xl p-6 space-y-4">
                    <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                        <Lock className="w-6 h-6 text-green-600 dark:text-green-400" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">Privacy First</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                        Uses Zcash's zero-knowledge proof technology (via <code>zingolib</code>) to view shielded balances and transactions securely. Your viewing keys never leave your local machine.
                    </p>
                </div>

                <div className="bg-white dark:bg-gray-800 shadow rounded-xl p-6 space-y-4">
                    <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                        <Database className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">Dual Network Support</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                        Switch instantly between Testnet (safe for testing) and Mainnet (real funds) with completely separated databases. The backend instantly swaps context to prevent mixing.
                    </p>
                </div>

                <div className="bg-white dark:bg-gray-800 shadow rounded-xl p-6 space-y-4">
                    <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center">
                        <Layers className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">Detailed Analytics</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                        View Total Inflow vs. Outflow, inspect raw Transaction IDs (TXID) and Memos, and access raw backend logs for developer verification.
                    </p>
                </div>
            </div>

            {/* How to Use Section */}
            <div className="space-y-8">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center">How to Use</h2>
                <div className="space-y-12">
                    <div className="flex flex-col md:flex-row gap-8 items-center">
                        <div className="flex-1 space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-zcash-600 text-white flex items-center justify-center font-bold">1</div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Install & Launch</h3>
                            </div>
                            <p className="text-gray-600 dark:text-gray-300">
                                Download and install the application for your operating system. Upon launching, you'll be greeted by the landing page. Here you can choose your network (Mainnet or Testnet) and prepare to import your viewing key.
                            </p>
                        </div>
                        <div className="flex-1">
                            <Image
                                src="/images/zcash_app_1.png"
                                alt="Zcash Shielded Viewer Landing Page"
                                width={600}
                                height={400}
                                className="rounded-lg shadow-xl border border-gray-200 dark:border-gray-700"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row-reverse gap-8 items-center">
                        <div className="flex-1 space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-zcash-600 text-white flex items-center justify-center font-bold">2</div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Configure & Sync</h3>
                            </div>
                            <p className="text-gray-600 dark:text-gray-300">
                                Enter your Unified Full Viewing Key (UFVK) and the Wallet Birthday Block height. Click "Sync" to start the process. The app will connect to a lightwalletd server and securely scan for your transactions without exposing your private spending keys.
                            </p>
                        </div>
                        <div className="flex-1">
                            <Image
                                src="/images/zcash_app_2.png"
                                alt="Zcash Shielded Viewer Sync Configuration"
                                width={600}
                                height={400}
                                className="rounded-lg shadow-xl border border-gray-200 dark:border-gray-700"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row gap-8 items-center">
                        <div className="flex-1 space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-zcash-600 text-white flex items-center justify-center font-bold">3</div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white">View Details</h3>
                            </div>
                            <p className="text-gray-600 dark:text-gray-300">
                                Once synced, you'll see a high-level summary of your wallet history. Click on any inbound transaction to view extra details, including memos and raw transaction data.
                            </p>
                        </div>
                        <div className="flex-1">
                            <Image
                                src="/images/zcash_app_3.png"
                                alt="Zcash Shielded Viewer Transaction Details"
                                width={600}
                                height={400}
                                className="rounded-lg shadow-xl border border-gray-200 dark:border-gray-700"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* How It Works Section */}
            <div className="space-y-8">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center">Under the Hood</h2>
                <div className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-8 border border-gray-200 dark:border-gray-700">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="space-y-3">
                            <h4 className="text-lg font-semibold text-gray-900 dark:text-white">The "Lazy Sync" Fix</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                Implements a "Nuclear Option" logic: when requesting a scan from Block 0, the backend automatically deletes the local database to force a clean, cryptographic re-verification, ensuring no transaction is missed.
                            </p>
                        </div>
                        <div className="space-y-3">
                            <h4 className="text-lg font-semibold text-gray-900 dark:text-white">The Dependency Patch</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                Solves version conflicts by patching <code>Cargo.toml</code> to redirect all Zcash library requests to a specific commit hash (<code>3ba772c9b8</code>) compatible with the bleeding-edge <code>zingolib</code>.
                            </p>
                        </div>
                        <div className="space-y-3">
                            <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Hybrid Architecture</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                <strong>Frontend:</strong> React (Vite + TypeScript) for UI.<br />
                                <strong>Backend:</strong> Rust (Tauri v2) using <code>zingolib</code> and <code>librustzcash</code> for core logic.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer / License */}
            <div className="border-t border-gray-200 dark:border-gray-700 pt-8 text-center">
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                    This project is open-source and intended for educational and personal use.
                    <br />
                    <span className="font-medium text-yellow-600 dark:text-yellow-500">Disclaimer:</span> Zcash privacy relies on complex cryptography. While this viewer uses official libraries, always exercise caution when handling real funds and viewing keys.
                </p>
            </div>
        </div>
    );
}
