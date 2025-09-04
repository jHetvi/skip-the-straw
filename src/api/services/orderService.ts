import { mockOrders } from '../mockData';
import { delay, API_CONFIG, ENDPOINTS } from '../config';
import { Order, OrderConfirmation, OrderData } from '../../shared/types/types';
import { getOzBySize } from '../../shared/constants/beverages';
import { fetchBeverageById } from './beverageService';
import {
    ApiOrderResponse,
    BeverageOrderInfo,
    OrderRequestModel
} from '../models/orderModels';

const getBeverageNameById = async (beverageId: string): Promise<string> => {
    try {
        const beverage = await fetchBeverageById(beverageId);
        return beverage.name;
    } catch (error) {
        return 'Unknown Beverage';
    }
};

const createBeverageInfo = async (items: OrderData['items']): Promise<BeverageOrderInfo[]> => {
    const beveragePromises = items.map(async (item) => ({
        beverageId: item.beverage.id,
        beverageName: await getBeverageNameById(item.beverage.id),
        size: item.sizeName,
        oz: getOzBySize(item.sizeName),
        quantity: item.quantity
    }));

    return Promise.all(beveragePromises);
};

let localOrderIdCounter = 1000;

export const submitOrder = async (orderData: OrderData): Promise<OrderConfirmation> => {
    try {

        if (!orderData.customerName || !orderData.contactInfo || !orderData.items || orderData.items.length === 0) {
            throw new Error('Invalid order data. Please provide customer name, contact info, and at least one item.');
        }

        if (API_CONFIG.useMock) {
            await delay(API_CONFIG.mockDelay);
            const newOrder: Order = {
                id: `ORD-${localOrderIdCounter++}`,
                items: orderData.items,
                totalAmount: orderData.totalAmount,
                date: new Date().toISOString(),
                customerName: orderData.customerName,
                contactInfo: {
                    email: orderData.contactInfo.email,
                    phoneNumber: orderData.contactInfo.phoneNumber,
                    countryCode: orderData.contactInfo.countryCode
                }
            };
            mockOrders.push(newOrder);
            return {
                orderId: newOrder.id,
                orderNumber: newOrder.id,
                customerName: newOrder.customerName,
                contactInfo: newOrder.contactInfo,
                beverages: await createBeverageInfo(orderData.items),
                total: orderData.totalAmount,
                timestamp: newOrder.date
            };
        } else {
            const requestData: OrderRequestModel = {
                customerName: orderData.customerName,
                contactInfo: {
                    email: orderData.contactInfo.email,
                    phoneNumber: orderData.contactInfo.phoneNumber,
                    countryCode: orderData.contactInfo.countryCode
                },
                beverages: orderData.items.map(item => ({
                    beverageId: item.beverage.id,
                    size: item.sizeName,
                    quantity: item.quantity
                })),
                total: orderData.totalAmount
            };


            const response = await fetch(`${API_CONFIG.baseURL}${ENDPOINTS.orders}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(requestData),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data: ApiOrderResponse = await response.json();
            const beveragePromises = data.data.beverages.map(async (beverage) => ({
                beverageId: beverage.beverageId,
                beverageName: await getBeverageNameById(beverage.beverageId),
                size: beverage.size,
                oz: getOzBySize(beverage.size),
                quantity: beverage.quantity
            }));

            const beverageInfo = await Promise.all(beveragePromises);

            return {
                orderId: data.data.orderId,
                orderNumber: data.data.orderNumber,
                customerName: data.data.customerName,
                contactInfo: data.data.contactInfo,
                beverages: beverageInfo,
                total: data.data.total,
                timestamp: new Date().toISOString()
            };
        }
    } catch (error) {
        await delay(API_CONFIG.mockDelay);
        const mockOrderId = `ORD-${localOrderIdCounter++}`;
        const timestamp = new Date().toISOString();

        return {
            orderId: mockOrderId,
            orderNumber: mockOrderId,
            customerName: orderData.customerName,
            contactInfo: orderData.contactInfo,
            beverages: await createBeverageInfo(orderData.items),
            total: orderData.totalAmount,
            timestamp
        };
    }
};
