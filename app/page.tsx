"use client";

import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Package, 
  Upload, 
  Search, 
  DollarSign, 
  ExternalLink,
  SlidersHorizontal,
  ShoppingBag,
  FileSpreadsheet
} from 'lucide-react';

export default function CustomDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
    // Lista de produtos com Preço do Cliente e Comissao do Admin
  const [products] = useState([
    { 
      id: '3', 
      title: 'Fone Gamer Bluetooth', 
      store: 'Shopee', 
      finalPrice: 20.00,  // preco que o cliente ve no what
      commission: 8.00,   // lucro do dono do bot
      clicks: 12,
      image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=100&q=80',
      link: '#' 
    },
    { 
      id: '3-ML', 
      title: 'Fone Gamer Bluetooth', 
      store: 'Mercado Livre', 
      finalPrice: 30.00, 
      commission: 10.00, 
      clicks: 8,
      image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=100&q=80',
      link: '#' 
    },
    { 
      id: '1', 
      title: 'Smartphone Galaxy S23', 
      store: 'Mercado Livre', 
      finalPrice: 3499.00, 
      commission: 120.00, 
      clicks: 15,
      image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=100&q=80',
      link: '#' 
    },
    { 
      id: '4', 
      title: 'Kit Utensílios Cozinha Luxo', 
      store: 'Shopee', 
      finalPrice: 52.76, 
      commission: 12.50, 
      clicks: 5,
      image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=100&q=80',
      link: '#' 
    },
    { 
      id: '5', 
      title: 'Relógio Masculino Elegance', 
      store: 'Mercado Livre', 
      finalPrice: 129.90, 
      commission: 25.00, 
      clicks: 9,
      image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=100&q=80',
      link: '#' 
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStore, setSelectedStore] = useState('Todas');

  const filteredProducts = products.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStore = selectedStore === 'Todas' || item.store === selectedStore;
    return matchesSearch && matchesStore;
  });

  const totalCommission = filteredProducts.reduce((acc, item) => acc + item.commission, 0);

  return (
    <div className="flex min-h-screen bg-[#070a12] text-slate-200 font-sans">
      
      {/* ================= SIDEBAR COM APENAS 3 OPÇÕES ================= */}
      <aside className="w-60 bg-[#0c101d] border-r border-slate-800/80 p-4 hidden md:block shrink-0">
        <div className="space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 px-3 mb-3 block">
            NAVEGAÇÃO
          </span>

          {[
            { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
            { id: 'produtos', label: 'Produtos', icon: Package },
            { id: 'importar', label: 'Importar CSV', icon: Upload },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition ${
                  isActive 
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                }`}
              >
                <Icon size={16} />
                {item.label}
              </button>
            );
          })}
        </div>
      </aside>

      {/* ================= CONTEÚDO PRINCIPAL ================= */}
      <main className="flex-1 p-6 lg:p-8 space-y-6 overflow-y-auto">
        
        {/* CONTEÚDO DA ABA DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-white tracking-tight">Dashboard</h1>
              <p className="text-slate-400 text-xs mt-0.5">Visão geral do bot de ofertas</p>
            </div>

            {/* 1. TABELA DE PRODUTOS RECENTES */}
            <div className="bg-[#0f1422] border border-slate-800/80 rounded-2xl overflow-hidden shadow-xl">
              
              <div className="p-5 border-b border-slate-800/80 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-base font-bold text-white flex items-center gap-2">
                    <ShoppingBag size={18} className="text-emerald-400" /> Produtos Recentes
                  </h2>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  {/* Busca */}
                  <div className="relative flex-1 sm:w-56">
                    <Search className="absolute left-3 top-2.5 text-slate-500" size={15} />
                    <input 
                      type="text"
                      placeholder="Buscar produto..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full bg-[#070a12] border border-slate-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  {/* Filtro */}
                  <div className="flex items-center gap-1 bg-[#070a12] border border-slate-800 rounded-xl px-2.5 py-1.5">
                    <SlidersHorizontal size={13} className="text-slate-500" />
                    <select 
                      value={selectedStore}
                      onChange={(e) => setSelectedStore(e.target.value)}
                      className="bg-transparent text-xs text-slate-300 focus:outline-none"
                    >
                      <option value="Todas" className="bg-[#0f1422]">Todas as Lojas</option>
                      <option value="Shopee" className="bg-[#0f1422]">Shopee</option>
                      <option value="Mercado Livre" className="bg-[#0f1422]">Mercado Livre</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Tabela de Produtos */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-[#070a12] text-slate-400 border-b border-slate-800/80 uppercase text-[10px] tracking-wider font-bold">
                      <th className="p-4">ID Bot</th>
                      <th className="p-4">Produto</th>
                      <th className="p-4">Loja</th>
                      <th className="p-4">Preço Cliente</th>
                      <th className="p-4">Comissão (Admin)</th>
                      <th className="p-4">Cliques</th>
                      <th className="p-4 text-right">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/50">
                    {filteredProducts.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-800/30 transition">
                        <td className="p-4 font-mono text-emerald-400 font-bold">#{item.id}</td>
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <img 
                              src={item.image} 
                              alt={item.title} 
                              className="w-8 h-8 rounded-lg object-cover bg-slate-800 border border-slate-700/50" 
                            />
                            <span className="font-semibold text-slate-200 line-clamp-1">{item.title}</span>
                          </div>
                        </td>
                        <td className="p-4 text-slate-400">{item.store}</td>
                        <td className="p-4 font-semibold text-slate-200">R$ {item.finalPrice.toFixed(2)}</td>
                        <td className="p-4 font-bold text-emerald-400">+ R$ {item.commission.toFixed(2)}</td>
                        <td className="p-4 font-mono text-slate-300">{item.clicks}</td>
                        <td className="p-4 text-right">
                          <a href={item.link} className="inline-flex items-center gap-1 px-3 py-1 bg-[#070a12] hover:bg-slate-800 border border-slate-700/60 text-emerald-400 rounded-lg transition text-[11px] font-semibold">
                            Ver <ExternalLink size={12} />
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            </div>

            {/* 2. CARDS ABAIXO DA TABELA */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Card: Buscas Hoje */}
              <div className="bg-[#0f1422] border border-slate-800/80 p-5 rounded-2xl flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Buscas Hoje</span>
                  <p className="text-3xl font-extrabold text-white mt-1">128</p>
                  <span className="text-xs text-emerald-400 font-medium inline-block mt-1">↑ 12% vs ontem</span>
                </div>
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl">
                  <Search size={22} />
                </div>
              </div>

              {/* Card: Comissão Estimada */}
              <div className="bg-[#0f1422] border border-slate-800/80 p-5 rounded-2xl flex items-center justify-between border-l-4 border-l-emerald-500">
                <div>
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Comissão Estimada</span>
                  <p className="text-3xl font-extrabold text-emerald-400 mt-1">R$ {totalCommission.toFixed(2)}</p>
                  <span className="text-xs text-emerald-400 font-medium inline-block mt-1">↑ 15% vs ontem</span>
                </div>
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl">
                  <DollarSign size={22} />
                </div>
              </div>

            </div>
          </div>
        )}

        {/* CONTEÚDO DA ABA PRODUTOS */}
        {activeTab === 'produtos' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-white tracking-tight">Gestão de Produtos</h1>
              <p className="text-slate-400 text-xs mt-0.5">Lista completa de produtos cadastrados no bot</p>
            </div>
            
            <div className="bg-[#0f1422] border border-slate-800/80 rounded-2xl p-6 text-center text-slate-400 text-xs">
              Lista e gestão completa de produtos.
            </div>
          </div>
        )}

        {/* CONTEÚDO DA ABA IMPORTAR CSV */}
        {activeTab === 'importar' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-white tracking-tight">Importar CSV</h1>
              <p className="text-slate-400 text-xs mt-0.5">Envie seus arquivos de produtos em lote</p>
            </div>

            <div className="bg-[#0f1422] border border-slate-800/80 rounded-2xl p-12 text-center flex flex-col items-center justify-center border-dashed">
              <FileSpreadsheet size={48} className="text-emerald-400 mb-3" />
              <p className="text-sm font-semibold text-white">Arraste seu arquivo CSV aqui</p>
              <p className="text-xs text-slate-500 mt-1">ou clique para selecionar do computador</p>
            </div>
          </div>
        )}

      </main>

    </div>
  );
}