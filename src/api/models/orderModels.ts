export interface ApiOrderResponse {
    status: string;
    data: {
        orderId: string;
        orderNumber: string;
        customerName: string;
        contactInfo: {
            email?: string;
            phoneNumber: string;
            countryCode?: string;
        };
        beverages: Array<{
            beverageId: string;
            size: string;
            quantity: number;
        }>;
        total: number;
    }
}

export interface OrderRequestModel {
    customerName: string;
    contactInfo: {
        email?: string;
        phoneNumber: string;
        countryCode?: string;
    };
    beverages: Array<{
        beverageId: string;
        size: string;
        quantity: number;
    }>;
    total: number;
}

export interface BeverageOrderInfo {
    beverageId: string;
    beverageName: string;
    size: string;
    oz: number;
    quantity: number;
}
