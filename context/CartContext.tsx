'use client';

import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { Course } from '@/lib/courses-data';

interface CartItem extends Course {
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (course: Course) => void;
  removeFromCart: (courseId: string) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    if (typeof window !== 'undefined') {
      const savedCart = localStorage.getItem('eduflow-cart');
      if (savedCart) {
        try {
          const parsed = JSON.parse(savedCart);
          return Array.isArray(parsed) ? parsed : [];
        } catch (e) {
          console.error('Failed to parse cart from localStorage', e);
        }
      }
    }
    return [];
  });
  const isMounted = useRef(false);

  // Save cart to localStorage on change, but skip the initial render
  useEffect(() => {
    if (isMounted.current) {
      localStorage.setItem('eduflow-cart', JSON.stringify(cart));
    } else {
      isMounted.current = true;
    }
  }, [cart]);

  const addToCart = (course: Course) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === course.id);
      if (existingItem) {
        return prevCart; // Don't add duplicate courses for now, Udemy style
      }
      return [...prevCart, { ...course, quantity: 1 }];
    });
  };

  const removeFromCart = (courseId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== courseId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const totalItems = cart.length;
  const totalPrice = cart.reduce((total, item) => {
    const price = parseFloat(item.price.replace('$', ''));
    return total + price;
  }, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
