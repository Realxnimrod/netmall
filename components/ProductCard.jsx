'use client'
import { StarIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import WishlistButton from './WishlistButton'

const ProductCard = ({ product }) => {

    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$'

    // calculate the average rating of the product
    const rating = Math.round(product.rating.reduce((acc, curr) => acc + curr.rating, 0) / product.rating.length);

    return (
        <Link href={`/product/${product.id}`} className='group max-xl:mx-auto relative'>
            {/* Wishlist Button - Always visible on mobile, hover on desktop */}
            <div className='absolute top-2 right-2 z-10 bg-white rounded-full p-2 shadow-md opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity'>
                <WishlistButton productId={product.id} />
            </div>
            
            <div className='bg-white h-40 sm:w-60 sm:h-68 rounded-xl flex items-center justify-center shadow-sm ring-1 ring-slate-100'>
                <Image width={500} height={500} className='max-h-30 sm:max-h-40 w-auto group-hover:scale-110 transition duration-300' src={product.images[0]} alt="" />
            </div>
            <div className='flex justify-between gap-3 text-sm text-slate-800 pt-2 max-w-60'>
                <div>
                    <p>{product.name}</p>
                    <div className='flex'>
                        {Array(5).fill('').map((_, index) => (
                            <StarIcon key={index} size={14} className='text-transparent mt-0.5' fill={rating >= index + 1 ? "#F59E0B" : "#E5E7EB"} />
                        ))}
                    </div>
                </div>
                <p className='font-semibold'>{currency}{product.price}</p>
            </div>
        </Link>
    )
}

export default ProductCard