import React from 'react'

export default function Reports(){
  return (
    <div className="card">
      <h2>Relatórios e Gráficos</h2>
      <p>Gráficos sugeridos:</p>
      <ul>
        <li>Gastos por categoria (pizza)</li>
        <li>Gastos mensais (barras)</li>
        <li>Comparativo pago x pendente</li>
        <li>Resumo anual</li>
      </ul>
      <div style={{marginTop:12}}>
        <button>Exportar PDF</button>
        <button>Exportar CSV</button>
      </div>
    </div>
  )
}
