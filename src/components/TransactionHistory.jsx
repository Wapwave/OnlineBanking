import React from 'react'

const TransactionHistory = ({ transactions }) => {
    return (
        <div className="animate-fade-in">
            <header style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '2rem' }}>Transaction History</h2>
                <p className="text-muted">A comprehensive log of all your financial movements.</p>
            </header>

            <div className="card" style={{ padding: '0' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ background: 'var(--color-bg)', borderBottom: '1px solid var(--color-border)' }}>
                            <th style={{ padding: '1rem 1.5rem', fontSize: '0.875rem', color: 'var(--color-text-muted)', fontWeight: '600' }}>Date</th>
                            <th style={{ padding: '1rem 1.5rem', fontSize: '0.875rem', color: 'var(--color-text-muted)', fontWeight: '600' }}>Description</th>
                            <th style={{ padding: '1rem 1.5rem', fontSize: '0.875rem', color: 'var(--color-text-muted)', fontWeight: '600' }}>Category</th>
                            <th style={{ padding: '1rem 1.5rem', fontSize: '0.875rem', color: 'var(--color-text-muted)', fontWeight: '600', textAlign: 'right' }}>Amount</th>
                            <th style={{ padding: '1rem 1.5rem', fontSize: '0.875rem', color: 'var(--color-text-muted)', fontWeight: '600' }}>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {transactions.map((tx, idx) => (
                            <tr key={tx.id} style={{ borderBottom: idx === transactions.length - 1 ? 'none' : '1px solid var(--color-border)' }}>
                                <td style={{ padding: '1rem 1.5rem', fontSize: '0.9rem' }}>{tx.date}</td>
                                <td style={{ padding: '1rem 1.5rem', fontSize: '0.9rem', fontWeight: '600' }}>{tx.description}</td>
                                <td style={{ padding: '1rem 1.5rem', fontSize: '0.9rem' }}>
                                    <span style={{ background: 'var(--color-bg)', padding: '0.25rem 0.6rem', borderRadius: '6px' }}>{tx.category}</span>
                                </td>
                                <td style={{ padding: '1rem 1.5rem', fontSize: '0.9rem', textAlign: 'right', fontWeight: '700', color: tx.amount > 0 ? 'var(--color-success)' : 'inherit' }}>
                                    {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                                </td>
                                <td style={{ padding: '1rem 1.5rem', fontSize: '0.8rem' }}>
                                    <span style={{
                                        color: tx.status === 'Completed' ? 'var(--color-success)' : 'orange',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.4rem'
                                    }}>
                                        ● {tx.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default TransactionHistory
