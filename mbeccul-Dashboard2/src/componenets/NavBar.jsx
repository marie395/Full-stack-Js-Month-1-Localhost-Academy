import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, Users, ArrowLeftRight, FileBarChart, LogOut
} from 'lucide-react';

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/accounts', label: 'Accounts', icon: Users },
  { to: '/transactions', label: 'Transactions', icon: ArrowLeftRight },
  { to: '/reports', label: 'Reports', icon: FileBarChart },
];

export default function Navbar() {
  return (
    <nav style={{
      width: '220px',
      minHeight: '100vh',
      background: '#1A1A2E',
      color: 'white',
      display: 'flex',
      flexDirection: 'column',
      padding: '24px 0',
      flexShrink: 0,
    }}>
      <div style={{ padding: '0 20px 32px' }}>
        <h2 style={{ margin: 0, fontSize: '18px', color: '#fff' }}>MBECCUL</h2>
        <p style={{ margin: '4px 0 0', fontSize: '12px', color: '#aaa' }}>Financial Dashboard</p>
      </div>

      <div style={{ flex: 1 }}>
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '12px 20px',
              color: isActive ? '#fff' : '#aaa',
              background: isActive ? 'rgba(255,255,255,0.1)' : 'transparent',
              textDecoration: 'none',
              fontSize: '14px',
              borderLeft: isActive ? '3px solid #4F9CF9' : '3px solid transparent',
            })}
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </div>

      <div style={{ padding: '20px' }}>
        <button style={{
          display: 'flex', alignItems: 'center', gap: '8px',
          background: 'none', border: 'none', color: '#aaa',
          cursor: 'pointer', fontSize: '14px', padding: 0,
        }}>
          <LogOut size={16} /> Logout
        </button>
      </div>
    </nav>
  );
}