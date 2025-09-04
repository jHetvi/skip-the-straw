import cartReducer from '../../src/store/reducers/cartReducer';
import { 
  addToCart, 
  removeFromCart, 
  updateQuantity, 
  clearCart 
} from '../../src/store/actions/cartActions';

describe('Cart Reducer', () => {
  const initialState = {
    items: [],
    totalAmount: 0,
  };

  const sampleBeverage = {
    id: '1',
    name: 'Classic Lemonade',
    price: 3.99,
    image: 'lemonade.png',
    description: 'Our classic lemonade made with fresh lemons and pure cane sugar.'
  };

  test('should return the initial state', () => {
    expect(cartReducer(undefined, { type: '@@INIT' })).toEqual(initialState);
  });

  test('should handle ADD_TO_CART for a new item', () => {
    const action = addToCart(sampleBeverage);
    const newState = cartReducer(initialState, action);
    
    expect(newState.items).toHaveLength(1);
    expect(newState.items[0].beverage).toEqual(sampleBeverage);
    expect(newState.items[0].quantity).toBe(1);
    expect(newState.totalAmount).toBe(3.99);
  });

  test('should handle ADD_TO_CART for an existing item', () => {
    const stateWithItem = {
      items: [
        {
          beverage: sampleBeverage,
          quantity: 1
        }
      ],
      totalAmount: 3.99
    };
    
    const action = addToCart(sampleBeverage);
    const newState = cartReducer(stateWithItem, action);
    
    expect(newState.items).toHaveLength(1);
    expect(newState.items[0].quantity).toBe(2);
    expect(newState.totalAmount).toBe(7.98);
  });

  test('should handle REMOVE_FROM_CART', () => {
    const stateWithItem = {
      items: [
        {
          beverage: sampleBeverage,
          quantity: 2
        }
      ],
      totalAmount: 7.98
    };
    
    const action = removeFromCart('1');
    const newState = cartReducer(stateWithItem, action);
    
    expect(newState.items).toHaveLength(0);
    expect(newState.totalAmount).toBe(0);
  });

  test('should handle UPDATE_QUANTITY to increase', () => {
    const stateWithItem = {
      items: [
        {
          beverage: sampleBeverage,
          quantity: 1
        }
      ],
      totalAmount: 3.99
    };
    
    const action = updateQuantity('1', 3);
    const newState = cartReducer(stateWithItem, action);
    
    expect(newState.items[0].quantity).toBe(3);
    expect(newState.totalAmount).toBe(11.97);
  });

  test('should handle UPDATE_QUANTITY to decrease', () => {
    const stateWithItem = {
      items: [
        {
          beverage: sampleBeverage,
          quantity: 3
        }
      ],
      totalAmount: 11.97
    };
    
    const action = updateQuantity('1', 1);
    const newState = cartReducer(stateWithItem, action);
    
    expect(newState.items[0].quantity).toBe(1);
    expect(newState.totalAmount).toBe(3.99);
  });

  test('should handle CLEAR_CART', () => {
    const stateWithItems = {
      items: [
        {
          beverage: sampleBeverage,
          quantity: 2
        },
        {
          beverage: { ...sampleBeverage, id: '2', name: 'Strawberry Lemonade', price: 4.99 },
          quantity: 1
        }
      ],
      totalAmount: 12.97
    };
    
    const action = clearCart();
    const newState = cartReducer(stateWithItems, action);
    
    expect(newState.items).toHaveLength(0);
    expect(newState.totalAmount).toBe(0);
  });
});
