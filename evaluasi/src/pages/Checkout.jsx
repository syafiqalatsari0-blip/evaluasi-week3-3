import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCartData } from '../hooks/useCart';

const Checkout = () => {
  const { isAuthenticated, user } = useAuth();
  const { cartItems, totalPrice, clearCart } = useCartData();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  const handleCheckout = () => {
    alert(`Checkout berhasil, ${user.username}! Total: $${totalPrice.toFixed(2)}`);
    clearCart();
    navigate('/products');
  };

  return (
    <div className="checkout-container">
      <h1>Checkout</h1>
      <div className="checkout-info">
        <h2>Info Pembeli</h2>
        <p>Username: {user.username}</p>
      </div>
      
      <div className="checkout-items">
        <h2>Barang yang Dibeli</h2>
        {cartItems.map(item => (
          <div key={item.id} className="checkout-item">
            <img src={item.image} alt={item.title} className="checkout-item-image" />
            <div className="checkout-item-details">
              <h3>{item.title}</h3>
              <p>${item.price.toFixed(2)} x {item.quantity}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="checkout-summary">
        <h2>Ringkasan Pembayaran</h2>
        <p>Total: ${totalPrice.toFixed(2)}</p>
        <button onClick={handleCheckout} className="btn">Bayar Sekarang</button>
      </div>
    </div>
  );
};

export default Checkout;