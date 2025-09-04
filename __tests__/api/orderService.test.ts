import { submitOrder } from '../../src/api/services/orderService';
import { fetchBeverageById } from '../../src/api/services/beverageService';
import { mockBeverages } from '../../src/api/mockData';
import { API_CONFIG } from '../../src/api/config';

// Mock dependencies
jest.mock('../../src/api/services/beverageService', () => ({
  fetchBeverageById: jest.fn()
}));

// Mock the global fetch
global.fetch = jest.fn();

// Save original config
const originalConfig = { ...API_CONFIG };

describe('Order API Service', () => {
  beforeEach(() => {
    // Reset mocks
    jest.resetAllMocks();
    
    // Reset API config
    Object.assign(API_CONFIG, originalConfig);
    
    // Set useMock to true for tests
    API_CONFIG.useMock = true;
    
    // Mock fetchBeverageById to return a beverage
    (fetchBeverageById as jest.Mock).mockImplementation(async (id) => {
      const beverage = mockBeverages.find(b => b.id.toString() === id.toString());
      if (!beverage) {
        throw new Error('Beverage not found');
      }
      return {
        id: beverage.id.toString(),
        name: beverage.name,
        price: beverage.sizes[0].price,
        // Include other properties as needed
      };
    });
  });

  describe('submitOrder', () => {
    it('should submit an order and return order confirmation with mock data', async () => {
      const mockBeverage = mockBeverages[0];
      
      const orderData = {
        customerName: 'Test Customer',
        contactInfo: {
          phoneNumber: '1234567890',
          email: 'test@example.com',
          countryCode: '+1'
        },
        items: [
          {
            beverage: {
              id: mockBeverage.id.toString(),
              name: mockBeverage.name,
              price: mockBeverage.sizes[0].price,
              // Include other required properties
              image: mockBeverage.imageUrl,
              description: mockBeverage.description,
              ingredients: mockBeverage.ingredients,
              nutritionalInfo: mockBeverage.nutritionalInfo,
              available: mockBeverage.available,
              popular: mockBeverage.popular,
              ecoFriendly: mockBeverage.ecoFriendly,
              category: mockBeverage.category,
              quantity: 1,
              sizes: mockBeverage.sizes
            },
            quantity: 2,
            sizeName: 'Medium'
          }
        ],
        totalAmount: mockBeverage.sizes[0].price * 2
      };
      
      const confirmation = await submitOrder(orderData);
      
      expect(confirmation).toBeDefined();
      expect(confirmation.customerName).toEqual(orderData.customerName);
      expect(confirmation.total).toEqual(orderData.totalAmount);
      expect(confirmation.beverages).toHaveLength(1);
      expect(confirmation.beverages[0].beverageId).toEqual(mockBeverage.id.toString());
      expect(confirmation.orderId).toMatch(/^ORD-/);
    });

    it('should handle real API order submission', async () => {
      // Configure for real API
      API_CONFIG.useMock = false;
      
      const mockBeverage = mockBeverages[0];
      
      const orderData = {
        customerName: 'Test Customer',
        contactInfo: {
          phoneNumber: '1234567890',
          email: 'test@example.com',
          countryCode: '+1'
        },
        items: [
          {
            beverage: {
              id: mockBeverage.id.toString(),
              name: mockBeverage.name,
              price: mockBeverage.sizes[0].price,
              // Include other required properties
              image: mockBeverage.imageUrl,
              description: mockBeverage.description,
              ingredients: mockBeverage.ingredients,
              nutritionalInfo: mockBeverage.nutritionalInfo,
              available: mockBeverage.available,
              popular: mockBeverage.popular,
              ecoFriendly: mockBeverage.ecoFriendly,
              category: mockBeverage.category,
              quantity: 1,
              sizes: mockBeverage.sizes
            },
            quantity: 2,
            sizeName: 'Medium'
          }
        ],
        totalAmount: mockBeverage.sizes[0].price * 2
      };
      
      // Mock successful API response
      const mockResponse = {
        status: 'success',
        data: {
          orderId: 'API-123',
          orderNumber: 'ORDER-123',
          customerName: orderData.customerName,
          contactInfo: orderData.contactInfo,
          beverages: orderData.items.map(item => ({
            beverageId: item.beverage?.id || '',
            size: item.sizeName,
            quantity: item.quantity
          })),
          total: orderData.totalAmount
        }
      };
      
      // Setup fetch mock
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse
      });
      
      const confirmation = await submitOrder(orderData);
      
      expect(global.fetch).toHaveBeenCalledTimes(1);
      expect(confirmation.orderId).toEqual('API-123');
      expect(confirmation.customerName).toEqual(orderData.customerName);
    });

    it('should handle API errors and fallback to mock data', async () => {
      // Configure for real API with fallback
      API_CONFIG.useMock = false;
      
      const mockBeverage = mockBeverages[0];
      
      const orderData = {
        customerName: 'Test Customer',
        contactInfo: {
          phoneNumber: '1234567890',
          email: 'test@example.com',
          countryCode: '+1'
        },
        items: [
          {
            beverage: {
              id: mockBeverage.id.toString(),
              name: mockBeverage.name,
              price: mockBeverage.sizes[0].price,
              // Include other required properties
              image: mockBeverage.imageUrl,
              description: mockBeverage.description,
              ingredients: mockBeverage.ingredients,
              nutritionalInfo: mockBeverage.nutritionalInfo,
              available: mockBeverage.available,
              popular: mockBeverage.popular,
              ecoFriendly: mockBeverage.ecoFriendly,
              category: mockBeverage.category,
              quantity: 1,
              sizes: mockBeverage.sizes
            },
            quantity: 2,
            sizeName: 'Medium'
          }
        ],
        totalAmount: mockBeverage.sizes[0].price * 2
      };
      
      // Mock failed API response
      (global.fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));
      
      const confirmation = await submitOrder(orderData);
      
      expect(global.fetch).toHaveBeenCalledTimes(1);
      expect(confirmation.orderNumber).toMatch(/^ORD-/);
      expect(confirmation.customerName).toEqual(orderData.customerName);
    });
  });
});
