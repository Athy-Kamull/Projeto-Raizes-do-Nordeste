function ProductList({ produtos, adicionarAoCarrinho, unidadeSelecionada }) {
  return (
    <section
      id="cardapio"
      style={{
        padding: "60px 40px",
        backgroundColor: "#f4eddf",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          fontSize: "32px",
          color: "#211c17",
        }}
      >
        Nosso Cardápio
      </h2>

      <p
        style={{
          textAlign: "center",
          color: "#6b5b4b",
          marginBottom: "40px",
        }}
      >
        Sabores que carregam nossa história e cultura.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "25px",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {produtos.map((produto) => {
          const quantidade =
            produto.estoque?.[Number(unidadeSelecionada)] ?? 0;

          const esgotado = quantidade <= 0;

          return (
            <div
              key={produto.id}
              style={{
                backgroundColor: "#fffaf1",
                padding: "25px",
                borderRadius: "12px",
                textAlign: "center",
                boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
                opacity: esgotado ? 0.7 : 1,
              }}
            >
              <div style={{ fontSize: "50px" }}>
                {produto.emoji}
              </div>

              <h3
                style={{
                  color: "#211c17",
                  marginTop: "15px",
                }}
              >
                {produto.nome}
              </h3>

              <p
                style={{
                  fontSize: "20px",
                  fontWeight: "bold",
                  color: "#8b4513",
                }}
              >
                R$ {produto.preco.toFixed(2).replace(".", ",")}
              </p>

              <div
                style={{
                  fontSize: "14px",
                  color: esgotado ? "#b42318" : "#427442",
                  fontWeight: "bold",
                  marginBottom: "15px",
                }}
              >
                {esgotado
                  ? "Produto esgotado"
                  : `Estoque disponível: ${quantidade} unidades`}
              </div>

              <button
                onClick={() => adicionarAoCarrinho(produto)}
                disabled={esgotado}
                style={{
                  backgroundColor: esgotado ? "#999" : "#8b4513",
                  color: "#fff",
                  border: "none",
                  padding: "12px 20px",
                  borderRadius: "8px",
                  cursor: esgotado ? "not-allowed" : "pointer",
                  fontWeight: "bold",
                  width: "100%",
                }}
              >
                {esgotado
                  ? "Indisponível"
                  : "+ Adicionar ao carrinho"}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default ProductList;