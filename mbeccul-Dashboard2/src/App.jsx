
import { Route, Routes } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import NotFound from './pages/NotFound';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import Dashboard from './pages/Dashboard';
import Navbar from './componenets/NavBar';
import Accounts from './pages/Accounts';
import Transaction from './pages/Transaction';
import Reports from './pages/Reports';

function AppLayout({ children }) {
  return (
    <div style={{display: 'flex', minHeight: '100vh', fontFamily: 'sans-serif'}}>
      <Navbar />
      <main style={{ flex: 1, overflowY: 'auto', background: '#f9f9f9', padding: '24px' }}>
        {children}
      </main>
    </div>
  );
}

export default function App() {
  return (
<Routes>
  <Route path="/" element={<LandingPage  />} />
  <Route path="/login" element={<LoginPage />} />
  <Route path="/signup" element={<SignupPage />} />
  <Route path="/dashboard" element={ <AppLayout><Dashboard /></AppLayout> } />
  <Route path="/accounts" element={ <AppLayout><Accounts /></AppLayout> } />
  <Route path="/transactions" element={ <AppLayout><Transaction /></AppLayout> } />
  <Route path="/reports" element={ <AppLayout><Reports /></AppLayout> } />
  <Route path="*" element={<NotFound />} />


  
  
</Routes>
  );
}