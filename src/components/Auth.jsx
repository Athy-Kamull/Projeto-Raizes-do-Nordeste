
import { useState } from "react";

function Auth({ onLogin }) {
  const [modo, setModo] = useState("login");
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  function alternarModo(novoModo) {
    setModo(novoModo);
    setErro("");
    setNome("");
    setEmail("");
    setSenha("");
  }

  function cadastrar(e) {
    e.preventDefault();
    setErro("");

    const usuarios = JSON.parse(
      localStorage.getItem("usuarios-raizes") || "[]"
    );

    const emailNormalizado = email.trim().toLowerCase();

    if (nome.trim().length < 3) {
      setErro("Digite seu nome completo.");
      return;
    }

    if (!emailNormalizado.includes("@") || !emailNormalizado.includes(".")) {
      setErro("Digite um e-mail válido.");
      return;
    }

    if (senha.length < 6) {
      setErro("A senha deve ter pelo menos 6 caracteres.");
      return;
    }

    const jaExiste = usuarios.some(
      (usuario) => usuario.email === emailNormalizado
    );

    if (jaExiste) {
      setErro("Este e-mail já está cadastrado.");
      return;
    }

    usuarios.push({
      nome: nome.trim(),
      email: emailNormalizado,
      senha,
    });

    localStorage.setItem("usuarios-raizes", JSON.stringify(usuarios));

    alert("Cadastro realizado com sucesso!");

    alternarModo("login");
    setEmail(emailNormalizado);
  }

  function entrar(e) {
    e.preventDefault();
    setErro("");

    const usuarios = JSON.parse(
      localStorage.getItem("usuarios-raizes") || "[]"
    );

    const emailNormalizado = email.trim().toLowerCase();

    const usuario = usuarios.find(
      (item) =>
        item.email === emailNormalizado && item.senha === senha
    );

    if (!usuario) {
      setErro("E-mail ou senha incorretos.");
      return;
    }

    localStorage.setItem(
      "usuario-logado-raizes",
      JSON.stringify({
        nome: usuario.nome,
        email: usuario.email,
      })
    );

    onLogin(usuario);
  }

  const inputStyle = {
    width: "100%",
    padding: "13px",
    marginTop: "7px",
    border: "1px solid #d6c7b2",
    borderRadius: "8px",
    fontSize: "15px",
    boxSizing: "border-box",
  };

  const buttonStyle = {
    width: "100%",
    padding: "14px",
    backgroundColor: "#603813",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "15px",
  };

  return (
    <section
      style={{
        minHeight: "70vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "30px 15px",
        backgroundColor: "#f4eddf",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "430px",
          backgroundColor: "#fff",
          padding: "30px",
          borderRadius: "16px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          boxSizing: "border-box",
        }}
      >
        <h2 style={{ textAlign: "center", color: "#603813" }}>
          {modo === "login" ? "Entrar na sua conta" : "Criar sua conta"}
        </h2>

        <p style={{ textAlign: "center", color: "#777" }}>
          Raízes do Nordeste
        </p>

        <form onSubmit={modo === "login" ? entrar : cadastrar}>
          {modo === "cadastro" && (
            <div style={{ marginBottom: "15px" }}>
              <label>Nome completo</label>
              <input
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Seu nome"
                style={inputStyle}
                required
              />
            </div>
          )}

          <div style={{ marginBottom: "15px" }}>
            <label>E-mail</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seuemail@email.com"
              style={inputStyle}
              required
            />
          </div>

          <div>
            <label>Senha</label>
            <input
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="Mínimo de 6 caracteres"
              style={inputStyle}
              minLength={6}
              required
            />
          </div>

          {erro && (
            <p style={{ color: "#c0392b", marginTop: "15px" }}>
              {erro}
            </p>
          )}

          <button type="submit" style={buttonStyle}>
            {modo === "login" ? "Entrar" : "Cadastrar"}
          </button>
        </form>

        <div style={{ textAlign: "center", marginTop: "20px" }}>
          {modo === "login" ? (
            <>
              Ainda não tem conta?{" "}
              <button
                type="button"
                onClick={() => alternarModo("cadastro")}
                style={{
                  border: "none",
                  background: "none",
                  color: "#8b5428",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                Cadastre-se
              </button>
            </>
          ) : (
            <>
              Já possui conta?{" "}
              <button
                type="button"
                onClick={() => alternarModo("login")}
                style={{
                  border: "none",
                  background: "none",
                  color: "#8b5428",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                Fazer login
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default Auth;
