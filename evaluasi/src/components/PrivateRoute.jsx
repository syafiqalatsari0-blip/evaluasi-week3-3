import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useCartData } from '../hooks/useCart';
import { useAuth } from '../contexts/AuthContext';

const Navigation = () => {
  const { totalItems } = useCartData();
  const { isAuthenticated, user, logout } = useAuth();
  const location = useLocation();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const handleLogout = () => {
    logout();
    setShowLogoutConfirm(false);
    
    window.location.href = '/products';
  };

  return (
    <nav className="navigation">
      <div className="nav-brand">
        <Link to="/products">Toko Monokrom</Link>
      </div>
      <div className="nav-links">
        <NavLink 
          to="/products" 
          className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
        >
          Produk
        </NavLink>
        <NavLink 
          to="/cart" 
          className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
        >
          Keranjang {totalItems > 0 && <span className="cart-count">({totalItems})</span>}
        </NavLink>
        {isAuthenticated ? (
          <>
            <NavLink 
              to="/checkout" 
              className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
            >
              Checkout
            </NavLink>
            <div className="nav-user-section">
              <span className="nav-user">Halo, {user?.username}</span>
              <button 
                onClick={() => setShowLogoutConfirm(true)}
                className="nav-logout-btn"
              >
                Logout
              </button>
            </div>
          </>
        ) : (
          <NavLink 
            to="/login" 
            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
          >
            Login
          </NavLink>
        )}
      </div>

      
      {showLogoutConfirm && (
        <div className="logout-confirm-modal">
          <div className="logout-confirm-content">
            <h3>Yakin mau logout?</h3>
            <p>Kamu akan keluar dari akunmu</p>
            <div className="logout-confirm-actions">
              <button 
                onClick={() => setShowLogoutConfirm(false)}
                className="btn btn-secondary"
              >
                Batal
              </button>
              <button 
                onClick={handleLogout}
                className="btn"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;