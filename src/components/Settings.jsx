import React from 'react'

export default function Settings(){
  return (
    <div className="card">
      <h2>Configurações</h2>
      <div style={{display:'grid',gap:8,marginTop:12}}>
        <label><input type="checkbox" /> Ativar modo escuro</label>
        <label><input type="checkbox" /> Ativar bloqueio por senha/biometria</label>
        <label><input type="checkbox" /> Fazer backup em nuvem</label>
        <label>Meta mensal: <input placeholder="R$ 0,00" /></label>
        <div>
          <button>Salvar configurações</button>
        </div>
      </div>
    </div>
  )
}
