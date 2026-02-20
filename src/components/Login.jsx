import React, { useState } from 'react'

const Login = ({ onLogin }) => {
    const [email, setEmail] = useState('alex.knight@swiftbank.com')
    const [pass, setPass] = useState('password123')

    const handleSubmit = (e) => {
        e.preventDefault()
        onLogin()
    }

    return (
        <div style={{
            height: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, var(--color-sidebar) 0%, #1e293b 100%)',
            padding: '1.5rem'
        }}>
            <div className="card animate-fade-in" style={{ width: '100%', maxWidth: '400px', padding: '3rem' }}>
                <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                    <h1 style={{ fontSize: '2rem', color: 'var(--color-brand)' }}>
                        Swift<span style={{ color: 'var(--color-text-main)' }}>Bank</span>
                    </h1>
                    <p className="text-muted" style={{ fontSize: '0.875rem' }}>Institutional Banking Login</p>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div>
                        <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', marginBottom: '0.5rem', color: 'var(--color-text-muted)' }}>Corporate Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            style={{ width: '100%', padding: '0.875rem', borderRadius: '10px', border: '1px solid var(--color-border)', outline: 'none' }}
                        />
                    </div>
                    <div>
                        <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', marginBottom: '0.5rem', color: 'var(--color-text-muted)' }}>Password</label>
                        <input
                            type="password"
                            value={pass}
                            onChange={(e) => setPass(e.target.value)}
                            required
                            style={{ width: '100%', padding: '0.875rem', borderRadius: '10px', border: '1px solid var(--color-border)', outline: 'none' }}
                        />
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.875rem' }}>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <input type="checkbox" /> Remember me
                        </label>
                        <a href="#" style={{ color: 'var(--color-brand)' }}>Forgot Password?</a>
                    </div>

                    <button type="submit" className="btn-primary" style={{ padding: '1rem', marginTop: '1rem' }}>
                        Sign Securely
                    </button>
                </form>

                <p style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                    Secure session encrypted with 256-bit AES protection.
                </p>
            </div>
        </div>
    )
}

export default Login
