import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import BeverageList from '../../../../../src/screens/HomeScreen/components/BeverageList/component';
import { TEST_IDS } from '../../../../../src/screens/HomeScreen/components/BeverageList/constants';

jest.mock('react-native/Libraries/Animated/Animated', () => {
    const ActualAnimated = jest.requireActual('react-native/Libraries/Animated/Animated');
    return {
        ...ActualAnimated,
        timing: jest.fn(() => ({
            start: jest.fn(callback => callback && callback()),
        })),
        stagger: jest.fn(() => ({
            start: jest.fn(callback => callback && callback()),
        })),
        delay: jest.fn(() => ({})),
        parallel: jest.fn(() => ({
            start: jest.fn(callback => callback && callback()),
        })),
        Value: jest.fn(() => ({
            interpolate: jest.fn(() => ({})),
            setValue: jest.fn(),
        })),
    };
});

jest.mock('../../../../../src/screens/HomeScreen/components/BeverageList/components', () => {
    return {
        AnimatedBeverageCard: jest.fn().mockImplementation((props) => {
            const mockComponent = function(props) {
                return {
                    type: 'TouchableOpacity',
                    props: {
                        testID: props.testID || `beverage-card-${props.beverage.id}`,
                        onPress: () => props.onSelect(props.beverage),
                        children: props.beverage.name
                    }
                };
            };
            return mockComponent(props);
        })
    };
});

describe('BeverageList Component', () => {
    const mockBeverages = [
        {
            "id": "68b5f24b41d9204b30eeb488",
            "name": "Classic Lemonade",
            "price": 2.99,
            "description": "Fresh lemons, water, and sugar.",
            "image": require('../../assets/classic-lemonade.png'),
            "category": "regular",
            "popular": true,
            "sizes": [
                {
                    "name": "small",
                    "price": 2.99
                },
                {
                    "name": "medium",
                    "price": 3.99
                },
                {
                    "name": "large",
                    "price": 4.99
                }
            ],
            "ingredients": [
                "Lemons",
                "Sugar",
                "Water"
            ],
            "nutritionalInfo": {
                "calories": 120,
                "sugar": "28g",
                "carbs": "30g"
            },
            "available": true,
            "quantity": 1,
            "ecoFriendly": true
        },
        {
            "id": "68b5f35d41d9204b30eeb48b",
            "name": "Strawberry Mint Cooler",
            "price": 3.49,
            "description": "Refreshing blend of strawberries, mint, and sparkling water.",
            "image": require('../../assets/strawberry-mint-cooler.png'),
            "category": "regular",
            "popular": true,
            "sizes": [
                {
                    "name": "small",
                    "price": 3.49
                },
                {
                    "name": "medium",
                    "price": 4.49
                },
                {
                    "name": "large",
                    "price": 5.49
                }
            ],
            "ingredients": [
                "Strawberries",
                "Mint",
                "Sparkling Water",
                "Sugar"
            ],
            "nutritionalInfo": {
                "calories": 90,
                "sugar": "20g",
                "carbs": "22g"
            },
            "available": false,
            "quantity": 0,
            "ecoFriendly": false
        },
    ];

    const mockProps = {
        beverages: mockBeverages,
        onSelectBeverage: jest.fn(),
        isGridView: true,
        animationStartDelay: 300,
    };

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('renders correctly in grid view', () => {
        const { getByTestId } = render(<BeverageList {...mockProps} />);
        expect(getByTestId(TEST_IDS.BEVERAGE_LIST)).toBeTruthy();
        expect(getByTestId(`beverage-card-${mockBeverages[0].id}`)).toBeTruthy();
        expect(getByTestId(`beverage-card-${mockBeverages[1].id}`)).toBeTruthy();
    });

    it('renders correctly in list view', () => {
        const { getByTestId } = render(<BeverageList {...mockProps} isGridView={false} />);
        expect(getByTestId(TEST_IDS.BEVERAGE_LIST)).toBeTruthy();
    });

    it('calls onSelectBeverage when a beverage card is pressed', () => {
        const { getByTestId } = render(<BeverageList {...mockProps} />);
        fireEvent.press(getByTestId(`beverage-card-${mockBeverages[0].id}`));
        expect(mockProps.onSelectBeverage).toHaveBeenCalledWith(mockBeverages[0]);
    });
});
