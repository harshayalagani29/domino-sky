'use client';

import type { NavPage } from '@/app/page';
import type { SimulationResultJSON } from '@/lib/simulation/engine';

const NAV_ITEMS: { id: NavPage; label: string; icon: string; desc: string }[] = [
  { id: 'dashboard', label: 'Overview', icon: '⬡', desc: 'Executive Dashboard' },
  { id: 'network', label: 'Flight Network', icon: '◎', desc: 'Interactive Radar Map' },
  { id: 'flights', label: 'Flight Ops', icon: '✈', desc: '70 Flights Schedule' },
  { id: 'simulator', label: 'Disruption Sim', icon: '⚡', desc: 'Cascade Simulator' },
  { id: 'passengers', label: 'Passengers', icon: '◈', desc: 'Connection Impact' },
  { id: 'aircraft', label: 'Aircraft', icon: '◇', desc: '16 + 2 Spare Fleet' },
  { id: 'crew', label: 'Crew Monitor', icon: '◎', desc: 'Duty Hour Limits' },
  { id: 'dispatcher', label: 'AI Dispatcher', icon: '◉', desc: 'Recovery Decision Support' },
  { id: 'scenarios', label: 'Scenario Lab', icon: '⬢', desc: 'What-If Analysis' },
  { id: 'analytics', label: 'Analytics', icon: '◫', desc: 'Reports & Export' },
];

interface SidebarProps {
  activePage: NavPage;
  onNavigate: (page: NavPage) => void;
  simulationResult: SimulationResultJSON | null;
}

export default function Sidebar({ activePage, onNavigate, simulationResult }: SidebarProps) {
  const hasSimulation = !!simulationResult;
  const delayedCount = simulationResult?.summary.delayed_flights ?? 0;
  const cancelledCount = simulationResult?.summary.cancelled_flights ?? 0;

  return (
    <aside
      aria-label="Sidebar Navigation"
      style={{
        width: '230px',
        minWidth: '230px',
        background: 'var(--bg-secondary)',
        borderRight: '1px solid var(--border-color)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Logo */}
      <div style={{ padding: '20px 16px 16px', borderBottom: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            aria-hidden="true"
            style={{
              width: '34px',
              height: '34px',
              background: 'linear-gradient(135deg, #00d4ff, #3b82f6)',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '18px',
              fontWeight: '900',
              color: '#000',
              boxShadow: '0 0 15px rgba(0, 212, 255, 0.4)',
            }}
          >
            ✈
          </div>
          <div>
            <div style={{ fontSize: '16px', fontWeight: '900', color: '#00d4ff', letterSpacing: '-0.02em' }}>
              DOMINO SKY
            </div>
            <div style={{ fontSize: '10px', fontWeight: '700', color: 'var(--text-muted)', letterSpacing: '0.12em' }}>
              FLIGHT CASCADE SIMULATOR
            </div>
          </div>
        </div>
      </div>

      {/* Simulation Status Badge */}
      {hasSimulation && (
        <div
          role="status"
          aria-live="polite"
          style={{
            margin: '12px 12px 0',
            padding: '10px 12px',
            background: delayedCount > 0 ? 'rgba(239, 68, 68, 0.12)' : 'rgba(34, 197, 94, 0.12)',
            border: `1px solid ${delayedCount > 0 ? 'rgba(239, 68, 68, 0.4)' : 'rgba(34, 197, 94, 0.4)'}`,
            borderRadius: '8px',
            fontSize: '11px',
          }}
        >
          <div style={{ color: 'var(--text-secondary)', fontWeight: '700', fontSize: '10px', textTransform: 'uppercase' }}>
            ACTIVE GROUND STOP
          </div>
          <div style={{ color: delayedCount > 0 ? 'var(--status-red)' : 'var(--status-green)', fontWeight: '800', marginTop: '2px' }}>
            {simulationResult?.params.airport} · {simulationResult?.params.type}
          </div>
          <div style={{ color: 'var(--text-muted)', marginTop: '2px', fontSize: '10px' }}>
            {delayedCount} delayed · {cancelledCount} cancelled
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav aria-label="Main Navigation Menu" style={{ flex: 1, overflowY: 'auto', padding: '12px 8px' }}>
        {NAV_ITEMS.map((item) => {
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              aria-label={item.label}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '10px 12px',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                marginBottom: '3px',
                background: isActive
                  ? 'linear-gradient(135deg, rgba(0, 212, 255, 0.15), rgba(59, 130, 246, 0.12))'
                  : 'transparent',
                borderLeft: isActive ? '3px solid var(--accent-cyan)' : '3px solid transparent',
                textAlign: 'left',
                transition: 'all 0.15s ease',
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  fontSize: '16px',
                  color: isActive ? 'var(--accent-cyan)' : 'var(--text-muted)',
                  width: '20px',
                  textAlign: 'center',
                }}
              >
                {item.icon}
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontSize: '13px',
                    fontWeight: isActive ? '700' : '600',
                    color: isActive ? '#fff' : 'var(--text-secondary)',
                  }}
                >
                  {item.label}
                </div>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>{item.desc}</div>
              </div>
            </button>
          );
        })}
      </nav>

      {/* Dataset footer */}
      <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border-color)', fontSize: '11px', color: 'var(--text-muted)' }}>
        <div style={{ fontWeight: '700', color: 'var(--text-secondary)', marginBottom: '2px' }}>OFFICIAL DATASET</div>
        <div>16 Hubs · 70 Flights · 16 Fleet</div>
      </div>
    </aside>
  );
}
