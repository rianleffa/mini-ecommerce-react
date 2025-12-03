import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import ProdutoDetalhes from './pages/ProdutoDetalhes';
import Carrinho from './pages/Carrinho';
import Cadastro from './pages/Cadastro';
import Editar from './pages/Editar';
import NotFound from './pages/NotFound';

export default function App(){
  return (
    <div className='min-h-screen'>
      <header className='bg-white shadow'>
        <div className='container mx-auto px-4 py-4 flex justify-between items-center'>
          <h1 className='text-2xl font-bold'>Mini E-commerce</h1>
          <nav className='space-x-4'>
            <Link to="/" className='text-blue-600'>Home</Link>
            <Link to="/carrinho" className='text-blue-600'>Carrinho</Link>
            <Link to="/cadastro" className='text-blue-600'>Cadastro</Link>
          </nav>
        </div>
      </header>
      <main className='container mx-auto px-4 py-8'>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/produto/:id" element={<ProdutoDetalhes/>} />
          <Route path="/carrinho" element={<Carrinho/>} />
          <Route path="/cadastro" element={<Cadastro/>} />
          <Route path="/editar/:id" element={<Editar/>} />
          <Route path="*" element={<NotFound/>} />
        </Routes>
      </main>
    </div>
  );
}
