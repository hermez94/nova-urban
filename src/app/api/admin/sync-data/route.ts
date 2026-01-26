import { NextRequest, NextResponse } from 'next/server';
import { DataMirroringEngine } from '@/lib/mirroring/DataMirroringEngine';

// POST: Trigger data sync
export async function POST(request: NextRequest) {
    try {
        const engine = new DataMirroringEngine();

        // Default to 30 days history
        const body = await request.json().catch(() => ({}));
        const days = body.days || 30;

        const result = await engine.syncData(days);

        return NextResponse.json({
            success: true,
            message: `Sync complete. Fetched: ${result.fetched}, Synced: ${result.synced}, Errors: ${result.errors}`,
            details: result,
        });
    } catch (error) {
        console.error('Data Sync Error:', error);
        return NextResponse.json(
            {
                success: false,
                error: error instanceof Error ? error.message : 'Internal Server Error'
            },
            { status: 500 }
        );
    }
}
