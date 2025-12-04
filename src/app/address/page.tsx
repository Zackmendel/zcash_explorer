
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export default function AddressSearchPage() {
    const [address, setAddress] = useState("t1Qfn52D2TGCAC75aBEKiWkozeJgaQsR638");
    const router = useRouter();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (address.trim()) {
            router.push(`/address/${address.trim()}`);
        }
    };

    return (
        <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-start pt-32 bg-gray-50 dark:bg-gray-900 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
            <div className="max-w-lg w-full space-y-10">
                <div>
                    <h2 className="mt-6 text-center text-4xl font-extrabold text-gray-900 dark:text-white">
                        Inspect Zcash Address
                    </h2>
                    <p className="mt-4 text-center text-lg text-gray-600 dark:text-gray-400">
                        Enter a transparent Zcash address to view analytics.
                    </p>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleSearch}>
                    <div className="rounded-md shadow-sm -space-y-px">
                        <div>
                            <label htmlFor="address" className="sr-only">
                                Zcash Address
                            </label>
                            <input
                                id="address"
                                name="address"
                                type="text"
                                required
                                className="appearance-none rounded-md relative block w-full px-4 py-4 border border-gray-300 dark:border-gray-700 placeholder-gray-500 dark:placeholder-gray-400 text-gray-900 dark:text-white bg-white dark:bg-gray-800 focus:outline-none focus:ring-zcash-500 focus:border-zcash-500 focus:z-10 text-lg"
                                placeholder="Zcash Address (e.g. t1...)"
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                            />
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-lg font-medium rounded-md text-white bg-zcash-600 hover:bg-zcash-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-zcash-500 dark:focus:ring-offset-gray-900"
                        >
                            <span className="absolute left-0 inset-y-0 flex items-center pl-3">
                                <Search className="h-6 w-6 text-zcash-200 group-hover:text-zcash-100" aria-hidden="true" />
                            </span>
                            Analyze Address
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
