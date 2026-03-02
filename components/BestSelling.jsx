'use client'
import { useState, useEffect } from 'react'
import Title from './Title'
import ProductCard from './ProductCard'
import { useSelector } from 'react-redux'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const BestSelling = () => {

    const displayQuantity = 8
    const products = useSelector(state => state.product.list)
    const [currentIndex, setCurrentIndex] = useState(0)

    // Sort by rating/popularity
    const sortedProducts = products.slice().sort((a, b) => b.rating.length - a.rating.length)

    // Auto-cycle products every 6 seconds
    useEffect(() => {
        if (sortedProducts.length <= displayQuantity) return // Don't cycle if all products fit
        
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + displayQuantity) % sortedProducts.length)
        }, 6000)
        
        return () => clearInterval(interval)
    }, [sortedProducts.length])

    const handleNext = () => {
        setCurrentIndex((prev) => (prev + displayQuantity) % sortedProducts.length)
    }

    const handlePrev = () => {
        setCurrentIndex((prev) => {
            const newIndex = prev - displayQuantity
            return newIndex < 0 ? Math.max(0, sortedProducts.length - displayQuantity) : newIndex
        })
    }

    // Get current products to display
    const displayedProducts = sortedProducts.slice(currentIndex, currentIndex + displayQuantity)
    
    // If not enough products, wrap around
    if (displayedProducts.length < displayQuantity && sortedProducts.length >= displayQuantity) {
        const remaining = displayQuantity - displayedProducts.length
        displayedProducts.push(...sortedProducts.slice(0, remaining))
    }

    return (
        <div className='px-6 my-30 max-w-6xl mx-auto'>
            <div className="flex items-center justify-between mb-4">
                <Title 
                    title='Best Selling' 
                    description={`Showing ${displayedProducts.length} of ${products.length} products`} 
                    href='/shop' 
                />
                {sortedProducts.length > displayQuantity && (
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
                )}
            </div>
            <div className='mt-12 grid grid-cols-2 sm:flex flex-wrap gap-6 xl:gap-10'>
                {displayedProducts.map((product, index) => (
                    <ProductCard key={product.id + index} product={product} />
                ))}
            </div>
            
            {/* Progress indicator - only show if there are multiple pages */}
            {sortedProducts.length > displayQuantity && (
                <div className="flex justify-center gap-2 mt-8">
                    {Array.from({ length: Math.ceil(sortedProducts.length / displayQuantity) }).map((_, i) => (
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
            )}
        </div>
    )
}

export default BestSelling