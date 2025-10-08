# E-Commerce Website

A simple e-commerce website built with Next.js, Node.js, and CSS (Tailwind).

## Features

- **Product Catalog**: Browse products with category filtering
- **Shopping Cart**: Add/remove items, update quantities
- **Checkout Process**: Complete order with customer information
- **Responsive Design**: Works on desktop and mobile devices
- **Modern UI**: Clean, professional design with Tailwind CSS

## Tech Stack

- **Frontend**: Next.js 14 with TypeScript
- **Backend**: Node.js with Express
- **Styling**: Tailwind CSS
- **State Management**: React hooks

## Prerequisites

Before running this project, make sure you have the following installed:

- [Node.js](https://nodejs.org/) (version 16 or higher)
- npm (comes with Node.js)

## Installation

1. **Install Node.js** (if not already installed):
   - Download from [nodejs.org](https://nodejs.org/)
   - Follow the installation instructions for your operating system

2. **Install dependencies**:
   ```bash
   npm install
   ```

## Running the Application

### Start the Backend Server

In one terminal window, start the backend server:

```bash
npm run server
```

The backend will run on `http://localhost:5000`

### Start the Frontend Development Server

In another terminal window, start the Next.js development server:

```bash
npm run dev
```

The frontend will run on `http://localhost:3000` (or `http://localhost:3001` if port 3000 is in use)

## Project Structure

```
ecommerce-site/
├── src/
│   ├── app/                 # Next.js app directory
│   │   ├── cart/           # Cart page
│   │   ├── checkout/       # Checkout page
│   │   ├── products/       # Products listing page
│   │   ├── globals.css     # Global styles
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Home page
│   ├── components/         # React components
│   │   └── ProductCard.tsx # Product card component
│   ├── lib/               # Utility functions
│   │   └── api.ts         # API functions
│   └── types/             # TypeScript type definitions
│       └── index.ts
├── server/                # Backend server
│   └── index.js          # Express server
├── package.json
├── tailwind.config.js
└── tsconfig.json
```

## API Endpoints

The backend provides the following API endpoints:

- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get a specific product
- `GET /api/cart` - Get cart items
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:id` - Update cart item quantity
- `DELETE /api/cart/:id` - Remove item from cart
- `POST /api/orders` - Create a new order
- `GET /api/orders` - Get all orders

## Usage

1. **Browse Products**: Visit the home page or products page to see available items
2. **Add to Cart**: Click "Add to Cart" on any product
3. **View Cart**: Click the "Cart" link in the navigation
4. **Checkout**: Click "Proceed to Checkout" and fill in your information
5. **Complete Order**: Submit the form to place your order

## Customization

- **Products**: Edit the `products` array in `server/index.js` to add/modify products
- **Styling**: Modify `src/app/globals.css` or component styles
- **Colors**: Update the color scheme in `tailwind.config.js`

## Development

To make changes to the project:

1. Edit the relevant files
2. The frontend will automatically reload when you save changes
3. Restart the backend server if you make changes to `server/index.js`

## Production Build

To create a production build:

```bash
npm run build
npm start
```

## Troubleshooting

- **Port conflicts**: Make sure ports 3000 and 5000 are available
- **Node.js not found**: Ensure Node.js is installed and added to your PATH
- **Dependencies issues**: Delete `node_modules` and run `npm install` again

## License

This project is open source and available under the MIT License.
