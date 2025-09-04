import { fetchBeverages, fetchBeverageById, clearBeverageCache } from '../../src/api/services/beverageService';
import { mockBeverages } from '../../src/api/mockData';
import { API_CONFIG } from '../../src/api/config';

// Mock the global fetch
global.fetch = jest.fn();

// Save original config
const originalConfig = { ...API_CONFIG };

describe('Beverage API Service', () => {
    beforeEach(() => {
        // Reset fetch mock
        jest.resetAllMocks();

        // Reset cache
        clearBeverageCache();

        // Reset API_CONFIG
        Object.assign(API_CONFIG, originalConfig);

        // Set useMock to true for tests
        API_CONFIG.useMock = true;
    });

    describe('fetchBeverages', () => {
        it('should return a list of beverages from mock data', async () => {
            const beverages = await fetchBeverages();

            expect(beverages).toBeDefined();
            expect(beverages.length).toEqual(mockBeverages.length);
            expect(beverages[0].id).toBeDefined();
            expect(beverages[0].name).toBeDefined();
            expect(beverages[0].price).toBeDefined();
        });

        it('should use cached data on subsequent calls', async () => {
            // First call should fetch data
            const firstResult = await fetchBeverages();

            // Second call should use cache
            const secondResult = await fetchBeverages();

            expect(firstResult).toEqual(secondResult);
        });

        it('should handle real API requests when useMock is false', async () => {
            // Configure for real API
            API_CONFIG.useMock = false;

            // Mock successful API response
            const mockResponse = {
                success: true,
                data: {
                    beverages: mockBeverages.map(b => ({
                        _id: b.id,
                        name: b.name,
                        description: b.description,
                        imageUrl: 'http://example.com/image.jpg',
                        category: b.category,
                        popular: b.popular,
                        ecoFriendly: b.ecoFriendly,
                        available: b.available,
                        sizes: b.sizes,
                        ingredients: b.ingredients,
                        nutritionalInfo: b.nutritionalInfo,
                        price: b.sizes[0].price
                    })),
                    count: mockBeverages.length
                }
            };

            // Setup fetch mock
            (global.fetch as jest.Mock).mockResolvedValueOnce({
                ok: true,
                json: async () => mockResponse
            });

            const beverages = await fetchBeverages();

            expect(global.fetch).toHaveBeenCalledTimes(1);
            expect(beverages.length).toEqual(mockBeverages.length);
        });

        it('should handle API errors and fallback to mock data', async () => {
            // Configure for real API with fallback
            API_CONFIG.useMock = false;
            API_CONFIG.fallbackToMockOnError = true;

            // Mock failed API response
            (global.fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));

            const beverages = await fetchBeverages();

            expect(global.fetch).toHaveBeenCalledTimes(1);
            expect(beverages.length).toEqual(mockBeverages.length);
        });
    });

    describe('fetchBeverageById', () => {
        it('should return a specific beverage from mock data', async () => {
            const mockBeverage = mockBeverages[0];
            const beverage = await fetchBeverageById(mockBeverage.id);

            expect(beverage).toBeDefined();
            expect(beverage.id).toEqual(mockBeverage.id.toString());
            expect(beverage.name).toEqual(mockBeverage.name);
        });

        it('should throw an error for non-existent beverage ID', async () => {
            await expect(fetchBeverageById('non-existent-id')).rejects.toThrow('Beverage not found');
        });

        it('should handle real API requests for a specific beverage', async () => {
            // Configure for real API
            API_CONFIG.useMock = false;

            const mockBeverage = mockBeverages[0];

            // Mock successful API response
            const mockResponse = {
                success: true,
                data: {
                    beverage: {
                        _id: mockBeverage.id,
                        name: mockBeverage.name,
                        description: mockBeverage.description,
                        imageUrl: 'http://example.com/image.jpg',
                        category: mockBeverage.category,
                        popular: mockBeverage.popular,
                        ecoFriendly: mockBeverage.ecoFriendly,
                        available: mockBeverage.available,
                        sizes: mockBeverage.sizes,
                        ingredients: mockBeverage.ingredients,
                        nutritionalInfo: mockBeverage.nutritionalInfo,
                        price: mockBeverage.sizes[0].price
                    }
                }
            };

            // Setup fetch mock
            (global.fetch as jest.Mock).mockResolvedValueOnce({
                ok: true,
                json: async () => mockResponse
            });

            const beverage = await fetchBeverageById(mockBeverage.id);

            expect(global.fetch).toHaveBeenCalledTimes(1);
            expect(beverage.id).toEqual(mockBeverage.id.toString());
            expect(beverage.name).toEqual(mockBeverage.name);
        });
    });
});
