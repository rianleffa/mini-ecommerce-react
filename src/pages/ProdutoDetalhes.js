import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchProduct } from '../services/api';
import { useCart } from '../context/CartContext';

export default function ProdutoDetalhes(){
  const { id } = useParams();
  const nav = useNavigate();
  const { addToCart, items } = useCart();
  const [produto, setProduto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(()=>{
    fetchProduct(id).then(setProduto).catch(e=>setError(e.message)).finally(()=>setLoading(false));
  },[id]);

  if(loading) return <div>Carregando...</div>;
  if(error) return <div className='text-red-600'>Erro: {error}</div>;
  if(!produto) return <div>Nenhum produto</div>;

  const inCart = items.find(i=> i.id===produto.id);
  const reachedStock = inCart ? inCart.qty >= produto.estoque : false;

  function handleAdd(){
    if(produto.estoque === 0) return;
    if(reachedStock) return alert('Estoque máximo atingido');
    addToCart(produto, 1);
    nav('/carrinho');
  }

  return (
    <div className='max-w-2xl'>
      <img src={produto.imagem} alt={produto.nome} className='w-full h-64 object-cover rounded' />
      <h2 className='text-2xl font-bold mt-4'>{produto.nome}</h2>
      <p className='text-gray-700 mt-2'>{produto.descricao}</p>
      <p className='text-green-600 font-bold mt-2'>R$ {produto.preco}</p>
      <p className='mt-1'>Estoque: {produto.estoque}</p>
      <button onClick={handleAdd} disabled={produto.estoque===0 || reachedStock} className='mt-4 px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50'>
        Adicionar ao Carrinho
      </button>
      {reachedStock && <p className='text-red-600 mt-2'>Estoque máximo atingido</p>}
    </div>
  );
}
