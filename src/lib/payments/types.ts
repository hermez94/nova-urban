// Common types for payment gateway abstraction

export interface CustomerInfo {
    name: string;
    email: string;
    phone: string;
}

export interface CreateOrderRequest {
    amount: number; // Amount in smallest currency unit (paise for INR)
    currency?: string;
    orderId: string;
    customer: CustomerInfo;
    description?: string;
}

export interface CreateOrderResponse {
    success: boolean;
    gateway: 'razorpay' | 'cashfree';
    gatewayOrderId: string;
    amount: number;
    currency: string;
    // Gateway-specific data for frontend SDK
    gatewayData: {
        key?: string; // Razorpay key_id
        orderId?: string; // Razorpay order_id
        sessionId?: string; // Cashfree payment_session_id
        environment?: string; // Cashfree environment
    };
    error?: string;
}

export interface PaymentVerificationRequest {
    gateway: 'razorpay' | 'cashfree';
    orderId: string;
    // Razorpay specific
    razorpay_order_id?: string;
    razorpay_payment_id?: string;
    razorpay_signature?: string;
    // Cashfree specific
    cf_order_id?: string;
    cf_payment_id?: string;
}

export interface PaymentVerificationResponse {
    success: boolean;
    verified: boolean;
    transactionId?: string;
    paymentMethod?: string;
    error?: string;
}

// Data Mirroring Types
export interface FetchedPayment {
    gatewayId: string;    // Payment ID (e.g., pay_123)
    orderId?: string;     // Gateway Order ID
    amount: number;       // In paise (major unit * 100)
    currency: string;
    status: 'captured' | 'failed' | 'pending';
    email: string;
    contact: string;
    createdAt: Date;
    method?: string;      // card, upi, etc.
}

export interface PaymentGateway {
    name: 'razorpay' | 'cashfree';
    createOrder(request: CreateOrderRequest): Promise<CreateOrderResponse>;
    verifyPayment(request: PaymentVerificationRequest): Promise<PaymentVerificationResponse>;
    fetchCapturedPayments(days: number): Promise<FetchedPayment[]>;
}
