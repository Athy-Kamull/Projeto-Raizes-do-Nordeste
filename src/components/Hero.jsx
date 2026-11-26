function Hero() {
  function irParaCardapio() {
    document.getElementById("cardapio")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <section
      style={{
        padding: "80px 8%",
        background: "#f4eddf",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        minHeight: "500px",
      }}
    >
      <div>
        <span style={{ color: "#c77738", fontWeight: "bold" }}>
          SABOR NORDESTINO DE VERDADE
        </span>

        <h1 style={{ fontSize: "56px", maxWidth: "600px" }}>
          O sabor da nossa terra, na sua mesa.
        </h1>

        <p style={{ fontSize: "18px", marginTop: "20px" }}>
          Tradição, ingredientes regionais e muito sabor em cada pedido.
        </p>

        <button
          onClick={irParaCardapio}
          style={{
            marginTop: "30px",
            background: "#c77738",
            color: "white",
            border: "none",
            padding: "16px 28px",
            borderRadius: "8px",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Ver nosso cardápio
        </button>
      </div>
    </section>
  );
}

export default Hero;
