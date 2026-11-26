
import { useState } from "react";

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
        localmente durante a navegação e não existe banco de
        dados integrado. Ao enviar o pedido pelo WhatsApp,
        as informações preenchidas serão compartilhadas na
        mensagem enviada.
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
          onClick={() => responder("aceito")}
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
          onClick={() => responder("recusado")}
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

export default LGPD;
