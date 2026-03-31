import React, { useState } from "react";
import "./App.css";

// Importe suas imagens aqui (certifique-se de que os nomes e pastas estão corretos)
import bannerImg from "./assets/isagui.png"; 
import lanchesImg from "./assets/lanches.jpeg";
import acImg from './assets/ac.jpeg';
import beImg from './assets/Bebidas.jpeg';
import sobImg from './assets/sobremesa.jpeg';
import comImg from './assets/combos.jpeg';

export default function App() {
  const [pagina, setPagina] = useState("home"); // 'home' ou 'cardapio'
  const [filtro, setFiltro] = useState("Lanches");
  const [carrinho, setCarrinho] = useState([]);

  // Banco de dados de produtos
  const produtos = [
    { id: 1, categoria: "Lanches", nome: "Arepa Pelúa", preco: 28.00, img: lanchesImg, desc: "Carne desfiada com queijo amarelo ralado." },
    { id: 2, categoria: "Lanches", nome: "Pabellón Burger", preco: 35.00, img: lanchesImg, desc: "Hambúrguer com caraota, banana frita e queijo." },
    { id: 3, categoria: "Acompanhamentos", nome: "Tequeños (6 unid)", preco: 22.00, img: acImg, desc: "Palitos de queijo fritos com massa crocante." },
    { id: 4, categoria: "Bebidas", nome: "Papelón con Limón", preco: 12.00, img: beImg, desc: "Bebida doce de cana com limão cravo." },
    { id: 5, categoria: "Sobremesas", nome: "Quesillo Venezolano", preco: 15.00, img: sobImg, desc: "Pudim de leite condensado com toque de baunilha." },
    { id: 6, categoria: "Combos", nome: "Combo Chamo", preco: 55.00, img: comImg, desc: "1 Arepa + 3 Tequeños + 1 Suco natural." },
  ];

  const gerarFatura = () => {
  if (carrinho.length === 0) return;

  const data = new Date().toLocaleString();

  //Gera Fatura
  let fatura = `===== SABOR VENEZOLANO =====\n`;
  fatura += `Data: ${data}\n\n`;
  fatura += `Itens do Pedido:\n`;

  carrinho.forEach((item, index) => {
    fatura += `${index + 1}. ${item.nome} - R$ ${item.preco.toFixed(2)}\n`;
  });

  fatura += `\n-----------------------------\n`;
  fatura += `TOTAL: R$ ${totalCarrinho.toFixed(2)}\n`;
  fatura += `=============================\n`;
  fatura += `Obrigado pela preferência! 🇻🇪`;

  // Criar arquivo para download
  const blob = new Blob([fatura], { type: "text/plain" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "fatura.txt";
  link.click();

  URL.revokeObjectURL(url);
};

  // Funções de Lógica
  const navegarParaCategoria = (cat) => {
    setFiltro(cat);
    setPagina("cardapio");
    window.scrollTo(0, 0);
  };

  const adicionarItem = (p) => {
    // Adiciona um ID único (tempId) para permitir remover duplicatas individualmente
    setCarrinho([...carrinho, { ...p, tempId: Date.now() + Math.random() }]);
  };

  const removerItem = (tempId) => {
    setCarrinho(carrinho.filter(item => item.tempId !== tempId));
  };

  const totalCarrinho = carrinho.reduce((acc, obj) => acc + obj.preco, 0);

  const produtosFiltrados = produtos.filter(p => p.categoria === filtro);

  return (
    <div className="app-container">
      {/* NAVBAR */}
      <nav className="navbar">
        <span className="logo" onClick={() => setPagina("home")}>Sabor Venezolano</span>
        <div className="cart-icon">
          🛒 <span className="badge">{carrinho.length}</span>
        </div>
      </nav>

      {pagina === "home" ? (
        /* TELA INICIAL */
        <div className="home">
          <div className="banner-wrapper">
            <img src={bannerImg} alt="Sabor Venezolano Banner" className="banner-img" />
          </div>

          <h2 className="title">Categorias</h2>
          <div className="categorias-list">
            <div className="cat-item" onClick={() => navegarParaCategoria("Lanches")}>
              <img src={lanchesImg} /><span>Lanches</span>
            </div>
            <div className="cat-item" onClick={() => navegarParaCategoria("Acompanhamentos")}>
              <img src={acImg} /><span>Porções</span>
            </div>
            <div className="cat-item" onClick={() => navegarParaCategoria("Bebidas")}>
              <img src={beImg} /><span>Bebidas</span>
            </div>
            <div className="cat-item" onClick={() => navegarParaCategoria("Sobremesas")}>
              <img src={sobImg} /><span>Doces</span>
            </div>
            <div className="cat-item" onClick={() => navegarParaCategoria("Combos")}>
              <img src={comImg} /><span>Combos</span>
            </div>
          </div>
        </div>
      ) : (
        /* TELA DE CARDÁPIO */
        <div className="cardapio">
          <div className="cardapio-header">
            <button className="back-button" onClick={() => setPagina("home")}>⬅ Voltar</button>
            <h2>{filtro}</h2>
          </div>

          <div className="itens-grid">
            {produtosFiltrados.map(item => (
              <div key={item.id} className="item-card">
                <img src={item.img} alt={item.nome} />
                <div className="item-info">
                  <h3>{item.nome}</h3>
                  <p className="description">{item.desc}</p>
                  <p className="price">R$ {item.preco.toFixed(2)}</p>
                  <button className="add-btn" onClick={() => adicionarItem(item)}>+ Adicionar</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* RESUMO DO PEDIDO (Aparece se houver itens) */}
      {carrinho.length > 0 && (
        <div className="carrinho-footer">
          <h3>Seu Pedido:</h3>
          <div className="carrinho-scroll">
            {carrinho.map(item => (
              <div key={item.tempId} className="carrinho-item">
                <p>{item.nome} - R$ {item.preco.toFixed(2)}</p>
                <button className="remove-btn" onClick={() => removerItem(item.tempId)}>Remover</button>
              </div>
            ))}
          </div>
          <div className="total-box">
            <strong>Total: R$ {totalCarrinho.toFixed(2)}</strong>
            <button className="finish-btn" onClick={gerarFatura}>
  Gerar Fatura
</button>
          </div>
        </div>
      )}
    </div>
  );
}