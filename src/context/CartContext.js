import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function useCart(){ return useContext(CartContext); }

export function CartProvider({ children }){
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem('cart_v1');
      return raw ? JSON.parse(raw) : [];
    } catch { return []; }
  });

  useEffect(()=>{
    localStorage.setItem('cart_v1', JSON.stringify(items));
  },[items]);

  function addToCart(product, qty=1){
    setItems(prev => {
      const found = prev.find(p=>p.id===product.id);
      if(found){
        // limit by stock
        const newQty = Math.min(found.qty + qty, product.estoque);
        return prev.map(p=> p.id===product.id ? {...p, qty:newQty} : p);
      }
      return [...prev, { ...product, qty: Math.min(qty, product.estoque) }];
    });
  }

  function removeFromCart(id){
    setItems(prev => prev.filter(p=>p.id!==id));
  }

  function changeQty(id, qty){
    setItems(prev => prev.map(p=> p.id===id ? {...p, qty: Math.max(1, Math.min(qty, p.estoque))} : p));
  }

  function clear(){
    setItems([]);
  }

  const total = items.reduce((s,p)=> s + p.qty * Number(p.preco), 0);

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, changeQty, clear, total }}>
      {children}
    </CartContext.Provider>
  );
}
