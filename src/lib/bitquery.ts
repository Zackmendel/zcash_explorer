
import {
    QUERY_NETWORK_HISTORY,
    QUERY_LATEST_BLOCKS,
    QUERY_LATEST_TXS,
    QUERY_TOP_MINERS,
    QUERY_TX_DETAILS,
    QUERY_TX_INPUTS,
    QUERY_TX_OUTPUTS,
    QUERY_STATS,
    QUERY_TXS_PAGE,
    QUERY_INFLOW,
    QUERY_OUTFLOW,
    QUERY_GRAPH
} from './queries';

const BITQUERY_API_URL = "https://graphql.bitquery.io/";
const SERVER_API_KEY = process.env.BITQUERY_API_KEY;

async function fetchGraphQL(query: string, variables: any) {
    try {
        // Server-side: Direct call to Bitquery
        if (SERVER_API_KEY) {
            const response = await fetch(BITQUERY_API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-API-KEY': SERVER_API_KEY
                },
                body: JSON.stringify({ query, variables }),
                next: { revalidate: 60 }
            });

            if (!response.ok) {
                console.error(`API Error: ${response.status}`);
                return null;
            }

            const json = await response.json();
            return json;
        }

        // Client-side: Call our own Proxy API
        else {
            const response = await fetch("/api/graphql", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ query, variables })
            });

            if (!response.ok) {
                console.error(`Proxy API Error: ${response.status}`);
                return null;
            }

            const json = await response.json();
            return json;
        }
    } catch (error) {
        console.error("Connection Error:", error);
        return null;
    }
}

export async function fetchLandingData(network = "zcash") {
    const now = new Date();
    const till_iso = now.toISOString();
    const from_iso_24h = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString();
    const from_iso_30d = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString();

    const results: any = {};

    const queries = {
        history: fetchGraphQL(QUERY_NETWORK_HISTORY, { network, dateFormat: "%Y-%m-%d", from: from_iso_30d, till: till_iso }),
        blocks: fetchGraphQL(QUERY_LATEST_BLOCKS, { network, limit: 10, offset: 0, from: from_iso_24h, till: till_iso }),
        txs: fetchGraphQL(QUERY_LATEST_TXS, { network, limit: 10, offset: 0, from: from_iso_24h, till: till_iso }),
        miners: fetchGraphQL(QUERY_TOP_MINERS, { network, limit: 10, offset: 0, from: from_iso_24h, till: till_iso })
    };

    const keys = Object.keys(queries);
    const promises = Object.values(queries);
    const responses = await Promise.all(promises);

    keys.forEach((key, index) => {
        results[key] = responses[index];
    });

    return results;
}

export async function fetchTransactionDetails(hash: string, network = "zcash") {
    const results: any = {};

    const queries = {
        details: fetchGraphQL(QUERY_TX_DETAILS, { network, hash }),
        inputs: fetchGraphQL(QUERY_TX_INPUTS, { network, hash, limit: 20, offset: 0 }),
        outputs: fetchGraphQL(QUERY_TX_OUTPUTS, { network, hash, limit: 20, offset: 0 })
    };

    const keys = Object.keys(queries);
    const promises = Object.values(queries);
    const responses = await Promise.all(promises);

    keys.forEach((key, index) => {
        results[key] = responses[index];
    });

    return results;
}

export async function fetchAddressData(address: string, from_iso: string, till_iso: string, network = "zcash") {
    const results: any = {};

    const queries = {
        stats: fetchGraphQL(QUERY_STATS, { network, address }),
        txs: fetchGraphQL(QUERY_TXS_PAGE, { network, address, limit: 50, offset: 0, from: from_iso, till: till_iso }),
        inflow: fetchGraphQL(QUERY_INFLOW, { network, address, limit: 10, from: from_iso, till: till_iso }),
        outflow: fetchGraphQL(QUERY_OUTFLOW, { network, address, limit: 10, from: from_iso, till: till_iso }),
        graph: fetchGraphQL(QUERY_GRAPH, { network, address, inboundDepth: 1, outboundDepth: 1, limit: 20, from: from_iso, till: till_iso })
    };

    const keys = Object.keys(queries);
    const promises = Object.values(queries);
    const responses = await Promise.all(promises);

    keys.forEach((key, index) => {
        results[key] = responses[index];
    });

    return results;
}
