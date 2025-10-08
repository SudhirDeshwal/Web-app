'use client'

import { useState } from 'react'
import { Product } from '@/types'
import { addToCart } from '@/lib/api'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isAdding, setIsAdding] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const handleAddToCart = async () => {
    setIsAdding(true)
    try {
      await addToCart(product.id, 1)
      // You could add a toast notification here
      alert('✨ Product added to cart!')
    } catch (error) {
      console.error('Error adding to cart:', error)
      alert('❌ Failed to add product to cart')
    } finally {
      setIsAdding(false)
    }
  }

  return (
    <div 
      className="product-card rounded-2xl overflow-hidden group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-semibold px-3 py-1 rounded-full shadow-lg">
            {product.category}
          </span>
        </div>

        {/* Stock Status */}
        <div className="absolute top-4 right-4">
          {product.inStock ? (
            <span className="bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg">
              ✓ In Stock
            </span>
          ) : (
            <span className="bg-red-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg">
              ✗ Out of Stock
            </span>
          )}
        </div>

        {/* Quick Add Button (appears on hover) */}
        <div className={`absolute bottom-4 left-4 right-4 transform transition-all duration-300 ${
          isHovered ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}>
          <button
            onClick={handleAddToCart}
            disabled={isAdding || !product.inStock}
            className={`w-full py-3 px-4 rounded-xl font-semibold text-sm transition-all duration-300 ${
              !product.inStock 
                ? 'bg-gray-400 text-gray-200 cursor-not-allowed' 
                : isAdding 
                ? 'bg-blue-400 text-white cursor-wait' 
                : 'bg-white text-gray-900 hover:bg-gray-50 shadow-lg hover:shadow-xl'
            }`}
          >
            {isAdding ? '⏳ Adding...' : product.inStock ? '🛒 Quick Add' : '❌ Out of Stock'}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 bg-white">
        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300">
          {product.name}
        </h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        {/* Price and Add to Cart */}
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              ${product.price.toFixed(2)}
            </span>
            <span className="text-sm text-gray-500">Free shipping</span>
          </div>
          
          <button
            onClick={handleAddToCart}
            disabled={isAdding || !product.inStock}
            className={`px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 transform hover:scale-105 ${
              !product.inStock 
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                : isAdding 
                ? 'bg-blue-400 text-white cursor-wait' 
                : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl'
            }`}
          >
            {isAdding ? '⏳' : product.inStock ? '🛒 Add' : '❌'}
          </button>
        </div>

        {/* Rating Stars (placeholder) */}
        <div className="flex items-center mt-4">
          <div className="flex text-yellow-400">
            {'★'.repeat(5)}
          </div>
          <span className="text-sm text-gray-500 ml-2">(4.8)</span>
        </div>
      </div>
    </div>
  )
}
