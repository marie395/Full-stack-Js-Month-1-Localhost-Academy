import { useNavigate, Link } from 'react-router-dom';

export default function SignupPage() {
  const navigate = useNavigate();
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', flexDirection: 'column', gap: '16px', fontFamily: 'sans-serif', background: '#f9f9f9' }}>
      <h1>Sign Up Page</h1>
      <p style={{ color: '#666' }}>This is the Sign Up page. We will build the form in our next class.</p>
      <button
        onClick={() => navigate('/dashboard')}
        style={{ padding: '10px 24px', background: '#1A1A2E', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '15px' }}
      >
        Enter Dashboard (Demo)
      </button>
      <p style={{ color: '#aaa', fontSize: '13px' }}>Already have an account? <Link to="/login" style={{ color: '#4F9CF9' }}>Log In</Link></p>
    </div>
  );
}