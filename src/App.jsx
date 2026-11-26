import { useState } from "react";

import Header from "./components/Header";
import Hero from "./components/Hero";
import UnitSelector from "./components/UnitSelector";
import ProductList from "./components/Productlist";
import Promocoes from "./components/Promocoes";
import Auth from "./components/Auth";

import { produtos } from "./data/produtos";
import { unidades } from "./data/unidades";

// programa de fidelidade
function Fidelidade({ pontos }) {
  const meta = 10;
  const progresso = ((pontos % meta) / meta) * 100;

  return (
    <section
      style={{
        backgroundColor: "#f4eddf",
        color: "#211c17",
        padding: "45px 20px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          backgroundColor: "#fffaf1",
          padding: "30px",
          borderRadius: "15px",
        }}
      >
        <h2>🌵 Fidelidade Raízes</h2>

        <p>Cada compra te aproxima de uma recompensa!</p>

        <h3 style={{ fontSize: "38px", color: "#8b4513" }}>
          {pontos} pontos
        </h3>

        <p>
          Faltam {meta - (pontos % meta)} pontos para completar
          a próxima recompensa.
        </p>

        <div
          style={{
            width: "100%",
            height: "16px",
            backgroundColor: "#e5d8c5",
            borderRadius: "20px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${progresso}%`,
              height: "100%",
              backgroundColor: "#8b4513",
              transition: "0.4s",
            }}
          />
        </div>

        <p style={{ marginTop: "20px" }}>
          🎁 A cada 10 pontos, você ganha uma recompensa especial.
        </p>

        <p style={{ fontSize: "14px", color: "#776858" }}>
          Ganhe 1 ponto a cada R$ 10,00 em compras.
        </p>
      </div>
    </section>
  );
}

