import React from 'react';
import { Routes, Route } from 'react-router-dom';
import StorePage from './pages/StorePage';
import Navbar from './components/Navbar';
import MiniPlayer from './components/MiniPlayer';
import CartSidebar from './components/CartSidebar';
import { useCart } from './state/CartContext';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import RequireAdmin from './lib/RequireAdmin';

function AppShell() {
  const { isCartOpen } = useCart();

  return (
    <div className="min-h-screen bg-background text-white flex flex-col">
      <Navbar />
      <main className="flex-1 px-4 sm:px-6 lg:px-10 py-6 max-w-6xl w-full mx-auto">
        <Routes>
          <Route path="/" element={<StorePage />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={(
              <RequireAdmin>
                <AdminDashboard />
              </RequireAdmin>
            )}
          />
        </Routes>
      </main>
      <MiniPlayer />
      {isCartOpen && <CartSidebar />}
    </div>
  );
}

export default function App() {
  return <AppShell />;
}
