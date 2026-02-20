import { useState } from 'react'
import './App.css'
import mockData from './data/mockData.json'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import TransferMoney from './components/TransferMoney'
import TransactionHistory from './components/TransactionHistory'
import Login from './components/Login'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [view, setView] = useState('dashboard')
  const [data, setData] = useState(mockData)

  if (!isLoggedIn) return <Login onLogin={() => setIsLoggedIn(true)} />

  const handleTransfer = (fromId, toId, amount, description) => {
    // Basic validation
    const fromAcc = data.accounts.find(a => a.id === fromId)
    if (fromAcc.balance < amount) return alert('Insufficient funds in source account')

    // Update balances
    const updatedAccounts = data.accounts.map(acc => {
      if (acc.id === fromId) return { ...acc, balance: acc.balance - amount }
      if (acc.id === toId) return { ...acc, balance: acc.balance + amount }
      return acc
    })

    // Create a new transaction record
    const newTx = {
      id: `TX-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      description: description || `Transfer to ${data.accounts.find(a => a.id === toId).type}`,
      category: 'Transfer',
      amount: -amount, // Local view shows negative for the sender
      status: 'Completed'
    }

    setData({
      ...data,
      accounts: updatedAccounts,
      transactions: [newTx, ...data.transactions]
    })

    alert(`Successfully transferred $${amount.toLocaleString()}!`)
    setView('dashboard')
  }

  const renderContent = () => {
    switch (view) {
      case 'dashboard':
        return <Dashboard data={data} />
      case 'accounts':
        return <Dashboard data={data} /> // Placeholder for card management
      case 'transfers':
        return <TransferMoney accounts={data.accounts} onTransfer={handleTransfer} />
      case 'history':
        return <TransactionHistory transactions={data.transactions} />
      case 'profile':
        return (
          <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
            <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--color-brand)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', fontSize: '2rem' }}>AK</div>
            <h2>{data.user.name}</h2>
            <p className="text-muted">Member Since {data.user.memberSince} • {data.user.tier} Advisor Access</p>
            <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: '1rem' }}>
              <button className="btn-secondary">Settings</button>
              <button className="btn-secondary">Support</button>
            </div>
          </div>
        )
      default:
        return <Dashboard data={data} />
    }
  }

  return (
    <div className="app-layout">
      <Sidebar currentView={view} setView={setView} />
      <main className="main-content">
        {renderContent()}
      </main>
    </div>
  )
}

export default App
