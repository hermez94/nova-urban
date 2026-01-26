
import React from 'react';

type StatusType = 'success' | 'warning' | 'error' | 'info' | 'default';

interface StatusBadgeProps {
    status: string;
    type?: StatusType;
}

export default function StatusBadge({ status, type = 'default' }: StatusBadgeProps) {
    const getColors = () => {
        // Map common statuses to types if type is default
        const s = status.toLowerCase();
        if (s === 'delivered' || s === 'completed' || s === 'success' || s === 'paid') return 'text-green-700 bg-green-100 border-green-200';
        if (s === 'processing' || s === 'pending' || s === 'in transit') return 'text-blue-700 bg-blue-100 border-blue-200';
        if (s === 'cancelled' || s === 'failed' || s === 'refunded') return 'text-red-700 bg-red-100 border-red-200';
        if (s === 'out of stock') return 'text-orange-700 bg-orange-100 border-orange-200';

        // Fallback or explicit type
        switch (type) {
            case 'success': return 'text-green-700 bg-green-100 border-green-200';
            case 'warning': return 'text-orange-700 bg-orange-100 border-orange-200';
            case 'error': return 'text-red-700 bg-red-100 border-red-200';
            case 'info': return 'text-blue-700 bg-blue-100 border-blue-200';
            default: return 'text-gray-700 bg-gray-100 border-gray-200';
        }
    };

    return (
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${getColors()} uppercase tracking-wide`}>
            {status}
        </span>
    );
}
