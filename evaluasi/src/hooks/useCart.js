import { useMemo, useCallback } from 'react';
import { useCart } from '../contexts/CartContext';

export const useCartData = () => {
  const { cartItems, addToCart, removeFromCart, updateQuantity, clearCart } = useCart();

  const totalPrice = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  }, [cartItems]);

  const totalItems = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  }, [cartItems]);

  const handleAddToCart = useCallback((product) => {
    addToCart(product);
  }, [addToCart]);

  const handleRemoveFromCart = useCallback((productId) => {
    removeFromCart(productId);
  }, [removeFromCart]);

  const handleUpdateQuantity = useCallback((productId, quantity) => {
    updateQuantity(productId, quantity);
  }, [updateQuantity]);

  const handleClearCart = useCallback(() => {
    clearCart();
  }, [clearCart]);

  return {
    cartItems,
    totalPrice,
    totalItems,
    addToCart: handleAddToCart,
    removeFromCart: handleRemoveFromCart,
    updateQuantity: handleUpdateQuantity,
    clearCart: handleClearCart
  };
};