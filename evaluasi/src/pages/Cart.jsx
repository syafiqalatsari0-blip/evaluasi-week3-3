import React from 'react';
import { Link } from 'react-router-dom';
import { useCartData } from '../hooks/useCart';
import ErrorBoundary from '../components/ErrorBoundary';

const Cart = () => {
  const { cartItems, totalPrice, totalItems, removeFromCart, updateQuantity } = useCartData();

  if (cartItems.length === 0) {
    return (
      <div className="cart-empty">
        <h1>Keranjang Belanja</h1>
        <p>Keranjang kamu kosong, bro</p>
        <Link to="/products" className="btn">Belanja Sekarang</Link>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h1>Keranjang Belanja</h1>
      <ErrorBoundary>
        <div className="cart-items">
          {cartItems.map(item => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.title} className="cart-item-image" />
              <div className="cart-item-details">
                <h3>{item.title}</h3>
                <p className="cart-item-price">${item.price.toFixed(2)}</p>
                <div className="cart-item-quantity">
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="quantity-btn"
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="quantity-btn"
                  >
                    +
                  </button>
                </div>
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="remove-btn"
                >
                  Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      </ErrorBoundary>
      
      <div className="cart-summary">
        <div className="cart-total">
          <p>Total Item: {totalItems}</p>
          <p>Total Harga: ${totalPrice.toFixed(2)}</p>
        </div>
        <div className="cart-actions">
          <Link to="/products" className="btn btn-secondary">Lanjut Belanja</Link>
          <Link to="/checkout" className="btn">Checkout</Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;