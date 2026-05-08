import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      minHeight: '100vh', fontFamily: 'sans-serif',
      background: '#f9f9f9',
    }}>

      {/* Top nav */}
      <header style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '16px 40px', background: '#1A1A2E',
      }}>
        <h2 style={{ margin: 0, color: '#fff', fontSize: '20px' }}>MBECCUL</h2>
        <div style={{ display: 'flex', gap: '12px' }}>
          <Link to="/login" style={{
            padding: '8px 20px', border: '1px solid #fff',
            color: '#fff', borderRadius: '6px', fontSize: '14px',
          }}>Log In</Link>
          <Link to="/signup" style={{
            padding: '8px 20px', background: '#4F9CF9',
            color: '#fff', borderRadius: '6px', fontSize: '14px',
            border: 'none',
          }}>Sign Up</Link>
        </div>
      </header>

      {/* Hero */}
      <main style={{
        flex: 1, display: 'flex', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'center',
        textAlign: 'center', padding: '60px 20px', gap: '20px',
      }}>
        <h1 style={{ fontSize: '40px', color: '#1A1A2E', margin: 0 }}>
          Welcome to MBECCUL
        </h1>
        <p style={{ color: '#666', fontSize: '18px', maxWidth: '500px', margin: 0 }}>
          Mbengwi Cooperative Credit Union Limited — Member Financial Dashboard.
          We will build this landing page out fully in our next class.
        </p>
        <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
          <Link to="/signup" style={{
            padding: '12px 32px', background: '#1A1A2E',
            color: '#fff', borderRadius: '8px', fontSize: '16px',
          }}>Get Started</Link>
          <Link to="/login" style={{
            padding: '12px 32px', border: '1px solid #1A1A2E',
            color: '#1A1A2E', borderRadius: '8px', fontSize: '16px',
          }}>Log In</Link>
        </div>
      </main>

      {/* Footer */}
      <footer style={{
        textAlign: 'center', padding: '16px',
        color: '#aaa', fontSize: '13px',
      }}>
        © 2025 MBECCUL · Localhost Academy · Developed by Mr Borista.
      </footer>
    </div>
  );
}
              