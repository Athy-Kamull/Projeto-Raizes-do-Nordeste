function UnitSelector({ unidades, unidadeSelecionada, onChange }) {
  return (
    <section style={{ padding: "40px", textAlign: "center" }}>
      <h2>Escolha sua unidade</h2>

      <select
        value={unidadeSelecionada}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{
          padding: "12px",
          marginTop: "20px",
          borderRadius: "8px",
          fontSize: "16px",
        }}
      >
        {unidades.map((unidade) => (
          <option key={unidade.id} value={unidade.id}>
            {unidade.nome} - {unidade.bairro}
          </option>
        ))}
      </select>
    </section>
  );
}

export default UnitSelector;