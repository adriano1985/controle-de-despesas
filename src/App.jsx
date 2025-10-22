import React, { useState } from 'react'
import Dashboard from './components/Dashboard'
import AddExpense from './components/AddExpense'
import RecurringExpenses from './components/RecurringExpenses'
import Reports from './components/Reports'
import Settings from './components/Settings'
import MonthlyExpenses from './components/MonthlyExpenses'

export default function App(){
  const [view, setView] = useState('dashboard')
  const [month, setMonth] = useState(new Date().getMonth()) // 0-11

  return (
    <div className="app">
      <header className="app-header">
        <h1>Controle de Despesas Pro</h1>
        <nav>
          <button onClick={()=>setView('dashboard')}>Dashboard</button>
          <button onClick={()=>setView('add')}>Adicionar</button>
          <button onClick={()=>setView('recurring')}>Recorrentes</button>
          <button onClick={()=>setView('reports')}>Relatórios</button>
          <button onClick={()=>setView('settings')}>Configurações</button>
        </nav>
      </header>

      <main className="app-main">
        {view === 'dashboard' && <Dashboard month={month} setMonth={setMonth} />}
        {view === 'add' && <AddExpense />}
        {view === 'recurring' && <RecurringExpenses />}
        {view === 'reports' && <Reports />}
        {view === 'settings' && <Settings />}
        {view === 'monthly' && <MonthlyExpenses month={month} />}
      </main>

      <footer className="app-footer">
        <small>Feito com ❤️ — Controle de Despesas Pro</small>
      </footer>
    </div>
  )
}
