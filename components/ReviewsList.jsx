'use client'
import { Star, User } from 'lucide-react'
import Image from 'next/image'

export default function ReviewsList({ reviews }) {
    if (!reviews || reviews.length === 0) {
        return (
            <div className="bg-slate-50 rounded-lg p-8 text-center">
                <p className="text-slate-600">No reviews yet. Be the first to review this product!</p>
            </div>
        )
    }

    // Calculate average rating
    const avgRating = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length
    const ratingCounts = {
        5: reviews.filter(r => r.rating === 5).length,
        4: reviews.filter(r => r.rating === 4).length,
        3: reviews.filter(r => r.rating === 3).length,
        2: reviews.filter(r => r.rating === 2).length,
        1: reviews.filter(r => r.rating === 1).length,
    }

    return (
        <div className="space-y-6">
            {/* Rating Summary */}
            <div className="bg-white rounded-lg p-6 shadow-sm ring-1 ring-slate-200">
                <div className="grid md:grid-cols-2 gap-6">
                    {/* Average Rating */}
                    <div className="text-center">
                        <div className="text-5xl font-bold text-slate-800 mb-2">
                            {avgRating.toFixed(1)}
                        </div>
                        <div className="flex justify-center mb-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                    key={star}
                                    className={`w-5 h-5 ${
                                        star <= Math.round(avgRating)
                                            ? 'fill-amber-400 text-amber-400'
                                            : 'text-slate-300'
                                    }`}
                                />
                            ))}
                        </div>
                        <p className="text-sm text-slate-600">
                            Based on {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}
                        </p>
                    </div>

                    {/* Rating Breakdown */}
                    <div className="space-y-2">
                        {[5, 4, 3, 2, 1].map((rating) => {
                            const percentage = reviews.length > 0 
                                ? (ratingCounts[rating] / reviews.length) * 100 
                                : 0

                            return (
                                <div key={rating} className="flex items-center gap-3">
                                    <span className="text-sm text-slate-600 w-8">{rating} ★</span>
                                    <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-amber-400 transition-all"
                                            style={{ width: `${percentage}%` }}
                                        />
                                    </div>
                                    <span className="text-sm text-slate-600 w-8">
                                        {ratingCounts[rating]}
                                    </span>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>

            {/* Reviews List */}
            <div className="space-y-4">
                {reviews.map((review) => (
                    <div
                        key={review.id}
                        className="bg-white rounded-lg p-6 shadow-sm ring-1 ring-slate-200"
                    >
                        {/* User Info */}
                        <div className="flex items-start gap-4 mb-3">
                            <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center overflow-hidden">
                                {review.user?.image ? (
                                    <Image
                                        src={review.user.image}
                                        alt={review.user.name}
                                        width={40}
                                        height={40}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <User className="w-5 h-5 text-slate-500" />
                                )}
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center justify-between mb-1">
                                    <h4 className="font-medium text-slate-800">
                                        {review.user?.name || 'Anonymous'}
                                    </h4>
                                    <span className="text-xs text-slate-500">
                                        {new Date(review.createdAt).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'short',
                                            day: 'numeric'
                                        })}
                                    </span>
                                </div>
                                <div className="flex">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Star
                                            key={star}
                                            className={`w-4 h-4 ${
                                                star <= review.rating
                                                    ? 'fill-amber-400 text-amber-400'
                                                    : 'text-slate-300'
                                            }`}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Review Text */}
                        <p className="text-slate-700 leading-relaxed">{review.review}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

