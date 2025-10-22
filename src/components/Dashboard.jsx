import React from 'react'

const months = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro']

export default function Dashboard({month, setMonth}){
  // placeholder totals — integrar com dados reais/localStorage/API
  const total = 'R$ 2.450,00'
  const paid = 'R$ 1.500,00'
  const pending = 'R$ 950,00'

  return (
    <div>
      <div className="card">
        <h2>Dashboard</h2>
        <div style={{display:'flex',gap:12,alignItems:'center',marginTop:12}}>
          <div>
            <div>Total do mês</div>
            <div style={{fontSize:20,fontWeight:700}}>{total}</div>
          </div>
          <div>
            <div>Pagas</div>
            <div className="status-paid">{paid}</div>
          </div>
          <div>
            <div>Pendentes</div>
            <div className="status-unpaid">{pending}</div>
          </div>
          <div style={{marginLeft:'auto'}}>
            <label>Mês: </label>
            <select value={month} onChange={e=>setMonth(Number(e.target.value))}>
              {months.map((m,i)=> <option key={i} value={i}>{m}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="card">
        <h3>Resumo por categoria</h3>
        <p>(gráfico de pizza ou barras — placeholder)</p>
      </div>
    </div>
  )
}
