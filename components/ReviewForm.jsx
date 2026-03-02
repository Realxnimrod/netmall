'use client'
import { useState } from 'react'
import { Star } from 'lucide-react'
import { useAuth } from '@/lib/contexts/AuthContext'
import toast from 'react-hot-toast'

export default function ReviewForm({ productId, onReviewSubmitted }) {
    const { user } = useAuth()
    const [rating, setRating] = useState(0)
    const [hoverRating, setHoverRating] = useState(0)
    const [review, setReview] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!user) {
            toast.error('Please login to leave a review')
            return
        }

        if (rating === 0) {
            toast.error('Please select a rating')
            return
        }

        if (!review.trim()) {
            toast.error('Please write a review')
            return
        }

        setLoading(true)

        try {
            // Save review to Firestore via API
            const response = await fetch('/api/reviews', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    productId,
                    userId: user.uid,
                    userEmail: user.email,
                    userName: user.displayName || user.email,
                    rating,
                    review: review.trim()
                })
            })

            if (!response.ok) {
                throw new Error('Failed to submit review')
            }

            const data = await response.json()

            // Create review object for Redux update
            const newReview = {
                id: data.reviewId,
                rating,
                review: review.trim(),
                productId,
                user: {
                    name: user.displayName || user.email,
                    image: user.photoURL || null
                },
                userId: user.uid,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            }

            // Call parent callback to update Redux state
            if (onReviewSubmitted) {
                await onReviewSubmitted(newReview)
            }

            // Reset form
            setRating(0)
            setReview('')
            toast.success('Review submitted successfully!')
        } catch (error) {
            console.error('Review submission error:', error)
            toast.error(error.message || 'Failed to submit review')
        } finally {
            setLoading(false)
        }
    }

    if (!user) {
        return (
            <div className="bg-slate-50 rounded-lg p-6 text-center">
                <p className="text-slate-600 mb-4">Please login to leave a review</p>
                <a
                    href="/auth/login"
                    className="inline-block px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors"
                >
                    Login
                </a>
            </div>
        )
    }

    return (
        <form onSubmit={handleSubmit} className="bg-white rounded-lg p-6 shadow-sm ring-1 ring-slate-200">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Write a Review</h3>

            {/* Star Rating */}
            <div className="mb-4">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                    Your Rating *
                </label>
                <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button
                            key={star}
                            type="button"
                            onClick={() => setRating(star)}
                            onMouseEnter={() => setHoverRating(star)}
                            onMouseLeave={() => setHoverRating(0)}
                            className="transition-transform hover:scale-110"
                        >
                            <Star
                                className={`w-8 h-8 ${
                                    star <= (hoverRating || rating)
                                        ? 'fill-amber-400 text-amber-400'
                                        : 'text-slate-300'
                                }`}
                            />
                        </button>
                    ))}
                </div>
            </div>

            {/* Review Text */}
            <div className="mb-4">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                    Your Review *
                </label>
                <textarea
                    value={review}
                    onChange={(e) => setReview(e.target.value)}
                    rows={4}
                    placeholder="Share your experience with this product..."
                    className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                    required
                />
                <p className="text-xs text-slate-500 mt-1">
                    {review.length}/500 characters
                </p>
            </div>

            {/* Submit Button */}
            <button
                type="submit"
                disabled={loading || rating === 0 || !review.trim()}
                className="w-full px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {loading ? 'Submitting...' : 'Submit Review'}
            </button>
        </form>
    )
}

