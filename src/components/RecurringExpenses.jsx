import React from 'react'

const mock = [
  {id:1,name:'Aluguel',value:'R$1200,00',due:5,category:'Moradia',status:'Nao Pago'},
  {id:2,name:'Academia',value:'R$120,00',due:10,category:'Saúde',status:'Pago'}
]

export default function RecurringExpenses(){
  return (
    <div className="card">
      <h2>Despesas Recorrentes</h2>
      <table style={{width:'100%',marginTop:12}}>
        <thead>
          <tr><th>Nome</th><th>Valor</th><th>Venc.</th><th>Categoria</th><th>Status</th><th>Ações</th></tr>
        </thead>
        <tbody>
          {mock.map(r=>(
            <tr key={r.id}>
              <td>{r.name}</td>
              <td>{r.value}</td>
              <td>{r.due}</td>
              <td>{r.category}</td>
              <td className={r.status==='Pago' ? 'status-paid' : 'status-unpaid'}>{r.status}</td>
              <td>
                <button>Editar</button>
                <button>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{marginTop:12}}>
        <button>+ Adicionar nova despesa recorrente</button>
        <button>Gerar despesas do mês atual</button>
      </div>
    </div>
  )
}
