
function Header() {
  return (
    <>
      <style>{`
        .header-raizes {
          background-color: #1c1b18;
          color: #f4eddf;
          padding: 20px 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 25px;
        }

        .header-raizes h2 {
          margin: 0;
          font-size: 22px;
          white-space: nowrap;
        }

        .nav-raizes {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 25px;
          flex-wrap: wrap;
        }

        .nav-raizes a {
          color: #f4eddf;
          text-decoration: none;
          font-weight: 500;
        }

        .nav-raizes a:hover {
          color: #c97b3b;
        }

        .botao-header-carrinho {
          background-color: #c97b3b;
          color: white;
          border: none;
          border-radius: 8px;
          padding: 12px 18px;
          font-size: 15px;
          font-weight: bold;
          cursor: pointer;
          white-space: nowrap;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .botao-header-carrinho:hover {
          background-color: #a96028;
        }

        @media (max-width: 700px) {
          .header-raizes {
            padding: 18px 15px;
            flex-direction: column;
            gap: 18px;
          }

          .header-raizes h2 {
            text-align: center;
            font-size: 21px;
            white-space: normal;
          }

          .nav-raizes {
            width: 100%;
            gap: 18px;
          }

          .nav-raizes a {
            font-size: 14px;
          }

          .botao-header-carrinho {
            width: 100%;
            max-width: 280px;
          }
        }

        @media (max-width: 380px) {
          .nav-raizes {
            gap: 12px;
          }

          .nav-raizes a {
            font-size: 13px;
          }
        }
      `}</style>

      <header className="header-raizes">
        <h2>RAÍZES DO NORDESTE</h2>

        <nav className="nav-raizes">
          <a href="/">Início</a>
          <a href="#cardapio">Cardápio</a>
          <a href="#unidades">Unidades</a>
        </nav>

        <a href="#carrinho" className="botao-header-carrinho">
          🛒 Carrinho
        </a>
      </header>
    </>
  );
}

export default Header;
