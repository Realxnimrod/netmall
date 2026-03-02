'use client'
import { useEffect, useState } from "react"
import Loading from "../Loading"
import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"
import AdminNavbar from "./AdminNavbar"
import AdminSidebar from "./AdminSidebar"
import { useAuth } from "@/lib/contexts/AuthContext"

// Hardcoded admin email - ONLY this email can access admin
const ADMIN_EMAIL = 'nimrodke@icloud.com'

const AdminLayout = ({ children }) => {

    const { user, loading: authLoading } = useAuth()
    const [isAdmin, setIsAdmin] = useState(false)
    const [checking, setChecking] = useState(true)

    useEffect(() => {
        if (!authLoading) {
            // Check if user's email matches the hardcoded admin email
            const adminAccess = user?.email === ADMIN_EMAIL
            setIsAdmin(adminAccess)
            setChecking(false)
            
            console.log('🔐 Admin check:', { 
                userEmail: user?.email, 
                allowedEmail: ADMIN_EMAIL, 
                hasAccess: adminAccess 
            })
        }
    }, [user, authLoading])

    // Show loading while auth is loading
    if (authLoading || checking) {
        return <Loading />
    }

    return (user && isAdmin) ? (
        <div className="flex flex-col h-screen">
            <AdminNavbar />
            <div className="flex flex-1 items-start h-full overflow-y-scroll no-scrollbar bg-slate-50">
                <AdminSidebar />
                <div className="flex-1 h-full p-5 lg:pl-12 lg:pt-12 overflow-y-scroll">
                    {children}
                </div>
            </div>
        </div>
    ) : (
        <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
            <h1 className="text-2xl sm:text-4xl font-semibold text-slate-400">You are not authorized to access this page</h1>
            <Link href="/" className="bg-slate-700 text-white flex items-center gap-2 mt-8 p-2 px-6 max-sm:text-sm rounded-full">
                Go to home <ArrowRightIcon size={18} />
            </Link>
        </div>
    )
}

export default AdminLayout