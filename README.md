# Scheme Details App

This project implements the Scheme Details Screen as per the provided requirements using React Native (Expo), TypeScript, and Skia for graph rendering.

## Setup Steps

1.  **Clone the repository** (if applicable) or navigate to the project directory.
2.  **Install dependencies**:
    ```bash
    npm install
    ```
    Ensure you have `expo` and `react-native` environment set up.
3.  **Run the application**:
    - For Android:
      ```bash
      npx expo start --android
      ```
    - For iOS:
      ```bash
      npx expo start --ios
      ```
    - For Web:
      ```bash
      npx expo start --web
      ```

## Architecture Explanation

The project follows a clean, component-based architecture:

-   **/src**: Contains all source code.
    -   **/components**: Reusable UI components.
        -   **/common**: Generic components like `Button`, `Accordion` (with smooth layout animation).
        -   **/details**: Specific components for the Scheme Details screen (`NavGraph`, `ReturnAnalysis`, `Riskometer`, etc.).
    -   **/screens**: Screen components (`SchemeDetailsScreen`).
    -   **/data**: JSON data files (`dummyData.json`).
    -   **/locales**: i18n configuration and JSON files (`en.json`, `i18n.ts`).
    -   **/constants**, **/hooks**: Support files.

**Key Design Decisions:**

-   **Modular Components**: Each section of the screen (Returns, Graph, Stats) is a separate component for reusability and maintainability.
-   **Skia for Graphs**: Used `@shopify/react-native-skia` for high-performance and smooth graph rendering with gradient support.
-   **i18n**: All text is centralized in `en.json` to support future localization.
-   **Accordion Pattern**: Used `LayoutAnimation` for smooth expand/collapse behavior without heavy external libraries.
-   **Dummy Data**: Data is loaded asynchronously to simulate API behavior.

## Assumptions Made

-   **Graph Smoothness**: Used Cubic Bezier interpolation logic for smoother curves in the NAV graph.
-   **Return Calculator**: Used a simplified formula for SIP (Future Value of Annuity) and Lumpsum (Compound Interest) for demonstration purposes, assuming a fixed 12% return rate.
-   **Riskometer**: Implemented as a visual bar with a highlight based on the provided risk level string.
-   **Navigation**: Assumed a simple Stack navigation setup via Expo Router, with the header hidden to allow custom implementation if needed (though `SchemeHeader` serves as the top content).

## Time Taken

-   Implementation: ~1 hour (AI Assisted)
