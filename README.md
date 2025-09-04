# Skip The Straw

A modern React Native mobile application for a lemonade stand business. This app allows customers to browse beverages, add them to cart, and complete the checkout process.

![Lemonade Stand App](assets/skipTheStraw.png)

## 📱 Features

- **Beverage Catalog**: Browse through various beverage options
- **Detailed Product View**: View beverage details, select size and quantity
- **Shopping Cart**: Add, remove, and update items in your cart
- **Checkout Process**: Enter delivery and payment information
- **Order Confirmation**: Receive order confirmation with details
- **Animations**: Smooth transitions and loading animations
- **Responsive Design**: Works on various screen sizes

## 🛠️ Tech Stack

- **React Native**: Core framework for cross-platform mobile development
- **TypeScript**: Type-safe JavaScript for better developer experience
- **Redux Toolkit**: State management for the application
- **React Navigation**: Navigation library for screen transitions
- **Expo**: Development tools and services for React Native
- **Jest & Testing Library**: Unit testing framework
- **Detox**: End-to-end testing framework
- **Lottie**: Animation library for visually appealing UIs
- **Axios**: HTTP client for API requests

## 🚀 Getting Started

### Prerequisites

- Node.js (>= 14.0.0)
- Yarn (>= 1.22.0)
- iOS: XCode and CocoaPods
- Android: Android Studio and SDK

### Installation

```bash
# Clone the repository
git clone https://github.com/jhetvi/lemonade-stand-app.git
cd lemonade-stand-app

# Install dependencies
yarn install

# Install iOS dependencies
cd ios && pod install && cd ..
```

### Running the App

```bash
# Start the development server
yarn start

# Run on iOS simulator
yarn ios

# Run on Android emulator
yarn android
```

## 📋 Project Structure

```
lemonade-stand-app/
├── assets/                 # Images and static assets
├── src/
│   ├── animations/         # Animation files
│   ├── api/                # API services and data models
│   ├── navigation/         # Navigation configuration
│   ├── res/                # Resources (colors, fonts, styles)
│   ├── screens/            # UI screens
│   ├── shared/             # Shared components and constants
│   ├── store/              # Redux store configuration
│   └── utils/              # Utility functions
├── __tests__/             # Unit and component tests
└── e2e/                   # End-to-end tests
```

## 🧪 Testing

### Unit Tests

```bash
# Run all unit tests
yarn test

# Run tests in watch mode
yarn test:watch

# Generate test coverage report
yarn test:coverage
```

### End-to-End Tests

```bash
# Build for E2E testing (iOS)
yarn e2e:build

# Run E2E tests (iOS)
yarn e2e:test

# Build for E2E testing (Android)
yarn e2e:build:android

# Run E2E tests (Android)
yarn e2e:test:android
```

## 📱 Screens

- **Splash Screen**: Initial loading screen with animation
- **Home Screen**: Browse available beverages with filtering options
- **Beverage Detail Screen**: View detailed information and add to cart
- **Cart Screen**: Review cart items and proceed to checkout
- **Checkout Screen**: Enter delivery and payment information
- **Order Confirmation Screen**: Confirmation of successful order

## 🧩 Components

The app follows a component-based architecture with:

- Reusable UI components
- Screen-specific components
- HOCs and providers for shared functionality
- Custom hooks for business logic

## 🔄 State Management

Redux Toolkit is used for state management with:

- Slices for different domains (cart, orders, etc.)
- Selectors for accessing state
- Thunks for handling asynchronous operations

## 📝 API Services

The app communicates with backend services through:

- `beverageService.ts`: Fetches beverage data
- `orderService.ts`: Handles order submission

## 🧹 Code Quality

Maintain code quality with:

```bash
# Type checking
yarn type-check

# Linting
yarn lint

# Fix linting issues
yarn lint:fix
```

## 📦 Dependency Management

```bash
# Clean and reinstall dependencies
yarn reinstall
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the HT License.
