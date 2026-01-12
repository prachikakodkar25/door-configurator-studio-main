# Door Configurator Studio

[Live Demo](https://gentle-cliff-0ca0d281e.6.azurestaticapps.net)

A high-fidelity, frontend-only web application demo for a product configurator (CPQ). This tool allows users to customize door components and see a real-time preview of the final product through a dynamic SVG layering engine.

## Features

- **Real-time Preview**: As selections change, the door image is assembled by layering SVG components in a fixed z-index order.
- **Configuration Wizard**: Tabbed interface to select base door, size, handing, materials, hardware, safety ratings, and accessories.
- **Dynamic Pricing**: Instant price calculation based on selected options and materials.
- **Compatibility Rules**: Built-in validation logic to ensure safe and realistic configurations (e.g., fire rating requirements).
- **Presets**: Quick-start with pre-defined configurations like "Budget Apartment" or "Premium Modern".
- **Export Options**: Download configuration as JSON or generate a mock spec sheet.
- **Modern UI**: Clean, responsive design with glassmorphism and smooth transitions.

## Tech Stack

- **React + TypeScript**: For a robust and type-safe frontend.
- **Vite**: For fast development and building.
- **Lucide React**: For beautiful, consistent iconography.
- **Vanilla CSS**: Custom styling for maximum flexibility and performance.
- **SVG Layering Engine**: Deterministic rendering of component layers.

## Getting Started

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Start development server**:
    ```bash
    npm run dev
    ```

3.  **Build for production**:
    ```bash
    npm run build
    ```

## Project Structure

- `src/App.tsx`: Main application layout and logic.
- `src/hooks/useConfigurator.ts`: State management, pricing, and validation.
- `src/data/mockData.ts`: Configuration categories, options, and presets.
- `src/assets/doorLayers.tsx`: SVG layering engine and component definitions.
- `src/styles/main.css`: Modern styling and responsive layout.

## License

MIT
