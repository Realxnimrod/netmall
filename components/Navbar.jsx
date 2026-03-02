'use client'
import { Search, ShoppingCart, User, LogOut, Heart } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useAuth } from "@/lib/contexts/AuthContext";
import toast from "react-hot-toast";

const Navbar = () => {

    const router = useRouter();
    const { user, logout, loading: authLoading } = useAuth();

    const [search, setSearch] = useState('')
    const [showUserMenu, setShowUserMenu] = useState(false)
    const [mounted, setMounted] = useState(false)
    const cartCount = useSelector(state => state.cart.total)
    const wishlistCount = useSelector(state => state.wishlist.items.length)
    
    // Prevent hydration mismatch by only rendering auth UI after mount
    useEffect(() => {
        setMounted(true)
    }, [])
    
    // Debug
    console.log('Navbar - user:', user, 'authLoading:', authLoading, 'mounted:', mounted)
    
    const handleLogout = async () => {
        try {
            await logout();
            toast.success('Logged out successfully');
            router.push('/');
        } catch (error) {
            toast.error('Failed to log out');
        }
    }

    const handleSearch = (e) => {
        e.preventDefault()
        router.push(`/shop?search=${search}`)
    }

    return (
        <nav className="relative bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60">
            <div className="mx-6">
                <div className="flex items-center justify-between max-w-7xl mx-auto py-4 transition-all">

                    <Link href="/" className="relative text-3xl sm:text-4xl font-semibold text-slate-800">
                        <span className="text-indigo-500">Net</span>mall<span className="text-indigo-500 text-5xl leading-0">.</span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden sm:flex items-center gap-4 lg:gap-8 text-slate-600">
                        <Link href="/">Home</Link>
                        <Link href="/shop">Shop</Link>
                        <Link href="/about">About</Link>
                        <Link href="/contact">Contact</Link>
                        <Link href="/checkout">Checkout</Link>

                        <form onSubmit={handleSearch} className="hidden xl:flex items-center w-xs text-sm gap-2 bg-slate-100/80 hover:bg-slate-100 px-4 py-2.5 rounded-full shadow-sm transition">
                            <Search size={18} className="text-slate-500" />
                            <input className="w-full bg-transparent outline-none placeholder-slate-600" type="text" placeholder="Search products" value={search} onChange={(e) => setSearch(e.target.value)} required />
                        </form>

                        <Link href="/wishlist" className="relative flex items-center gap-2 text-slate-700 hover:text-slate-900">
                            <Heart size={18} />
                            Wishlist
                            {wishlistCount > 0 && (
                                <span className="absolute -top-1 left-3 text-[9px] text-white bg-red-500 w-4 h-4 grid place-items-center rounded-full">{wishlistCount}</span>
                            )}
                        </Link>

                        <Link href="/cart" className="relative flex items-center gap-2 text-slate-700 hover:text-slate-900">
                            <ShoppingCart size={18} />
                            Cart
                            <button className="absolute -top-1 left-3 text-[9px] text-white bg-indigo-500 w-4 h-4 grid place-items-center rounded-full">{cartCount}</button>
                        </Link>

                        {mounted && !authLoading && (
                            user ? (
                                <div className="relative">
                                    <button 
                                        onClick={() => setShowUserMenu(!showUserMenu)}
                                        className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-full transition-colors font-medium"
                                    >
                                        <User size={18} />
                                        <span className="max-w-[120px] truncate">{user.displayName || user.email?.split('@')[0] || 'Account'}</span>
                                    </button>
                                    {showUserMenu && (
                                        <>
                                            {/* Backdrop to close menu when clicking outside */}
                                            <div 
                                                className="fixed inset-0 z-40" 
                                                onClick={() => setShowUserMenu(false)}
                                            />
                                            <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl ring-1 ring-slate-200 py-2 z-50">
                                                <div className="px-4 py-3 border-b border-slate-100">
                                                    <p className="text-sm font-semibold text-slate-800 truncate">
                                                        {user.displayName || 'User'}
                                                    </p>
                                                    <p className="text-xs text-slate-500 truncate">{user.email}</p>
                                                </div>
                                                <Link 
                                                    href="/account" 
                                                    className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                                                    onClick={() => setShowUserMenu(false)}
                                                >
                                                    <div className="flex items-center gap-2">
                                                        <User size={16} />
                                                        My Account
                                                    </div>
                                                </Link>
                                                <Link 
                                                    href="/orders" 
                                                    className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                                                    onClick={() => setShowUserMenu(false)}
                                                >
                                                    My Orders
                                                </Link>
                                                <Link 
                                                    href="/wishlist" 
                                                    className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                                                    onClick={() => setShowUserMenu(false)}
                                                >
                                                    My Wishlist
                                                </Link>
                                                {user.email === 'nimrodke@icloud.com' && (
                                                    <Link 
                                                        href="/admin" 
                                                        className="block px-4 py-2 text-sm text-indigo-600 hover:bg-indigo-50 transition-colors font-medium"
                                                        onClick={() => setShowUserMenu(false)}
                                                    >
                                                        Admin Dashboard
                                                    </Link>
                                                )}
                                                <hr className="my-2 border-slate-100" />
                                                <button 
                                                    onClick={handleLogout}
                                                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 transition-colors"
                                                >
                                                    <LogOut size={16} />
                                                    Logout
                                                </button>
                                            </div>
                                        </>
                                    )}
                                </div>
                            ) : (
                                <div className="flex items-center gap-3">
                                    <Link href="/auth/signup" className="text-slate-700 hover:text-slate-900 font-medium">
                                        Sign Up
                                    </Link>
                                    <Link href="/auth/login" className="px-6 py-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full shadow-sm">
                                        Login
                                    </Link>
                                </div>
                            )
                        )}

                    </div>

                    {/* Mobile User Button  */}
                    <div className="sm:hidden flex items-center gap-2">
                        {mounted && !authLoading && (
                            user ? (
                                <button 
                                    onClick={() => setShowUserMenu(!showUserMenu)}
                                    className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-full transition-colors"
                                >
                                    <User size={16} />
                                    <span className="text-sm font-medium">{user.displayName?.split(' ')[0] || 'Me'}</span>
                                </button>
                            ) : (
                                <>
                                    <Link href="/auth/signup" className="text-sm text-slate-700 font-medium">
                                        Sign Up
                                    </Link>
                                    <Link href="/auth/login" className="px-5 py-1.5 bg-indigo-500 hover:bg-indigo-600 text-sm transition text-white rounded-full shadow-sm">
                                        Login
                                    </Link>
                                </>
                            )
                        )}
                    </div>
                </div>
            </div>
            <hr className="border-slate-200" />
        </nav>
    )
}

export default Navbar