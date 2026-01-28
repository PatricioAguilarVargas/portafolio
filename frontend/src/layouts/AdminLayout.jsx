import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../features/admin/components/Sidebar';

const AdminLayout = () => {
    return (
        <div className="min-h-screen bg-slate-100 dark:bg-slate-950 flex">
            <Sidebar />
            <main className="flex-1 md:ml-64 p-8">
                <div className="max-w-6xl mx-auto">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default AdminLayout;
