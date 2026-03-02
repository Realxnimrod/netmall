'use client'
import { ArrowRight, StarIcon } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { useDispatch } from "react-redux"
import { setProduct } from "@/lib/features/product/productSlice"
import { useSelector } from "react-redux"
import ReviewForm from "./ReviewForm"
import ReviewsList from "./ReviewsList"

const ProductDescription = ({ product }) => {

    const [selectedTab, setSelectedTab] = useState('Description')
    const dispatch = useDispatch()
    const products = useSelector(state => state.product.list)

    const handleReviewSubmitted = async (newReview) => {
        // Add the new review to the product
        const updatedProducts = products.map(p => {
            if (p.id === product.id) {
                return {
                    ...p,
                    rating: [...p.rating, newReview]
                }
            }
            return p
        })
        dispatch(setProduct(updatedProducts))
    }

    return (
        <div className="my-18 text-sm text-slate-600">

            {/* Tabs */}
            <div className="flex border-b border-slate-200 mb-6 max-w-2xl">
                {['Description', 'Reviews'].map((tab, index) => (
                    <button className={`${tab === selectedTab ? 'border-b-[1.5px] font-semibold' : 'text-slate-400'} px-3 py-2 font-medium`} key={index} onClick={() => setSelectedTab(tab)}>
                        {tab}
                    </button>
                ))}
            </div>

            {/* Description */}
            {selectedTab === "Description" && (
                <p className="max-w-xl">{product.description}</p>
            )}

            {/* Reviews */}
            {selectedTab === "Reviews" && (
                <div className="space-y-8 mt-6">
                    {/* Reviews List */}
                    <ReviewsList reviews={product.rating} />
                    
                    {/* Review Form */}
                    <div className="mt-8">
                        <ReviewForm 
                            productId={product.id} 
                            onReviewSubmitted={handleReviewSubmitted}
                        />
                    </div>
                </div>
            )}

            {/* Seller Info - Removed for single-store platform */}
        </div>
    )
}

export default ProductDescription