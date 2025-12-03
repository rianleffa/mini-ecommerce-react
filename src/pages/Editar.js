import React, { useEffect, useRef, useState } from 'react';
import { fetchProduct, updateProduct } from '../services/api';
import { useNavigate, useParams } from 'react-router-dom';

export default function Editar(){
  const { id } = useParams();
  const nomeRef = useRef();
  const nav = useNavigate();
  const [form, setForm] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    fetchProduct(id).then(p=> setForm(p)).finally(()=> setLoading(false));
  },[id]);

  function validate(){
    const err = {};
    if(!form.nome) err.nome = 'Nome obrigatório';
    if(!form.descricao) err.descricao = 'Descrição obrigatória';
    if(form.preco === '' || isNaN(Number(form.preco)) || Number(form.preco) < 0) err.preco = 'Preço inválido';
    if(!form.imagem) err.imagem = 'URL da imagem obrigatória';
    if(form.estoque === '' || isNaN(Number(form.estoque)) || Number(form.estoque) < 0) err.estoque = 'Estoque inválido';
    setErrors(err);
    if(Object.keys(err).length > 0){
      if(err.nome) nomeRef.current?.focus();
      return false;
    }
    return true;
  }

  async function handleSubmit(e){
    e.preventDefault();
    if(!validate()) return;
    await updateProduct(id, { ...form, preco: Number(form.preco), estoque: Number(form.estoque) });
    nav('/');
  }

  if(loading) return <div>Carregando...</div>;
  if(!form) return <div>Produto não encontrado</div>;

  return (
    <div className='max-w-lg'>
      <h2 className='text-2xl font-bold mb-4'>Editar Produto</h2>
      <form onSubmit={handleSubmit} className='space-y-3'>
        <div>
          <label>Nome</label>
          <input ref={nomeRef} value={form.nome} onChange={e=>setForm({...form, nome:e.target.value})} className='w-full border p-2 rounded' />
          {errors.nome && <p className='text-red-600'>{errors.nome}</p>}
        </div>
        <div>
          <label>Descrição</label>
          <textarea value={form.descricao} onChange={e=>setForm({...form, descricao:e.target.value})} className='w-full border p-2 rounded' />
          {errors.descricao && <p className='text-red-600'>{errors.descricao}</p>}
        </div>
        <div>
          <label>Preço</label>
          <input value={form.preco} onChange={e=>setForm({...form, preco:e.target.value})} className='w-full border p-2 rounded' />
          {errors.preco && <p className='text-red-600'>{errors.preco}</p>}
        </div>
        <div>
          <label>Imagem (URL)</label>
          <input value={form.imagem} onChange={e=>setForm({...form, imagem:e.target.value})} className='w-full border p-2 rounded' />
          {errors.imagem && <p className='text-red-600'>{errors.imagem}</p>}
        </div>
        <div>
          <label>Estoque</label>
          <input value={form.estoque} onChange={e=>setForm({...form, estoque:e.target.value})} className='w-full border p-2 rounded' />
          {errors.estoque && <p className='text-red-600'>{errors.estoque}</p>}
        </div>
        <div className='flex gap-2'>
          <button className='px-4 py-2 bg-blue-600 text-white rounded'>Salvar</button>
          <button type='button' onClick={()=> nav('/')} className='px-4 py-2 border rounded'>Cancelar</button>
        </div>
      </form>
    </div>
  );
}
