import React from 'react'

const Sidebar = ({ currentView, setView }) => {
    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: '📊' },
        { id: 'accounts', label: 'Accounts', icon: '💳' },
        { id: 'transfers', label: 'Transfers', icon: '💸' },
        { id: 'history', label: 'History', icon: '🕒' },
        { id: 'profile', label: 'Profile', icon: '👤' }
    ]

    return (
        <aside className="sidebar">
            <div style={{ marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '1.5rem', color: 'var(--color-brand)' }}>
                    Swift<span style={{ color: 'white' }}>Bank</span>
                </h1>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '0.25rem' }}>Institutional Grade Banking</p>
            </div>

            <nav style={{ flex: 1 }}>
                <ul style={{ listStyle: 'none' }}>
                    {menuItems.map(item => (
                        <li key={item.id} style={{ marginBottom: '0.5rem' }}>
                            <button
                                onClick={() => setView(item.id)}
                                style={{
                                    width: '100%',
                                    textAlign: 'left',
                                    padding: '1rem',
                                    borderRadius: '12px',
                                    background: currentView === item.id ? 'var(--color-brand)' : 'transparent',
                                    color: 'white',
                                    border: 'none',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '1rem',
                                    fontWeight: currentView === item.id ? '600' : '400',
                                    opacity: currentView === item.id ? 1 : 0.7
                                }}
                            >
                                <span style={{ fontSize: '1.25rem' }}>{item.icon}</span>
                                {item.label}
                            </button>
                        </li>
                    ))}
                </ul>
            </nav>

            <div style={{ marginTop: 'auto', padding: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                <button style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem' }}>
                    Sign Out
                </button>
            </div>
        </aside>
    )
}

export default Sidebar
