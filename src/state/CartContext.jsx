import React, { createContext, useContext, useEffect, useState } from 'react';
import { BEATS } from '../data/beats';

const CartContext = createContext(null);

const STORAGE_KEY = 'retrobeats_cart_v1';
const PLAYER_KEY = 'retrobeats_player_v1';

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [currentBeatId, setCurrentBeatId] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Load from localStorage
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setItems(JSON.parse(raw));
      }
      const rawPlayer = window.localStorage.getItem(PLAYER_KEY);
      if (rawPlayer) {
        const parsed = JSON.parse(rawPlayer);
        setCurrentBeatId(parsed.currentBeatId ?? null);
      }
    } catch (e) {
      console.error('Erro ao carregar estado do carrinho', e);
    }
  }, []);

  // Persist cart
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.error('Erro ao salvar carrinho', e);
    }
  }, [items]);

  // Persist player
  useEffect(() => {
    try {
      window.localStorage.setItem(
        PLAYER_KEY,
        JSON.stringify({ currentBeatId })
      );
    } catch (e) {
      console.error('Erro ao salvar player', e);
    }
  }, [currentBeatId]);

  const addToCart = (beat) => {
    setItems((prev) => {
      if (prev.find((i) => i.id === beat.id)) return prev;
      return [...prev, beat];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const clearCart = () => setItems([]);

  const toggleCart = () => setIsCartOpen((v) => !v);

  const total = items.reduce((sum, item) => sum + item.price, 0);

  const currentBeat = BEATS.find((b) => b.id === currentBeatId) || null;

  const value = {
    items,
    addToCart,
    removeFromCart,
    clearCart,
    total,
    isCartOpen,
    toggleCart,
    // Player
    currentBeat,
    currentBeatId,
    setCurrentBeatId,
    isPlaying,
    setIsPlaying,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart deve ser usado dentro de CartProvider');
  return ctx;
}

