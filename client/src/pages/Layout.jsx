import React, { useState } from 'react';
import SideBar from '../components/SideBar'
import { Outlet } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { dummyUserData } from '../assets/assets'
import Loading from '../components/Loading'

const Layout = () => {

    const user = dummyUserData
    const [SidebarOpen, setSidebarOpen] = useState(false)
    return user ? ( // shows when user data is available(logged in)
        <div className='w-full flex h-screen'>
            <SideBar SidebarOpen={SidebarOpen} setSidebarOpen={setSidebarOpen} />
            <div className='flex-1 bg-slate-50'>
                <Outlet />
            </div>
            {
                SidebarOpen ?
                    <X className='absolute top-3 right-3 p-2 z-100 bg-white rounded-md shadow w-10 h-10
             text-gray-600 sm:hidden' onClick={() => setSidebarOpen(false)} />
                    :
                    <Menu className='absolute top-3 right-3 p-2 z-100 bg-white rounded-md shadow w-10 h-10
             text-gray-600 sm:hidden' onClick={() => setSidebarOpen(true)} />
            }
        </div>
    )
        : (
            <Loading />
        )
}

export default Layout
