import { NextResponse } from 'next/server';

const BITQUERY_API_URL = "https://graphql.bitquery.io/";
const BITQUERY_API_KEY = process.env.BITQUERY_API_KEY;

export async function POST(request: Request) {
    if (!BITQUERY_API_KEY) {
        return NextResponse.json({ error: 'Server configuration error: Missing API Key' }, { status: 500 });
    }

    try {
        const body = await request.json();
        const { query, variables } = body;

        const response = await fetch(BITQUERY_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-API-KEY': BITQUERY_API_KEY
            },
            body: JSON.stringify({ query, variables }),
        });

        if (!response.ok) {
            return NextResponse.json({ error: `Upstream API Error: ${response.status}` }, { status: response.status });
        }

        const data = await response.json();
        return NextResponse.json(data);

    } catch (error) {
        console.error("Proxy Error:", error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
