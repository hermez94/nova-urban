'use client';

import { useEffect, useState } from 'react';
import {
    CreditCard,
    Check,
    Loader2,
    AlertCircle,
    ExternalLink,
    Shield,
    Database,
    RefreshCw
} from 'lucide-react';

type GatewayType = 'razorpay' | 'cashfree';

interface GatewayInfo {
    id: GatewayType;
    name: string;
    description: string;
    logo: string;
    color: string;
    bgColor: string;
    docsUrl: string;
}

const gateways: GatewayInfo[] = [
    {
        id: 'razorpay',
        name: 'Razorpay',
        description: 'India\'s leading payment gateway with UPI, Cards, Netbanking & more',
        logo: '💳',
        color: 'text-blue-600',
        bgColor: 'bg-blue-50 border-blue-200',
        docsUrl: 'https://razorpay.com/docs/',
    },
    {
        id: 'cashfree',
        name: 'Cashfree',
        description: 'Fast & reliable payments with instant settlements',
        logo: '🏦',
        color: 'text-purple-600',
        bgColor: 'bg-purple-50 border-purple-200',
        docsUrl: 'https://docs.cashfree.com/',
    },
];

export default function PaymentSettingsPage() {
    const [activeGateway, setActiveGateway] = useState<GatewayType>('razorpay');
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [saveStatus, setSaveStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState('');

    // Sync State
    const [isSyncing, setIsSyncing] = useState(false);
    const [syncResult, setSyncResult] = useState<{ fetched: number; synced: number; errors: number } | null>(null);

    useEffect(() => {
        fetchActiveGateway();
    }, []);

    const fetchActiveGateway = async () => {
        try {
            const response = await fetch('/api/settings/payment-gateway');
            if (response.ok) {
                const data = await response.json();
                setActiveGateway(data.gateway);
            }
        } catch (error) {
            console.error('Failed to fetch gateway:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleGatewayChange = async (gateway: GatewayType) => {
        if (gateway === activeGateway) return;

        setIsSaving(true);
        setSaveStatus('idle');
        setErrorMessage('');

        try {
            const response = await fetch('/api/settings/payment-gateway', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ gateway }),
            });

            const data = await response.json();

            if (response.ok && data.success) {
                setActiveGateway(gateway);
                setSaveStatus('success');
                setTimeout(() => setSaveStatus('idle'), 3000);
            } else {
                setSaveStatus('error');
                setErrorMessage(data.error || 'Failed to update gateway');
            }
        } catch (error) {
            setSaveStatus('error');
            setErrorMessage('Network error. Please try again.');
        } finally {
            setIsSaving(false);
        }
    };

    const handleSyncData = async () => {
        setIsSyncing(true);
        setSyncResult(null);
        try {
            const response = await fetch('/api/admin/sync-data', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ days: 30 }),
            });
            const data = await response.json();
            if (data.success) {
                setSyncResult(data.details);
            }
        } catch (error) {
            console.error('Sync failed:', error);
            setErrorMessage('Failed to sync data');
            setSaveStatus('error');
        } finally {
            setIsSyncing(false);
        }
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-64">
                <Loader2 className="w-8 h-8 text-[#2D6A4F] animate-spin" />
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Payment Settings</h1>
                <p className="text-gray-500 mt-1">Configure your payment gateway for customer checkouts</p>
            </div>

            {saveStatus === 'success' && (
                <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <Check className="w-5 h-5 text-green-600" />
                    <p className="text-green-700 font-medium">Payment gateway updated successfully!</p>
                </div>
            )}

            {saveStatus === 'error' && (
                <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <AlertCircle className="w-5 h-5 text-red-600" />
                    <p className="text-red-700 font-medium">{errorMessage}</p>
                </div>
            )}

            {/* Gateway Selection Card */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="p-6 border-b">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-[#E8F5E9] rounded-lg">
                            <CreditCard className="w-5 h-5 text-[#2D6A4F]" />
                        </div>
                        <div>
                            <h2 className="text-lg font-semibold text-gray-900">Active Payment Gateway</h2>
                            <p className="text-sm text-gray-500">Select which gateway to use for all transactions</p>
                        </div>
                    </div>
                </div>

                <div className="p-6 space-y-4">
                    {gateways.map((gateway) => {
                        const isActive = activeGateway === gateway.id;
                        return (
                            <button
                                key={gateway.id}
                                onClick={() => handleGatewayChange(gateway.id)}
                                disabled={isSaving}
                                className={`w-full flex items-start gap-4 p-4 rounded-xl border-2 transition-all text-left
                  ${isActive ? `${gateway.bgColor} border-2` : 'bg-gray-50 border-gray-200 hover:border-gray-300'}
                  ${isSaving ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                            >
                                <span className="text-3xl">{gateway.logo}</span>
                                <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                        <h3 className={`font-semibold ${isActive ? gateway.color : 'text-gray-900'}`}>{gateway.name}</h3>
                                        {isActive && (
                                            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                                                <Check className="w-3 h-3" />Active
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-sm text-gray-500 mt-1">{gateway.description}</p>
                                    <a
                                        href={gateway.docsUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={(e) => e.stopPropagation()}
                                        className="inline-flex items-center gap-1 text-sm text-[#2D6A4F] hover:underline mt-2"
                                    >
                                        View Documentation<ExternalLink className="w-3 h-3" />
                                    </a>
                                </div>
                                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-1
                  ${isActive ? 'border-[#2D6A4F]' : 'border-gray-300'}`}>
                                    {isActive && <div className="w-2.5 h-2.5 rounded-full bg-[#2D6A4F]" />}
                                </div>
                            </button>
                        );
                    })}
                </div>

                {isSaving && (
                    <div className="px-6 pb-6">
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                            <Loader2 className="w-4 h-4 animate-spin" />Updating payment gateway...
                        </div>
                    </div>
                )}
            </div>

            {/* Data Mirroring Section */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="p-6 border-b">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-purple-50 rounded-lg">
                            <Database className="w-5 h-5 text-purple-600" />
                        </div>
                        <div>
                            <h2 className="text-lg font-semibold text-gray-900">Intelligent Data Mirroring</h2>
                            <p className="text-sm text-gray-500">Sync captured payments from gateways and auto-generate order history</p>
                        </div>
                    </div>
                </div>
                <div className="p-6">
                    <div className="flex items-start gap-4">
                        <div className="flex-1">
                            <h3 className="text-base font-medium text-gray-900">Sync Historical Data</h3>
                            <p className="text-sm text-gray-500 mt-1">
                                This will fetch "captured" payments from both Razorpay and Cashfree for the last 30 days.
                                Ghost orders will be generated for any payments not found in the database.
                            </p>
                        </div>
                        <button
                            onClick={handleSyncData}
                            disabled={isSyncing}
                            className="px-4 py-2 bg-purple-600 text-white text-sm font-medium rounded-lg hover:bg-purple-700 disabled:opacity-50 flex items-center gap-2"
                        >
                            {isSyncing ? (
                                <>
                                    <RefreshCw className="w-4 h-4 animate-spin" />
                                    Syncing...
                                </>
                            ) : (
                                <>
                                    <RefreshCw className="w-4 h-4" />
                                    Start Sync
                                </>
                            )}
                        </button>
                    </div>

                    {syncResult && (
                        <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                            <h4 className="text-sm font-semibold text-gray-900 mb-3">Sync Results</h4>
                            <div className="grid grid-cols-3 gap-4 text-center">
                                <div>
                                    <div className="text-2xl font-bold text-gray-900">{syncResult.fetched}</div>
                                    <div className="text-xs text-gray-500 uppercase tracking-wide">Fetched</div>
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-green-600">{syncResult.synced}</div>
                                    <div className="text-xs text-gray-500 uppercase tracking-wide">New Orders</div>
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-red-600">{syncResult.errors}</div>
                                    <div className="text-xs text-gray-500 uppercase tracking-wide">Errors</div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* API Configuration */}
            <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-amber-50 rounded-lg">
                        <Shield className="w-5 h-5 text-amber-600" />
                    </div>
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900">API Configuration</h2>
                        <p className="text-sm text-gray-500">Your API keys are securely stored in environment variables</p>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-4 bg-gray-50 rounded-lg">
                        <p className="text-sm font-medium text-gray-700">Razorpay</p>
                        <code className="text-xs text-gray-500 mt-1 block">RAZORPAY_KEY, RAZORPAY_SECRET</code>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                        <p className="text-sm font-medium text-gray-700">Cashfree</p>
                        <code className="text-xs text-gray-500 mt-1 block">CASHFREE_APP_ID, CASHFREE_SECRET</code>
                    </div>
                </div>

                <p className="text-xs text-gray-400 mt-4">
                    To update API keys, modify the <code className="bg-gray-100 px-1 rounded">.env</code> file and restart the server.
                </p>
            </div>
        </div>
    );
}
