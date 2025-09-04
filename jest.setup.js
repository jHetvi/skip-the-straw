import '@testing-library/jest-native/extend-expect';
import 'react-native-gesture-handler/jestSetup';

jest.mock('@react-navigation/native', () => {
  return {
    ...jest.requireActual('@react-navigation/native'),
    useNavigation: () => ({
      navigate: jest.fn(),
      goBack: jest.fn(),
    }),
    useRoute: () => ({
      params: {
        beverage: {
          id: '1',
          name: 'Classic Lemonade',
          price: 3.99,
          image: 'lemonade.png',
          description: 'Our classic lemonade made with fresh lemons and pure cane sugar.'
        }
      }
    }),
  };
});

jest.mock('react-native-reanimated', () => {
  const Reanimated = jest.requireActual('react-native-reanimated/mock');
  Reanimated.default.call = () => {};
  return Reanimated;
});

jest.mock('@react-native-async-storage/async-storage', () => ({
  setItem: jest.fn(() => Promise.resolve()),
  getItem: jest.fn(() => Promise.resolve(null)),
  removeItem: jest.fn(() => Promise.resolve()),
  clear: jest.fn(() => Promise.resolve()),
}));

jest.mock('@expo/vector-icons', () => {
  return {
    Ionicons: 'Ionicons',
    AntDesign: 'AntDesign',
    Feather: 'Feather',
    MaterialIcons: 'MaterialIcons',
    FontAwesome: 'FontAwesome',
    FontAwesome5: 'FontAwesome5',
  };
});

jest.mock('../assets/classic-lemonade.png', () => 'test-file-stub');
jest.mock('../assets/cold-brew-coffee.png', () => 'test-file-stub');
jest.mock('../assets/peach-iced-tea.png', () => 'test-file-stub');
jest.mock('../assets/skipTheStraw.png', () => 'test-file-stub');
jest.mock('../assets/strawberry-mint-cooler.png', () => 'test-file-stub');

jest.mock('./src/store', () => {
  const configureStore = jest.requireActual('@reduxjs/toolkit').configureStore;
  const cartReducer = jest.requireActual('../src/store/reducers/cartReducer').default;
  
  return {
    store: configureStore({
      reducer: {
        cart: cartReducer,
      }
    }),
  };
});

jest.mock('react-native/Libraries/Animated/NativeAnimatedHelper');

jest.mock('../__mocks__/fileMock.js', () => 'test-file-stub', { virtual: true });

jest.mock('../__mocks__/styleMock.js', () => ({}), { virtual: true });
