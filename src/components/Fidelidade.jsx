
function Fidelidade({ pontos }) {
  const meta = 10;
  const progresso = Math.min((pontos % meta) / meta * 100, 100);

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

        <p>
          Cada compra te aproxima de uma recompensa!
        </p>

        <h3 style={{ fontSize: "38px", color: "#8b4513" }}>
          {pontos} pontos
        </h3>

        <p>
          Faltam {meta - (pontos % meta)} pontos para
          completar a próxima recompensa.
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

export default Fidelidade;
