import React from 'react'

export default function MonthlyExpenses({month}){
  const sample = [
    {id:1,desc:'Supermercado',value:'R$150,00',date:'2025-10-03',cat:'Alimentação',status:'Pago'},
    {id:2,desc:'Conta de luz',value:'R$220,00',date:'2025-10-05',cat:'Serviços',status:'Nao Pago'}
  ]
  return (
    <div className="card">
      <h2>Despesas do mês</h2>
      <table style={{width:'100%',marginTop:12}}>
        <thead><tr><th>Descrição</th><th>Valor</th><th>Data</th><th>Categoria</th><th>Status</th><th>Ações</th></tr></thead>
        <tbody>
          {sample.map(s=>(
            <tr key={s.id}>
              <td>{s.desc}</td>
              <td>{s.value}</td>
              <td>{s.date}</td>
              <td>{s.cat}</td>
              <td className={s.status==='Pago' ? 'status-paid' : 'status-unpaid'}>{s.status}</td>
              <td><button>Marcar paga</button><button>Editar</button><button>Excluir</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
