'use client'
import { Heart } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { addToWishlist, removeFromWishlist } from '@/lib/features/wishlist/wishlistSlice'
import toast from 'react-hot-toast'
import { useAuth } from '@/lib/contexts/AuthContext'

export default function WishlistButton({ productId, className = '', size = 20 }) {
    const dispatch = useDispatch()
    const { user } = useAuth()
    const wishlistItems = useSelector(state => state.wishlist.items)
    const isInWishlist = wishlistItems.includes(productId)

    const handleToggleWishlist = (e) => {
        e.preventDefault() // Prevent navigation if button is inside a link
        e.stopPropagation()

        if (!user) {
            toast.error('Please login to add to wishlist')
            return
        }

        if (isInWishlist) {
            dispatch(removeFromWishlist(productId))
            toast.success('Removed from wishlist')
        } else {
            dispatch(addToWishlist(productId))
            toast.success('Added to wishlist')
        }
    }

    return (
        <button
            onClick={handleToggleWishlist}
            className={`group transition-all ${className}`}
            title={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
            <Heart 
                size={size}
                className={`transition-all ${
                    isInWishlist 
                        ? 'fill-red-500 text-red-500' 
                        : 'text-slate-400 group-hover:text-red-500 group-hover:fill-red-100'
                }`}
            />
        </button>
    )
}

