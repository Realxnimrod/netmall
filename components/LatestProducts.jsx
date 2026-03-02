'use client'
import React, { useState, useEffect } from 'react'
import Title from './Title'
import ProductCard from './ProductCard'
import { useSelector } from 'react-redux'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const LatestProducts = () => {

    const displayQuantity = 4
    const products = useSelector(state => state.product.list)
    const [currentIndex, setCurrentIndex] = useState(0)

    // Auto-cycle products every 5 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + displayQuantity) % products.length)
        }, 5000)
        
        return () => clearInterval(interval)
    }, [products.length])

    const handleNext = () => {
        setCurrentIndex((prev) => (prev + displayQuantity) % products.length)
    }

    const handlePrev = () => {
        setCurrentIndex((prev) => {
            const newIndex = prev - displayQuantity
            return newIndex < 0 ? Math.max(0, products.length - displayQuantity) : newIndex
        })
    }

    // Get current products to display
    const displayedProducts = products.slice(currentIndex, currentIndex + displayQuantity)
    
    // If not enough products, wrap around
    if (displayedProducts.length < displayQuantity && products.length >= displayQuantity) {
        const remaining = displayQuantity - displayedProducts.length
        displayedProducts.push(...products.slice(0, remaining))
    }

    return (
        <div className='px-6 my-30 max-w-6xl mx-auto'>
            <div className="flex items-center justify-between mb-4">
                <Title 
                    title='Featured Products' 
                    description={`Showing ${displayedProducts.length} of ${products.length} products`} 
                    href='/shop' 
                />
                <div className="flex items-center gap-2">
                    <button 
                        onClick={handlePrev}
                        className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                        aria-label="Previous products"
                    >
                        <ChevronLeft size={20} />
                    </button>
                    <button 
                        onClick={handleNext}
                        className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                        aria-label="Next products"
                    >
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>
            <div className='mt-12 grid grid-cols-2 sm:flex flex-wrap gap-6 justify-start xl:gap-10'>
                {displayedProducts.map((product, index) => (
                    <ProductCard key={product.id + index} product={product} />
                ))}
            </div>
            
            {/* Progress indicator */}
            <div className="flex justify-center gap-2 mt-8">
                {Array.from({ length: Math.ceil(products.length / displayQuantity) }).map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setCurrentIndex(i * displayQuantity)}
                        className={`h-2 rounded-full transition-all ${
                            Math.floor(currentIndex / displayQuantity) === i 
                                ? 'w-8 bg-indigo-600' 
                                : 'w-2 bg-slate-300 hover:bg-slate-400'
                        }`}
                        aria-label={`Go to page ${i + 1}`}
                    />
                ))}
            </div>
        </div>
    )
}

export default LatestProducts