// aviso de privacidade (lgpd)
function ConsentimentoLGPD() {
  const [visivel, setVisivel] = useState(
    !localStorage.getItem("consentimento-raizes")
  );

  function responder(opcao) {
    localStorage.setItem("consentimento-raizes", opcao);
    setVisivel(false);
  }

  if (!visivel) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: "20px",
        left: "20px",
        right: "20px",
        zIndex: 9999,
        backgroundColor: "#fffaf1",
        color: "#211c17",
        padding: "25px",
        borderRadius: "15px",
        boxShadow: "0 5px 25px rgba(0,0,0,0.25)",
        maxWidth: "600px",
        margin: "0 auto",
      }}
    >
      <h3>🔒 Privacidade e proteção de dados</h3>

      <p style={{ lineHeight: "1.6" }}>
        O Raízes do Nordeste utiliza informações como nome,
        telefone e detalhes do pedido para simular o atendimento
        e a realização de compras.
      </p>

      <p style={{ lineHeight: "1.6", fontSize: "14px" }}>
        Este projeto é demonstrativo. Os dados são utilizados
        durante a navegação e não existe banco de dados integrado.
        Ao enviar o pedido pelo WhatsApp, as informações
        preenchidas serão compartilhadas na mensagem enviada.
      </p>

      <div
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          marginTop: "20px",
        }}
      >
        <button
          onClick={() => responder("ciente")}
          style={{
            flex: "1",
            padding: "13px",
            backgroundColor: "#8b4513",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Estou ciente
        </button>

        <button
          onClick={() => responder("fechado")}
          style={{
            flex: "1",
            padding: "13px",
            backgroundColor: "#e5d8c5",
            color: "#211c17",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Fechar aviso
        </button>
      </div>
    </div>
  );
}

function App() {
  const [unidadeSelecionada, setUnidadeSelecionada] = useState(1);
  const [carrinho, setCarrinho] = useState([]);

  const [nomeCliente, setNomeCliente] = useState("");
  const [telefoneCliente, setTelefoneCliente] = useState("");
  const [observacoes, setObservacoes] = useState("");
  const [metodoPagamento, setMetodoPagamento] = useState("");

  const [statusPedido, setStatusPedido] = useState(null);
  const [pedidoFinalizado, setPedidoFinalizado] = useState(false);

  // pontos de fidelidade
  const [pontosFidelidade, setPontosFidelidade] = useState(0);

  // autenticação simulada
  const [usuarioLogado, setUsuarioLogado] = useState(() => {
    return JSON.parse(
      localStorage.getItem("usuario-logado-raizes") || "null"
    );
  });

  const [mostrarAuth, setMostrarAuth] = useState(false);

  // login
  function fazerLogin(usuario) {
    setUsuarioLogado(usuario);
    setMostrarAuth(false);

    setNomeCliente(usuario.nome);
  }

  // logout
  function sairDaConta() {
    localStorage.removeItem("usuario-logado-raizes");
    setUsuarioLogado(null);
    setMostrarAuth(false);
    setNomeCliente("");
  }

  const produtosFiltrados = produtos.filter((produto) =>
    produto.unidades.includes(Number(unidadeSelecionada))
  );

  // adicionar produto ou promoção
  function adicionarAoCarrinho(produto) {
    if (!produto.promocao) {
      const estoqueDisponivel =
        produto.estoque?.[unidadeSelecionada] ?? 0;

      const quantidadeAtual =
        carrinho.find((item) => item.id === produto.id)?.quantidade ?? 0;

      if (quantidadeAtual >= estoqueDisponivel) {
        alert("Limite de estoque disponível atingido!");
        return;
      }
    }

    setCarrinho((carrinhoAtual) => {
      const existente = carrinhoAtual.find(
        (item) => item.id === produto.id
      );

      if (existente) {
        return carrinhoAtual.map((item) =>
          item.id === produto.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        );
      }

      return [...carrinhoAtual, { ...produto, quantidade: 1 }];
    });
  }

  // adcionar promoçao
  function adicionarPromocao(promocao) {
    adicionarAoCarrinho({
      ...promocao,
      promocao: true,
    });

    document.getElementById("carrinho")?.scrollIntoView({
      behavior: "smooth",
    });
  }

  // trocar unidade
  function trocarUnidade(novaUnidade) {
    if (Number(novaUnidade) === Number(unidadeSelecionada)) {
      return;
    }

    if (carrinho.length > 0) {
      alert("O carrinho será esvaziado ao trocar de unidade.");
      setCarrinho([]);
    }

    setUnidadeSelecionada(Number(novaUnidade));
  }

  // diminuir quantidade
  function diminuirQuantidade(id) {
    setCarrinho((carrinhoAtual) =>
      carrinhoAtual
        .map((item) =>
          item.id === id
            ? { ...item, quantidade: item.quantidade - 1 }
            : item
        )
        .filter((item) => item.quantidade > 0)
    );
  }

  // remover item
  function removerDoCarrinho(id) {
    setCarrinho((carrinhoAtual) =>
      carrinhoAtual.filter((item) => item.id !== id)
    );
  }

  // quantidade total
  const quantidadeCarrinho = carrinho.reduce(
    (total, item) => total + item.quantidade,
    0
  );

  // valor total
  const valorTotal = carrinho.reduce(
    (total, item) => total + item.preco * item.quantidade,
    0
  );

  // finalizar pedido e iniciar acompanhamento
  function finalizarPedido(event) {
    event.preventDefault();

    if (carrinho.length === 0) {
      alert("Adicione produtos ao carrinho antes de finalizar.");
      return;
    }

    if (!metodoPagamento) {
      alert("Selecione uma forma de pagamento.");
      return;
    }

    // calcular: 1 ponto a cada R$ 10
    const pontosGanhos = Math.floor(valorTotal / 10);
    setPontosFidelidade((pontos) => pontos + pontosGanhos);

    setStatusPedido(0);
    setPedidoFinalizado(true);

    setTimeout(() => {
      document.getElementById("acompanhamento")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 100);
  }

  // enviar pedido pelo zap
  function enviarPedidoWhatsApp() {
    const telefoneLoja = "5583999999999";

    const listaProdutos = carrinho
      .map(
        (item) =>
          `• ${item.quantidade}x ${item.nome} - R$ ${(
            item.preco * item.quantidade
          )
            .toFixed(2)
            .replace(".", ",")}`
      )
      .join("\n");

    const mensagem = `
🍔 *NOVO PEDIDO - RAÍZES DO NORDESTE*

👤 *Cliente:* ${nomeCliente}
📱 *Telefone:* ${telefoneCliente}
🏪 *Unidade:* ${unidadeSelecionada}

📋 *Pedido:*
${listaProdutos}

🛒 *Quantidade de itens:* ${quantidadeCarrinho}
💰 *Total:* R$ ${valorTotal.toFixed(2).replace(".", ",")}
💳 *Pagamento:* ${metodoPagamento}

📝 *Observações:*
${observacoes || "Nenhuma"}

⭐ *Pontos de fidelidade ganhos:* ${Math.floor(valorTotal / 10)}

📦 *Status:* ${
      [
        "Pedido recebido",
        "Em preparação",
        "Pronto para retirada",
      ][statusPedido]
    }
    `.trim();

    const url = `https://wa.me/${telefoneLoja}?text=${encodeURIComponent(
      mensagem
    )}`;

    window.open(url, "_blank");
  }

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          overflow-x: hidden;
        }

        .carrinho-section {
          width: 100%;
        }

        .carrinho-item {
          width: 100%;
        }

        .carrinho-controles {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 15px;
          flex-wrap: wrap;
        }

        .carrinho-controles button {
          min-width: 42px;
          min-height: 42px;
        }

        .finalizacao-container {
          width: 100%;
        }

        .campo-pedido input,
        .campo-pedido textarea {
          width: 100%;
          max-width: 100%;
        }

        @media (max-width: 600px) {
          .carrinho-section {
            padding: 30px 12px !important;
          }

          .carrinho-section h2 {
            font-size: 25px;
          }

          .carrinho-section h3 {
            font-size: 21px !important;
          }

          .carrinho-item {
            padding: 14px !important;
          }

          .carrinho-controles {
            gap: 12px;
          }

          .finalizacao-section {
            padding: 35px 14px !important;
          }

          .finalizacao-container {
            padding: 0;
          }

          .finalizacao-section h2 {
            font-size: 26px;
          }

          .finalizacao-section button[type="submit"] {
            font-size: 16px !important;
            padding: 14px !important;
          }
        }
      `}</style>

      <Header />

      {/* area do cliente */}
      <section
        style={{
          backgroundColor: "#29231d",
          color: "#ffffff",
          padding: "15px 20px",
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "10px",
        }}
      >
        {usuarioLogado ? (
          <>
            <span>
              👤 Olá, <strong>{usuarioLogado.nome}</strong>
            </span>

            <button
              onClick={sairDaConta}
              style={{
                padding: "10px 16px",
                backgroundColor: "#e5d8c5",
                color: "#211c17",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Sair
            </button>
          </>
        ) : (
          <button
            onClick={() => setMostrarAuth((estado) => !estado)}
            style={{
              padding: "10px 18px",
              backgroundColor: "#8b4513",
              color: "#ffffff",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            {mostrarAuth ? "Fechar acesso" : "Entrar / Cadastrar"}
          </button>
        )}
      </section>

      {/* login/cadastro */}
      {mostrarAuth && !usuarioLogado && (
        <Auth onLogin={fazerLogin} />
      )}

      <Hero />

      <UnitSelector
        unidades={unidades}
        unidadeSelecionada={unidadeSelecionada}
        onChange={trocarUnidade}
      />

      <ProductList
        produtos={produtosFiltrados}
        adicionarAoCarrinho={adicionarAoCarrinho}
        unidadeSelecionada={unidadeSelecionada}
      />

      <Promocoes adicionarPromocao={adicionarPromocao} />

      {/* programa fidelidade */}
      <Fidelidade pontos={pontosFidelidade} />

      {/* carrinho */}
      <section
        id="carrinho"
        className="carrinho-section"
        style={{
          backgroundColor: "#29231d",
          color: "#ffffff",
          padding: "40px 20px",
          textAlign: "center",
        }}
      >
        <h2>🛒 Meu Carrinho</h2>

        <p style={{ marginTop: "20px", fontSize: "18px" }}>
          Quantidade de itens: <strong>{quantidadeCarrinho}</strong>
        </p>

        <h3 style={{ marginTop: "15px", fontSize: "26px" }}>
          Total: R$ {valorTotal.toFixed(2).replace(".", ",")}
        </h3>

        <div style={{ marginTop: "25px" }}>
          {carrinho.length === 0 ? (
            <p>Seu carrinho está vazio.</p>
          ) : (
            carrinho.map((item) => (
              <div
                className="carrinho-item"
                key={item.id}
                style={{
                  margin: "12px auto",
                  maxWidth: "500px",
                  padding: "16px",
                  backgroundColor: "#3a332c",
                  borderRadius: "8px",
                }}
              >
                <h3>
                  {item.promocao ? "🔥 " : ""}
                  {item.nome}
                </h3>

                {item.promocao && (
                  <p style={{ color: "#e5c18b" }}>
                    Preço promocional
                  </p>
                )}

                <p>
                  R$ {item.preco.toFixed(2).replace(".", ",")}
                </p>

                <p>
                  Subtotal: R${" "}
                  {(item.preco * item.quantidade)
                    .toFixed(2)
                    .replace(".", ",")}
                </p>

                <div
                  className="carrinho-controles"
                  style={{ marginTop: "15px" }}
                >
                  <button
                    onClick={() => diminuirQuantidade(item.id)}
                    style={{
                      padding: "8px 15px",
                      cursor: "pointer",
                    }}
                  >
                    −
                  </button>

                  <strong>{item.quantidade}</strong>

                  <button
                    onClick={() => adicionarAoCarrinho(item)}
                    style={{
                      padding: "8px 15px",
                      cursor: "pointer",
                    }}
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => removerDoCarrinho(item.id)}
                  style={{
                    marginTop: "15px",
                    padding: "8px 15px",
                    cursor: "pointer",
                    backgroundColor: "#a33c32",
                    color: "#ffffff",
                    border: "none",
                    borderRadius: "5px",
                  }}
                >
                  Remover produto
                </button>
              </div>
            ))
          )}
        </div>
      </section>

      {/* acompanhamento do pedido */}
      {pedidoFinalizado && (
        <section
          id="acompanhamento"
          style={{
            backgroundColor: "#f4eddf",
            color: "#211c17",
            padding: "50px 20px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              maxWidth: "650px",
              margin: "0 auto",
              backgroundColor: "#fffaf1",
              padding: "30px",
              borderRadius: "15px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
            }}
          >
            <h2>📦 Acompanhamento do Pedido</h2>

            <p>
              Olá, <strong>{nomeCliente}</strong>!
            </p>

            <p>Confira o andamento do seu pedido.</p>

            {[
              "Pedido recebido",
              "Em preparação",
              "Pronto para retirada",
            ].map((status, index) => (
              <div
                key={index}
                style={{
                  padding: "18px",
                  margin: "12px 0",
                  borderRadius: "10px",
                  backgroundColor:
                    statusPedido === index
                      ? "#8b4513"
                      : statusPedido > index
                      ? "#d8c6ac"
                      : "#e8e2d9",
                  color:
                    statusPedido === index
                      ? "#ffffff"
                      : "#211c17",
                  fontWeight: "bold",
                  transition: "0.3s",
                }}
              >
                {statusPedido > index
                  ? "✓"
                  : statusPedido === index
                  ? "●"
                  : "○"}{" "}
                {status}
              </div>
            ))}

            <p style={{ marginTop: "20px", fontSize: "18px" }}>
              <strong>Status atual:</strong>{" "}
              {
                [
                  "Pedido recebido",
                  "Em preparação",
                  "Pronto para retirada",
                ][statusPedido]
              }
            </p>

            {statusPedido < 2 ? (
              <button
                onClick={() =>
                  setStatusPedido((status) => status + 1)
                }
                style={{
                  marginTop: "20px",
                  padding: "14px 25px",
                  backgroundColor: "#8b4513",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Simular próxima etapa
              </button>
            ) : (
              <p
                style={{
                  marginTop: "20px",
                  color: "#427442",
                  fontWeight: "bold",
                  fontSize: "18px",
                }}
              >
                🎉 Seu pedido está pronto para retirada!
              </p>
            )}

            <button
              onClick={enviarPedidoWhatsApp}
              style={{
                display: "block",
                width: "100%",
                marginTop: "25px",
                padding: "15px",
                backgroundColor: "#25D366",
                color: "#ffffff",
                border: "none",
                borderRadius: "8px",
                fontWeight: "bold",
                fontSize: "16px",
                cursor: "pointer",
              }}
            >
              Enviar pedido para o WhatsApp
            </button>
          </div>
        </section>
      )}

      {/* finalizaçao do pedido */}
      {!pedidoFinalizado && (
        <section
          className="finalizacao-section"
          style={{
            backgroundColor: "#f4eddf",
            padding: "50px 20px",
            color: "#211c17",
          }}
        >
          <div
            className="finalizacao-container"
            style={{
              maxWidth: "600px",
              margin: "0 auto",
            }}
          >
            <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
              Finalizar Pedido
            </h2>

            <form onSubmit={finalizarPedido}>
              <div className="campo-pedido" style={{ marginBottom: "20px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "bold",
                  }}
                >
                  Nome completo
                </label>

                <input
                  type="text"
                  value={nomeCliente}
                  onChange={(event) => setNomeCliente(event.target.value)}
                  placeholder="Digite seu nome"
                  required
                  style={{
                    width: "100%",
                    padding: "12px",
                    borderRadius: "6px",
                    border: "1px solid #ccc",
                  }}
                />
              </div>

              <div className="campo-pedido" style={{ marginBottom: "20px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "bold",
                  }}
                >
                  Telefone
                </label>

                <input
                  type="tel"
                  value={telefoneCliente}
                  onChange={(event) => setTelefoneCliente(event.target.value)}
                  placeholder="(83) 99999-9999"
                  required
                  style={{
                    width: "100%",
                    padding: "12px",
                    borderRadius: "6px",
                    border: "1px solid #ccc",
                  }}
                />
              </div>

              <div className="campo-pedido" style={{ marginBottom: "20px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "bold",
                  }}
                >
                  Observações do pedido
                </label>

                <textarea
                  value={observacoes}
                  onChange={(event) => setObservacoes(event.target.value)}
                  placeholder="Ex.: sem cebola, retirar algum ingrediente..."
                  rows={4}
                  style={{
                    width: "100%",
                    padding: "12px",
                    borderRadius: "6px",
                    border: "1px solid #ccc",
                    resize: "vertical",
                  }}
                />
              </div>

              {/* forma de pagar */}
              <div className="campo-pedido" style={{ marginBottom: "20px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "12px",
                    fontWeight: "bold",
                  }}
                >
                  Forma de pagamento
                </label>

                <div style={{ display: "grid", gap: "10px" }}>
                  {["PIX", "Cartão de crédito", "Cartão de débito"].map(
                    (metodo) => (
                      <label
                        key={metodo}
                        style={{
                          padding: "15px",
                          border:
                            metodoPagamento === metodo
                              ? "2px solid #8b4513"
                              : "1px solid #ccc",
                          borderRadius: "8px",
                          backgroundColor:
                            metodoPagamento === metodo ? "#efe2cf" : "#fff",
                          cursor: "pointer",
                        }}
                      >
                        <input
                          type="radio"
                          name="pagamento"
                          value={metodo}
                          checked={metodoPagamento === metodo}
                          onChange={(event) =>
                            setMetodoPagamento(event.target.value)
                          }
                        />{" "}
                        {metodo}
                      </label>
                    )
                  )}
                </div>
              </div>

              {/* resumo do pedido */}
              <div
                style={{
                  backgroundColor: "#29231d",
                  color: "#ffffff",
                  padding: "20px",
                  borderRadius: "8px",
                  marginBottom: "20px",
                }}
              >
                <h3>Resumo do pedido</h3>

                <p>Itens: {quantidadeCarrinho}</p>

                <p>
                  Pagamento: {metodoPagamento || "Não selecionado"}
                </p>

                <p style={{ fontSize: "22px", fontWeight: "bold" }}>
                  Total: R$ {valorTotal.toFixed(2).replace(".", ",")}
                </p>
              </div>

              <button
                type="submit"
                disabled={carrinho.length === 0}
                style={{
                  width: "100%",
                  padding: "15px",
                  backgroundColor: carrinho.length === 0 ? "#888" : "#8b4513",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "8px",
                  fontSize: "18px",
                  fontWeight: "bold",
                  cursor: carrinho.length === 0 ? "not-allowed" : "pointer",
                }}
              >
                Finalizar pedido
              </button>
            </form>
          </div>
        </section>
      )}

      {/* aviso de privacidade */}
      <ConsentimentoLGPD />
    </>
  );
}

export default App;