import { Outlet } from 'react-router-dom';
import LeftPanel from '../../components/LeftPanel';

export default function AuthLayout() {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
      minHeight: '100vh',
    }}>
      <LeftPanel />

      <div style={{
        background: 'var(--card)',
        display: 'flex', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'center',
        padding: '48px 40px',
        overflowY: 'auto',
      }}>
        <div style={{ width: '100%', maxWidth: 420 }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
