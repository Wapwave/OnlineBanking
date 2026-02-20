import React from 'react'

const Dashboard = ({ data }) => {
    return (
        <div className="animate-fade-in">
            <header style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '2rem' }}>Welcome back, {data.user.name.split(' ')[0]}</h2>
                <p className="text-muted">Today is {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </header>

            <section className="account-cards">
                {data.accounts.map(acc => (
                    <div key={acc.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div>
                                <div className="text-muted" style={{ fontSize: '0.875rem', fontWeight: '500' }}>{acc.type}</div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{acc.accountNumber}</div>
                            </div>
                            <div style={{
                                background: 'var(--color-brand-soft)',
                                color: 'var(--color-brand)',
                                padding: '0.25rem 0.75rem',
                                borderRadius: '99px',
                                fontSize: '0.75rem',
                                fontWeight: '700'
                            }}>
                                {acc.status}
                            </div>
                        </div>
                        <div style={{ fontSize: '2rem', fontWeight: '800', marginTop: '1rem' }}>
                            ${acc.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                        </div>
                    </div>
                ))}
            </section>

            <div className="dashboard-grid">
                <div className="card">
                    <h3 style={{ marginBottom: '1.5rem' }}>Recent Activity</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {data.transactions.map(tx => (
                            <div key={tx.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 0', borderBottom: '1px solid var(--color-border)' }}>
                                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                    <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'var(--color-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem' }}>
                                        {tx.amount > 0 ? '💰' : '💳'}
                                    </div>
                                    <div>
                                        <div style={{ fontWeight: '600', fontSize: '0.95rem' }}>{tx.description}</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{tx.date} • {tx.category}</div>
                                    </div>
                                </div>
                                <div style={{
                                    fontWeight: '700',
                                    color: tx.amount > 0 ? 'var(--color-success)' : 'var(--color-text-main)'
                                }}>
                                    {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="card" style={{ background: 'var(--color-sidebar)', color: 'white' }}>
                        <h4>Quick Transfer</h4>
                        <p style={{ fontSize: '0.875rem', opacity: 0.7, margin: '1rem 0 1.5rem' }}>Send money to your saved contacts instantly.</p>
                        <button className="btn-primary" style={{ width: '100%' }}>New Transfer</button>
                    </div>

                    <div className="card">
                        <h4>Financial Health</h4>
                        <div style={{ marginTop: '1rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                                <span>Checking Limit</span>
                                <span>85%</span>
                            </div>
                            <div style={{ width: '100%', height: '8px', background: 'var(--color-bg)', borderRadius: '4px', overflow: 'hidden' }}>
                                <div style={{ width: '85%', height: '100%', background: 'var(--color-brand)' }}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Dashboard
