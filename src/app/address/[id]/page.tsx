
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { fetchAddressData } from "@/lib/bitquery";
import AddressStats from "@/components/address/AddressStats";
import AddressTabs from "@/components/address/AddressTabs";

export default function AddressDetailsPage() {
    const params = useParams();
    const address = params.id as string;
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadData() {
            if (!address) return;

            const now = new Date();
            const till_iso = now.toISOString();
            const from_iso = new Date(2023, 0, 1).toISOString(); // Default to 2023-01-01 as per python script

            try {
                const res = await fetchAddressData(address, from_iso, till_iso);
                setData(res);
            } catch (error) {
                console.error("Failed to fetch address data", error);
            } finally {
                setLoading(false);
            }
        }
        loadData();
    }, [address]);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-zcash-600"></div>
            </div>
        );
    }

    if (!data) {
        return <div className="text-center py-10 text-red-500">Failed to load address data.</div>;
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <AddressStats stats={data.stats} address={address} />
            <AddressTabs data={data} address={address} />
        </div>
    );
}
