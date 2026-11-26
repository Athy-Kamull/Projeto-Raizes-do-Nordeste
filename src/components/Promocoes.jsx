
function Promocoes({ adicionarPromocao }) {
  const promocoes = [
    {
      id: "promo-combo-raizes",
      emoji: "🍔",
      nome: "Combo Raízes",
      titulo: "Combo Raízes",
      descricao: "X-Burger + Batata Especial",
      preco: 32.9,
      antigo: 39.8,
    },
    {
      id: "promo-combo-bacon",
      emoji: "🍔",
      nome: "Combo Bacon",
      titulo: "Combo Bacon",
      descricao: "X-Bacon + Batata Especial",
      preco: 39.9,
      antigo: 44.8,
    },
    {
      id: "promo-refrigerante-dobro",
      emoji: "🥤",
      nome: "Refrigerante em Dobro",
      titulo: "Refrigerante em Dobro",
      descricao: "Na compra de 2 bebidas, pague menos",
      preco: 9.9,
      antigo: 14.9,
    },
  ];

  return (
    <section
      id="promocoes"
      style={{
        backgroundColor: "#29231d",
        padding: "60px 20px",
        color: "#f4eddf",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          fontSize: "36px",
          marginBottom: "10px",
        }}
      >
        🔥 Promoções
      </h2>

      <p
        style={{
          textAlign: "center",
          marginBottom: "40px",
          color: "#c9bba7",
        }}
      >
        Ofertas especiais para aproveitar nossos sabores.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
          gap: "25px",
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        {promocoes.map((promo) => (
          <div
            key={promo.id}
            style={{
              backgroundColor: "#f4eddf",
              color: "#29231d",
              borderRadius: "15px",
              padding: "25px",
              textAlign: "center",
              boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
            }}
          >
            <div style={{ fontSize: "55px" }}>
              {promo.emoji}
            </div>

            <h3
              style={{
                fontSize: "24px",
                margin: "15px 0",
              }}
            >
              {promo.titulo}
            </h3>

            <p
              style={{
                color: "#6b6257",
                marginBottom: "15px",
              }}
            >
              {promo.descricao}
            </p>

            <p
              style={{
                textDecoration: "line-through",
                color: "#888",
                marginBottom: "5px",
              }}
            >
              R$ {promo.antigo.toFixed(2).replace(".", ",")}
            </p>

            <p
              style={{
                color: "#27833c",
                fontSize: "28px",
                fontWeight: "bold",
                marginBottom: "20px",
              }}
            >
              R$ {promo.preco.toFixed(2).replace(".", ",")}
            </p>

            <button
              onClick={() => adicionarPromocao(promo)}
              style={{
                width: "100%",
                padding: "12px 20px",
                backgroundColor: "#8b4513",
                color: "#fff",
                textDecoration: "none",
                border: "none",
                borderRadius: "8px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Adicionar promoção
            </button>

            <a
              href="#cardapio"
              style={{
                display: "block",
                marginTop: "15px",
                color: "#29231d",
                textDecoration: "underline",
                fontWeight: "bold",
              }}
            >
              Ver cardápio
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Promocoes;
