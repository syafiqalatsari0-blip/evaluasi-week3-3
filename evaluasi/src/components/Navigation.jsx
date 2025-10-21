import React from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useCartData } from '../hooks/useCart';
import { useAuth } from '../contexts/AuthContext'; 

const Navigation = () => {
  const { totalItems } = useCartData();
  const { user, logout } = useAuth(); 
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout(); 
    navigate('/login'); 
  };

  return (
    <nav className="navigation">
      <div className="nav-brand">
        <Link to="/products">Gen Z</Link>
      </div>

      <div className="nav-links">
        <NavLink
          to="/products"
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          Produk
        </NavLink>

        <NavLink
          to="/cart"
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          Keranjang {totalItems > 0 && <span className="cart-count">({totalItems})</span>}
        </NavLink>

        {user ? (
          <>
            <span className="username"> {user.name}</span>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </>
        ) : (
          <NavLink
            to="/login"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Login
          </NavLink>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
