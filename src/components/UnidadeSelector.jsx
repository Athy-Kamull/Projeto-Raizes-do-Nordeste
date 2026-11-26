function UnidadeSelector({
  unidades,
  unidadeSelecionada,
  onChange,
}) {
  return (
    <select
      value={unidadeSelecionada}
      onChange={(event) => onChange(event.target.value)}
    >
      {unidades.map((unidade) => (
        <option key={unidade.id} value={unidade.id}>
          {unidade.nome} - {unidade.bairro}
        </option>
      ))}
    </select>
  );
}

export default UnidadeSelector;