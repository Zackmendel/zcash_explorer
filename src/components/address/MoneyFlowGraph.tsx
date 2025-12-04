
"use client";

import React, { useEffect } from 'react';
import ReactFlow, {
    Node,
    Edge,
    Background,
    Controls,
    MiniMap,
    useNodesState,
    useEdgesState,
    MarkerType,
    Position,
} from 'reactflow';
import 'reactflow/dist/style.css';

interface MoneyFlowGraphProps {
    data: any;
    address: string;
}

export default function MoneyFlowGraph({ data, address }: MoneyFlowGraphProps) {
    const [nodes, setNodes, onNodesChange] = useNodesState([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);

    useEffect(() => {
        if (!data) return;

        const inbound = data.inbound || [];
        const outbound = data.outbound || [];

        const newNodes: Node[] = [];
        const newEdges: Edge[] = [];

        // Central Node
        newNodes.push({
            id: 'center',
            data: { label: `Target\n${address.substring(0, 6)}...` },
            position: { x: 0, y: 0 },
            style: {
                background: '#f59e0b',
                color: 'white',
                borderRadius: '50%',
                width: 100,
                height: 100,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                fontSize: '12px',
                fontWeight: 'bold',
                border: '2px solid #fff',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            },
            sourcePosition: Position.Right,
            targetPosition: Position.Left,
        });

        // Aggregate Inbound
        const inMap: Record<string, { amount: number, annotation: string | null }> = {};
        inbound.forEach((item: any) => {
            const sender = item.sender.address;
            if (!inMap[sender]) {
                inMap[sender] = { amount: 0, annotation: item.sender.annotation };
            }
            inMap[sender].amount += item.amount;
        });

        let yOffset = -((Object.keys(inMap).length * 100) / 2);
        Object.entries(inMap).forEach(([sender, info], index) => {
            const id = `in-${sender}`;
            const label = info.annotation || `${sender.substring(0, 6)}...`;

            newNodes.push({
                id,
                data: { label: `${label}\n${info.amount.toFixed(2)} ZEC` },
                position: { x: -350, y: yOffset + index * 100 },
                sourcePosition: Position.Right,
                style: {
                    background: '#dcfce7',
                    border: '1px solid #16a34a',
                    fontSize: '11px',
                    width: 140,
                    padding: '10px',
                    borderRadius: '8px',
                    color: '#14532d',
                    fontWeight: 500
                },
            });

            newEdges.push({
                id: `e-${id}-center`,
                source: id,
                target: 'center',
                label: `${info.amount.toFixed(2)}`,
                animated: true,
                style: { stroke: '#16a34a', strokeWidth: Math.max(1, Math.min(5, info.amount / 10)) },
                markerEnd: { type: MarkerType.ArrowClosed, color: '#16a34a' },
            });
        });

        // Aggregate Outbound
        const outMap: Record<string, { amount: number, annotation: string | null }> = {};
        outbound.forEach((item: any) => {
            const receiver = item.receiver.address;
            if (!outMap[receiver]) {
                outMap[receiver] = { amount: 0, annotation: item.receiver.annotation };
            }
            outMap[receiver].amount += item.amount;
        });

        yOffset = -((Object.keys(outMap).length * 100) / 2);
        Object.entries(outMap).forEach(([receiver, info], index) => {
            const id = `out-${receiver}`;
            const label = info.annotation || `${receiver.substring(0, 6)}...`;

            newNodes.push({
                id,
                data: { label: `${label}\n${info.amount.toFixed(2)} ZEC` },
                position: { x: 350, y: yOffset + index * 100 },
                targetPosition: Position.Left,
                style: {
                    background: '#fee2e2',
                    border: '1px solid #dc2626',
                    fontSize: '11px',
                    width: 140,
                    padding: '10px',
                    borderRadius: '8px',
                    color: '#7f1d1d',
                    fontWeight: 500
                },
            });

            newEdges.push({
                id: `e-center-${id}`,
                source: 'center',
                target: id,
                label: `${info.amount.toFixed(2)}`,
                animated: true,
                style: { stroke: '#dc2626', strokeWidth: Math.max(1, Math.min(5, info.amount / 10)) },
                markerEnd: { type: MarkerType.ArrowClosed, color: '#dc2626' },
            });
        });

        setNodes(newNodes);
        setEdges(newEdges);
    }, [data, address, setNodes, setEdges]);

    if (!data || (!data.inbound?.length && !data.outbound?.length)) {
        return (
            <div className="h-[400px] w-full bg-gray-50 dark:bg-gray-800 border dark:border-gray-700 rounded-lg flex flex-col items-center justify-center text-gray-500">
                <p>No transparent connections found.</p>
                <p className="text-xs mt-2">Shielded transactions are not visible.</p>
            </div>
        )
    }

    return (
        <div className="h-[600px] w-full bg-gray-50 dark:bg-gray-900 border dark:border-gray-700 rounded-lg relative">
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                fitView
            >
                <Background />
                <Controls />
                <MiniMap style={{ background: '#f8fafc' }} />
            </ReactFlow>
            <div className="absolute bottom-4 left-4 bg-white/90 dark:bg-gray-800/90 p-2 rounded shadow text-xs">
                <div className="flex items-center mb-1"><div className="w-3 h-3 bg-green-100 border border-green-600 mr-2 rounded"></div> Source</div>
                <div className="flex items-center mb-1"><div className="w-3 h-3 bg-orange-500 border border-white mr-2 rounded-full"></div> Target</div>
                <div className="flex items-center"><div className="w-3 h-3 bg-red-100 border border-red-600 mr-2 rounded"></div> Destination</div>
            </div>
        </div>
    );
}
