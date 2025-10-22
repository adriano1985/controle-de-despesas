import React, { useState } from 'react'

export default function AddExpense(){
  const [form, setForm] = useState({
    description:'',
    value:'',
    date:'',
    category:'Outros',
    payment:'Dinheiro',
    type:'Unica',
    notes:''
  })

  function handleChange(e){
    const {name,value} = e.target
    setForm(prev=>({...prev,[name]:value}))
  }

  function handleSave(){
    // aqui você pode salvar em localStorage ou enviar para API
    alert('Despesa salva (placeholder) — integrar persistência')
  }

  return (
    <div className="card">
      <h2>Nova Despesa</h2>
      <div style={{display:'grid',gap:8,marginTop:12}}>
        <input name="description" placeholder="Descrição" value={form.description} onChange={handleChange} />
        <input name="value" placeholder="Valor (ex: 123.45)" value={form.value} onChange={handleChange} />
        <input type="date" name="date" value={form.date} onChange={handleChange} />
        <select name="category" value={form.category} onChange={handleChange}>
          <option>Alimentação</option>
          <option>Transporte</option>
          <option>Moradia</option>
          <option>Serviços</option>
          <option>Outros</option>
        </select>
        <select name="payment" value={form.payment} onChange={handleChange}>
          <option>Dinheiro</option>
          <option>Cartão</option>
          <option>Pix</option>
          <option>Transferência</option>
        </select>
        <select name="type" value={form.type} onChange={handleChange}>
          <option value="Unica">Única</option>
          <option value="Recorrente">Recorrente</option>
        </select>
        <textarea name="notes" placeholder="Anotações" value={form.notes} onChange={handleChange} />
        <div style={{display:'flex',gap:8}}>
          <button onClick={handleSave}>Salvar despesa</button>
          <button onClick={()=>alert('Cancel (placeholder)')}>Cancelar</button>
        </div>
      </div>
    </div>
  )
}
