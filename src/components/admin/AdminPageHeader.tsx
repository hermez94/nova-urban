
import React from 'react';
import { Plus } from 'lucide-react';
import Link from 'next/link';

interface AdminPageHeaderProps {
    title: string;
    description?: string;
    actionLabel?: string;
    actionLink?: string;
}

export default function AdminPageHeader({ title, description, actionLabel, actionLink }: AdminPageHeaderProps) {
    return (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
                <h1 className="text-2xl font-bold text-[#1B4332] font-serif">{title}</h1>
                {description && <p className="text-gray-500 mt-1">{description}</p>}
            </div>
            {actionLabel && actionLink && (
                <Link
                    href={actionLink}
                    className="flex items-center justify-center gap-2 bg-[#2D6A4F] text-white px-5 py-2.5 rounded-lg hover:bg-[#1B4332] transition-colors font-medium shadow-sm"
                >
                    <Plus className="w-4 h-4" />
                    {actionLabel}
                </Link>
            )}
        </div>
    );
}
