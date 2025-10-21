import React from 'react';
import { Link } from 'react-router-dom';
import { useCartData } from '../hooks/useCart';

const ProductCard = ({ product }) => {
  const { addToCart } = useCartData();

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className="product-card">
      <Link to={`/products/${product.id}`}>
        <img src={product.image} alt={product.title} className="product-image" />
        <h3 className="product-title">{product.title}</h3>
      </Link>
      <p className="product-price">${product.price.toFixed(2)}</p>
      <button onClick={handleAddToCart} className="btn add-to-cart-btn">
        Tambah ke Keranjang
      </button>
    </div>
  );
};

export default ProductCard;