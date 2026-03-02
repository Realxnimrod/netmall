'use client'
import { useState, useEffect } from 'react'
import { Plus, MapPin, Trash2, Check } from 'lucide-react'
import { useAuth } from '@/lib/contexts/AuthContext'
import toast from 'react-hot-toast'

export default function AddressManager({ onAddressSelect, selectedAddressId }) {
    const { user } = useAuth()
    const [addresses, setAddresses] = useState([])
    const [showForm, setShowForm] = useState(false)
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        street: '',
        city: '',
        state: '',
        zip: '',
        country: 'Kenya'
    })

    useEffect(() => {
        if (user) {
            fetchAddresses()
        }
    }, [user])

    const fetchAddresses = async () => {
        try {
            const res = await fetch(`/api/address?userId=${user.uid}`)
            if (res.ok) {
                const data = await res.json()
                setAddresses(data.addresses || [])
                
                // Auto-select first address if none selected
                if (data.addresses?.length > 0 && !selectedAddressId) {
                    onAddressSelect(data.addresses[0])
                }
            }
        } catch (error) {
            console.error('Error fetching addresses:', error)
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)

        try {
            const res = await fetch('/api/address', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId: user.uid,
                    ...formData
                })
            })

            if (!res.ok) throw new Error('Failed to add address')

            const data = await res.json()
            toast.success('Address added successfully!')
            
            // Refresh addresses
            await fetchAddresses()
            
            // Reset form
            setFormData({
                name: '',
                phone: '',
                street: '',
                city: '',
                state: '',
                zip: '',
                country: 'Kenya'
            })
            setShowForm(false)
        } catch (error) {
            toast.error(error.message || 'Failed to add address')
        } finally {
            setLoading(false)
        }
    }

    const handleDelete = async (addressId) => {
        if (!confirm('Delete this address?')) return

        try {
            const res = await fetch(`/api/address?id=${addressId}`, {
                method: 'DELETE'
            })

            if (!res.ok) throw new Error('Failed to delete address')

            toast.success('Address deleted')
            fetchAddresses()
            
            // Clear selection if deleted address was selected
            if (selectedAddressId === addressId) {
                onAddressSelect(null)
            }
        } catch (error) {
            toast.error(error.message || 'Failed to delete address')
        }
    }

    return (
        <div className="bg-white rounded-lg p-6 shadow-sm ring-1 ring-slate-200">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Delivery Address</h2>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="flex items-center gap-2 text-sm text-indigo-600 hover:text-indigo-700 font-medium"
                >
                    <Plus size={16} />
                    Add New Address
                </button>
            </div>

            {/* Add Address Form */}
            {showForm && (
                <form onSubmit={handleSubmit} className="mb-6 p-4 bg-slate-50 rounded-lg space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs font-medium text-slate-700 mb-1">
                                Full Name *
                            </label>
                            <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                                className="w-full p-2 border border-slate-200 rounded text-sm outline-indigo-500"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-700 mb-1">
                                Phone Number *
                            </label>
                            <input
                                type="tel"
                                value={formData.phone}
                                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                className="w-full p-2 border border-slate-200 rounded text-sm outline-indigo-500"
                                required
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">
                            Street Address *
                        </label>
                        <input
                            type="text"
                            value={formData.street}
                            onChange={(e) => setFormData({...formData, street: e.target.value})}
                            className="w-full p-2 border border-slate-200 rounded text-sm outline-indigo-500"
                            placeholder="Building, street name"
                            required
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs font-medium text-slate-700 mb-1">
                                City *
                            </label>
                            <input
                                type="text"
                                value={formData.city}
                                onChange={(e) => setFormData({...formData, city: e.target.value})}
                                className="w-full p-2 border border-slate-200 rounded text-sm outline-indigo-500"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-700 mb-1">
                                State/County
                            </label>
                            <input
                                type="text"
                                value={formData.state}
                                onChange={(e) => setFormData({...formData, state: e.target.value})}
                                className="w-full p-2 border border-slate-200 rounded text-sm outline-indigo-500"
                            />
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-4 py-2 bg-indigo-600 text-white rounded text-sm font-medium hover:bg-indigo-700 disabled:opacity-50"
                        >
                            {loading ? 'Saving...' : 'Save Address'}
                        </button>
                        <button
                            type="button"
                            onClick={() => setShowForm(false)}
                            className="px-4 py-2 border border-slate-300 text-slate-700 rounded text-sm font-medium hover:bg-slate-50"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            )}

            {/* Saved Addresses */}
            {addresses.length === 0 ? (
                <div className="text-center py-8 text-slate-500">
                    <MapPin className="w-12 h-12 mx-auto mb-2 text-slate-300" />
                    <p className="text-sm">No saved addresses</p>
                    <p className="text-xs mt-1">Add an address to continue</p>
                </div>
            ) : (
                <div className="space-y-3">
                    {addresses.map((address) => (
                        <div
                            key={address.id}
                            onClick={() => onAddressSelect(address)}
                            className={`relative p-4 border-2 rounded-lg cursor-pointer transition-all ${
                                selectedAddressId === address.id
                                    ? 'border-indigo-600 bg-indigo-50'
                                    : 'border-slate-200 hover:border-slate-300'
                            }`}
                        >
                            {selectedAddressId === address.id && (
                                <div className="absolute top-3 right-3 bg-indigo-600 text-white rounded-full p-1">
                                    <Check size={14} />
                                </div>
                            )}
                            <div className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-slate-400 mt-1 flex-shrink-0" />
                                <div className="flex-1 min-w-0">
                                    <p className="font-medium text-slate-800">{address.name}</p>
                                    <p className="text-sm text-slate-600 mt-1">{address.phone}</p>
                                    <p className="text-sm text-slate-600 mt-1">
                                        {address.street}, {address.city}
                                        {address.state && `, ${address.state}`}
                                        {address.country && `, ${address.country}`}
                                    </p>
                                </div>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        handleDelete(address.id)
                                    }}
                                    className="p-2 text-red-500 hover:bg-red-50 rounded-full flex-shrink-0"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

