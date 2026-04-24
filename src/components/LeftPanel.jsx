import { Icon } from './ui';

const features = [
  'Gamified learning with badges & achievements',
  'Real-time progress tracking & analytics',
  'Structured courses & interactive lessons',
  'Smart activity feeds & notifications',
];

export default function LeftPanel() {
  return (
    <div style={{
      background: 'linear-gradient(145deg, #085041 0%, #1D9E75 55%, #5DCAA5 100%)',
      display: 'flex', flexDirection: 'column',
      justifyContent: 'center', alignItems: 'flex-start',
      padding: '64px 56px', position: 'relative', overflow: 'hidden',
    }}>
      {/* Decorative circles */}
      <div style={{ position: 'absolute', top: -80, right: -80, width: 340, height: 340, borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
      <div style={{ position: 'absolute', bottom: -60, left: -40, width: 260, height: 260, borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />

      {/* Brand */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 64, position: 'relative', zIndex: 1 }}>
        <div style={{ width: 44, height: 44, background: 'rgba(255,255,255,0.2)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(4px)' }}>
          <Icon.Layers />
        </div>
        <span style={{ fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: 20, color: '#fff', letterSpacing: '-0.5px' }}>Baker LMS</span>
      </div>

      {/* Headline */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <h1 style={{ fontSize: 42, fontWeight: 700, color: '#fff', lineHeight: 1.15, marginBottom: 20, letterSpacing: '-1px' }}>
          Learn.<br />Teach.<br />Grow.
        </h1>
        <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.75)', lineHeight: 1.7, maxWidth: 320 }}>
          A modern learning management system for students and teachers to connect, collaborate, and excel.
        </p>
      </div>

      {/* Feature list */}
      <ul style={{ marginTop: 48, display: 'flex', flexDirection: 'column', gap: 16, position: 'relative', zIndex: 1, listStyle: 'none', padding: 0 }}>
        {features.map((f, i) => (
          <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'rgba(255,255,255,0.85)', fontSize: 14 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'rgba(255,255,255,0.5)', flexShrink: 0 }} />
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}
