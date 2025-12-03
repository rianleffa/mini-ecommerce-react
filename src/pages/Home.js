import React, { useEffect, useState } from 'react';
import { fetchProducts } from '../services/api';
import { Link } from 'react-router-dom';

export default function Home(){
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(()=>{
    let mounted = true;
    fetchProducts()
      .then(data=>{ if(mounted) setProdutos(data); })
      .catch(err=> setError(err.message))
      .finally(()=> setLoading(false));
    return ()=> mounted = false;
  },[]);

  if(loading) return <div>Carregando...</div>;
  if(error) return <div className='text-red-600'>Erro: {error}</div>;

  return (
    <div className='grid md:grid-cols-3 gap-6'>
      {produtos.map(p=> (
        <div key={p.id} className='card'>
          <img src={p.imagem} alt={p.nome} className='w-full h-40 object-cover rounded' />
          <h2 className='text-xl font-semibold mt-3'>{p.nome}</h2>
          <p className='text-sm text-gray-600'>{p.descricao}</p>
          <p className='text-green-600 font-bold mt-2'>R$ {p.preco}</p>
          {p.estoque === 0 ? <p className='text-red-500'>Esgotado</p> : null}
          <div className='mt-3 flex gap-2'>
            <Link to={`/produto/${p.id}`} className='px-3 py-2 bg-blue-500 text-white rounded'>Ver detalhes</Link>
            <Link to={`/editar/${p.id}`} className='px-3 py-2 border rounded'>Editar</Link>
          </div>
        </div>
      ))}
    </div>
  );
}
