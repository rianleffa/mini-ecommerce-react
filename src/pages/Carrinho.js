import React from 'react';
import { useCart } from '../context/CartContext';

export default function Carrinho(){
  const { items, changeQty, removeFromCart, total } = useCart();

  if(items.length === 0) return <div>Seu carrinho está vazio</div>;

  return (
    <div>
      <h2 className='text-2xl font-bold mb-4'>Carrinho</h2>
      <div className='space-y-4'>
        {items.map(it=> (
          <div key={it.id} className='card flex items-center gap-4'>
            <img src={it.imagem} alt={it.nome} className='w-24 h-24 object-cover rounded' />
            <div className='flex-1'>
              <h3 className='font-semibold'>{it.nome}</h3>
              <p>Preço unitário: R$ {it.preco}</p>
              <p>Estoque máximo: {it.estoque}</p>
              <div className='mt-2 flex items-center gap-2'>
                <button onClick={()=> changeQty(it.id, it.qty - 1)} disabled={it.qty<=1} className='px-2 py-1 border rounded'>-</button>
                <span>{it.qty}</span>
                <button onClick={()=> changeQty(it.id, it.qty + 1)} disabled={it.qty>=it.estoque} className='px-2 py-1 border rounded'>+</button>
                <button onClick={()=> removeFromCart(it.id)} className='ml-4 px-3 py-1 bg-red-500 text-white rounded'>Remover</button>
              </div>
            </div>
            <div className='text-right'>
              <p>Subtotal</p>
              <p className='font-bold'>R$ {(it.qty * Number(it.preco)).toFixed(2)}</p>
            </div>
          </div>
        ))}
      </div>
      <div className='mt-6 text-right'>
        <p className='font-bold text-xl'>Total: R$ {total.toFixed(2)}</p>
      </div>
    </div>
  );
}
