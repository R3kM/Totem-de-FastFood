import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './lanches.css'; // Vamos criar esse CSS abaixo

// Importe suas imagens de lanches aqui
import imgLanche from '../assets/lanches.jpeg'; 

export default function Lanches() {
  // Estado para controlar qual lanche está com a descrição aberta
  const [aberto, setAberto] = useState(null);
  // Estado do Carrinho (lista de itens)
  const [carrinho, setCarrinho] = useState([]);

  const listaLanches = [
    { id: 1, nome: "Duplo Cheeseburger", preco: 25.90, desc: "Dois hambúrgueres de carne bovina, queijo derretido, picles e molho especial no pão com gergelim.", img: imgLanche },
    { id: 2, nome: "Sabor Venezolano", preco: 32.00, desc: "Lanche artesanal com banana frita, queijo coalho e carne desfiada típica.", img: imgLanche },
    { id: 3, nome: "X-Bacon Especial", preco: 28.50, desc: "Muito bacon crocante, cheddar e hambúrguer 180g.", img: imgLanche },
  ];

  const adicionarAoCarrinho = (lanche) => {
    setCarrinho([...carrinho, lanche]);
    alert(`${lanche.nome} adicionado!`);
  };

  const toggleDescricao = (id) => {
    setAberto(aberto === id ? null : id);
  };

  return (
    <div className="lanches-container">
      <header className="lanches-header">
        <Link to="/" className="btn-voltar">←</Link>
        <h1>Lançamentos</h1>
        <div className="carrinho-icone">
          🛒 <span>{carrinho.length}</span>
        </div>
      </header>

      <div className="grid-lanches">
        {listaLanches.map((lanche) => (
          <div key={lanche.id} className="card-lanche">
            <div className="image-box">
              <img src={lanche.img} alt={lanche.nome} />
            </div>
            
            <div className="info-lanche">
              <h3>{lanche.nome}</h3>
              <p className="preco">R$ {lanche.preco.toFixed(2)}</p>
              
              <button 
                className="seta-desc" 
                onClick={() => toggleDescricao(lanche.id)}
              >
                {aberto === lanche.id ? '🔼 Ocultar Detalhes' : '🔽 Ver Descrição'}
              </button>

              {aberto === lanche.id && (
                <p className="descricao-texto">{lanche.desc}</p>
              )}

              <button 
                className="btn-comprar" 
                onClick={() => adicionarAoCarrinho(lanche)}
              >
                Adicionar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}