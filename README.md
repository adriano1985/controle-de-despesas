# Controle de Despesas Pro

Projeto front-end minimal em React + Vite com estrutura básica do app **Controle de Despesas Pro**.
Feito para ser facilmente publicado no GitHub.

## Conteúdo
- Estrutura de pastas com componentes principais (Dashboard, AddExpense, RecurringExpenses, Reports, Settings, MonthlyExpenses).
- Estilo simples com paleta Lovable UI (verde, branco, cinza).
- Scripts padrão (instalar dependências e rodar o dev server).

## Como usar
1. Instalar dependências:
```bash
npm install
# ou
yarn
```
2. Rodar em desenvolvimento:
```bash
npm run dev
```
3. Build:
```bash
npm run build
```

## Estrutura
```
controle-despesas-pro/
├── index.html
├── package.json
├── README.md
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── styles.css
│   └── components/
│       ├── Dashboard.jsx
│       ├── AddExpense.jsx
│       ├── RecurringExpenses.jsx
│       ├── Reports.jsx
│       ├── Settings.jsx
│       └── MonthlyExpenses.jsx
└── public/
    └── favicon.ico
```

## Observações
- Esse projeto é front-end estático. Para persistência (salvar despesas), integre uma API ou use localStorage.
- Sinta-se à vontade para me pedir para adaptar o design, adicionar autenticação, ou integrar com backend.
