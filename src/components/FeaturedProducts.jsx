function FeaturedProducts() {
  const products = [
    {
      name: "X-Burger Raízes",
      description: "Hambúrguer artesanal, queijo, salada e molho especial.",
      price: "R$ 24,90",
      emoji: "🍔",
    },
    {
      name: "X-Bacon",
      description: "Hambúrguer artesanal, bacon crocante e queijo.",
      price: "R$ 29,90",
      emoji: "🥓",
    },
    {
      name: "Batata Especial",
      description: "Batatas crocantes com tempero da casa.",
      price: "R$ 14,90",
      emoji: "🍟",
    },
    {
      name: "Cuscuz Recheado",
      description: "Cuscuz nordestino com recheio especial.",
      price: "R$ 19,90",
      emoji: "🌽",
    },
  ];

  return (
    <section style={{ padding: "60px 8%", background: "#fffaf2" }}>
      <h2 style={{ fontSize: "32px", marginBottom: "10px" }}>
        Favoritos da casa
      </h2>

      <p style={{ marginBottom: "30px", color: "#777" }}>
        Sabores que conquistam desde a primeira mordida.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
          gap: "24px",
        }}
      >
        {products.map((product) => (
          <article
            key={product.name}
            style={{
              background: "#f4eddf",
              padding: "24px",
              borderRadius: "16px",
            }}
          >
            <div
              style={{
                height: "150px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: "80px",
              }}
            >
              {product.emoji}
            </div>

            <h3>{product.name}</h3>

            <p style={{ color: "#666", margin: "12px 0" }}>
              {product.description}
            </p>

            <strong style={{ color: "#b7652b", fontSize: "20px" }}>
              {product.price}
            </strong>

            <button
              style={{
                display: "block",
                width: "100%",
                marginTop: "16px",
                padding: "12px",
                background: "#29231d",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Adicionar ao pedido
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default FeaturedProducts;