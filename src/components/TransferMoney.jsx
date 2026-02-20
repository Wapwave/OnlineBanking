import React, { useState } from 'react'

const TransferMoney = ({ accounts, onTransfer }) => {
    const [fromAcc, setFromAcc] = useState(accounts[0]?.id || '')
    const [toAcc, setToAcc] = useState('')
    const [amount, setAmount] = useState('')
    const [desc, setDesc] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!fromAcc || !toAcc || !amount) return alert('Please fill all fields')
        if (fromAcc === toAcc) return alert('Source and destination accounts must be different')

        onTransfer(fromAcc, toAcc, parseFloat(amount), desc)
        setAmount('')
        setDesc('')
    }

    return (
        <div className="animate-fade-in" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <header style={{ marginBottom: '2rem', textAlign: 'center' }}>
                <h2 style={{ fontSize: '2rem' }}>Transfer Funds</h2>
                <p className="text-muted">Move money securely between your SwiftBank accounts.</p>
            </header>

            <form className="card" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div>
                    <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.5rem' }}>From Account</label>
                    <select
                        value={fromAcc}
                        onChange={(e) => setFromAcc(e.target.value)}
                        style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--color-border)', background: 'var(--color-bg)', color: 'inherit', outline: 'none' }}
                    >
                        {accounts.map(acc => (
                            <option key={acc.id} value={acc.id}>{acc.type} ({acc.accountNumber}) - ${acc.balance.toLocaleString()}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.5rem' }}>To Account</label>
                    <select
                        value={toAcc}
                        onChange={(e) => setToAcc(e.target.value)}
                        style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--color-border)', background: 'var(--color-bg)', color: 'inherit', outline: 'none' }}
                    >
                        <option value="">Select Destination</option>
                        {accounts.map(acc => (
                            <option key={acc.id} value={acc.id}>{acc.type} ({acc.accountNumber})</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.5rem' }}>Amount ($)</label>
                    <input
                        type="number"
                        step="0.01"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0.00"
                        style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--color-border)', background: 'var(--color-bg)', color: 'inherit', outline: 'none' }}
                    />
                </div>

                <div>
                    <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.5rem' }}>Description (Optional)</label>
                    <input
                        type="text"
                        value={desc}
                        onChange={(e) => setDesc(e.target.value)}
                        placeholder="e.g. Monthly Savings"
                        style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--color-border)', background: 'var(--color-bg)', color: 'inherit', outline: 'none' }}
                    />
                </div>

                <button type="submit" className="btn-primary" style={{ marginTop: '1rem', padding: '1rem' }}>
                    Execute Internal Transfer
                </button>

                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', textAlign: 'center' }}>
                    Internal transfers are processed instantly and are free of charge.
                </p>
            </form>
        </div>
    )
}

export default TransferMoney
