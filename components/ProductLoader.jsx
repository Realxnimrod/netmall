'use client'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { setProduct } from '@/lib/features/product/productSlice'
import toast from 'react-hot-toast'

export default function ProductLoader() {
    const dispatch = useDispatch()

    useEffect(() => {
        loadProducts()
    }, [])

    const loadProducts = async () => {
        try {
            console.log('🔄 Fetching products from Firestore...')
            const res = await fetch('/api/products')
            
            if (!res.ok) {
                console.error('❌ Failed to fetch products:', res.status)
                toast.error('Failed to load products. Please refresh.')
                return
            }
            
            const data = await res.json()
            console.log('📦 Received from API:', data)
            
            if (data.products && data.products.length > 0) {
                console.log(`✅ Loaded ${data.products.length} products from Firestore`)
                dispatch(setProduct(data.products))
                toast.success(`Loaded ${data.products.length} products`, { duration: 2000, icon: '📦' })
            } else {
                console.warn('⚠️ No products in Firestore database')
                toast.error('No products found. Please add products from admin dashboard.')
            }
        } catch (error) {
            console.error('❌ Error loading products:', error)
            toast.error('Error loading products. Check console.')
        }
    }

    return null // This component doesn't render anything
}

