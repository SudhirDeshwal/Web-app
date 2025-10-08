const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Mock data
const products = [
  {
    id: '1',
    name: 'Wireless Headphones',
    price: 99.99,
    description: 'High-quality wireless headphones with noise cancellation',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop',
    category: 'Electronics',
    inStock: true
  },
  {
    id: '2',
    name: 'Smart Watch',
    price: 199.99,
    description: 'Advanced smartwatch with health monitoring features',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop',
    category: 'Electronics',
    inStock: true
  },
  {
    id: '3',
    name: 'Running Shoes',
    price: 129.99,
    description: 'Comfortable running shoes for all terrains',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop',
    category: 'Sports',
    inStock: true
  },
  {
    id: '4',
    name: 'Coffee Maker',
    price: 79.99,
    description: 'Automatic coffee maker with programmable features',
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=300&h=300&fit=crop',
    category: 'Home',
    inStock: true
  },
  {
    id: '5',
    name: 'Laptop Backpack',
    price: 59.99,
    description: 'Durable laptop backpack with multiple compartments',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop',
    category: 'Accessories',
    inStock: true
  },
  {
    id: '6',
    name: 'Bluetooth Speaker',
    price: 89.99,
    description: 'Portable Bluetooth speaker with excellent sound quality',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=300&fit=crop',
    category: 'Electronics',
    inStock: true
  }
];

let cart = [];
let orders = [];

// Routes
app.get('/api/products', (req, res) => {
  res.json(products);
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  res.json(product);
});

app.get('/api/cart', (req, res) => {
  res.json(cart);
});

app.post('/api/cart', (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const product = products.find(p => p.id === productId);
  
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  const existingItem = cart.find(item => item.productId === productId);
  
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: uuidv4(),
      productId,
      quantity,
      product
    });
  }

  res.json(cart);
});

app.put('/api/cart/:id', (req, res) => {
  const { quantity } = req.body;
  const item = cart.find(item => item.id === req.params.id);
  
  if (!item) {
    return res.status(404).json({ message: 'Cart item not found' });
  }

  if (quantity <= 0) {
    cart = cart.filter(item => item.id !== req.params.id);
  } else {
    item.quantity = quantity;
  }

  res.json(cart);
});

app.delete('/api/cart/:id', (req, res) => {
  cart = cart.filter(item => item.id !== req.params.id);
  res.json(cart);
});

app.post('/api/orders', (req, res) => {
  const { customerInfo } = req.body;
  
  if (cart.length === 0) {
    return res.status(400).json({ message: 'Cart is empty' });
  }

  const order = {
    id: uuidv4(),
    items: [...cart],
    customerInfo,
    total: cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0),
    status: 'pending',
    createdAt: new Date().toISOString()
  };

  orders.push(order);
  cart = []; // Clear cart after order

  res.json(order);
});

app.get('/api/orders', (req, res) => {
  res.json(orders);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
