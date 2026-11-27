'use client';

import { useState, useEffect } from 'react';
import type { NavPage } from '@/app/page';
import type { SimulationResultJSON } from '@/lib/simulation/engine';

const PAGE_TITLES: Record<NavPage, string> = {
  dashboard: 'Executive Operations Dashboard',
  network: 'Interactive Airspace Radar Network',
  flights: 'Flight Operations Schedule',
  simulator: 'Disruption Cascade Simulator',
  passengers: 'Passenger Impact Analysis & Rebooking',
  aircraft: 'Fleet Roster & Reserve Availability',
  crew: 'Crew Duty-Hour Legal Monitoring',
  dispatcher: 'AI Recovery Dispatcher & Before/After Audit',
  scenarios: 'What-If Scenario Laboratory',
  analytics: 'Vulnerability Reports & Data Export',
};

interface TopBarProps {
  activePage: NavPage;
  alerts: { id: string; severity: string; message: string }[];
  isSimulating: boolean;
  simulationResult: SimulationResultJSON | null;
}

export default function TopBar({ activePage, alerts, isSimulating, simulationResult }: TopBarProps) {
  const [showAlerts, setShowAlerts] = useState(false);
  const [timeStr, setTimeStr] = useState('10:30:00');
  const criticalAlerts = alerts.filter((a) => a.severity === 'critical').length;

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header
      role="banner"
      style={{
        height: '56px',
        background: 'var(--bg-secondary)',
        borderBottom: '1px solid var(--border-color)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 24px',
        gap: '16px',
        flexShrink: 0,
      }}
    >
      {/* Page title */}
      <div style={{ flex: 1 }}>
        <h1 style={{ fontSize: '15px', fontWeight: '800', color: 'var(--text-primary)', margin: 0 }}>
          {PAGE_TITLES[activePage]}
        </h1>
        <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
          Domino Sky · Deterministic Operations Research Engine
        </div>
      </div>

      {/* Simulation status */}
      {isSimulating && (
        <div
          role="status"
          aria-live="polite"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(59, 130, 246, 0.15)',
            border: '1px solid rgba(59, 130, 246, 0.4)',
            borderRadius: '6px',
            padding: '5px 12px',
            fontSize: '12px',
            color: 'var(--accent-blue)',
            fontWeight: '700',
          }}
        >
          <span className="pulse-dot" style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-blue)', display: 'inline-block' }} />
          SIMULATING CASCADE...
        </div>
      )}

      {/* Network Health */}
      {simulationResult && (
        <div
          role="status"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: simulationResult.summary.delayed_flights > 0 ? 'rgba(239, 68, 68, 0.1)' : 'rgba(34, 197, 94, 0.1)',
            border: `1px solid ${simulationResult.summary.delayed_flights > 0 ? 'rgba(239, 68, 68, 0.4)' : 'rgba(34, 197, 94, 0.4)'}`,
            borderRadius: '6px',
            padding: '5px 12px',
            fontSize: '12px',
            fontWeight: '700',
          }}
        >
          <span style={{ color: simulationResult.summary.delayed_flights > 0 ? 'var(--status-red)' : 'var(--status-green)' }}>
            {simulationResult.summary.delayed_flights > 0 ? `⚠️ ${simulationResult.summary.delayed_flights} DELAYED` : '✓ ALL ON TIME'}
          </span>
        </div>
      )}

      {/* Alerts Bell */}
      <div style={{ position: 'relative' }}>
        <button
          onClick={() => setShowAlerts(!showAlerts)}
          aria-label={`Operational Alerts (${alerts.length} total, ${criticalAlerts} critical)`}
          aria-expanded={showAlerts}
          style={{
            background: 'transparent',
            border: '1px solid var(--border-color)',
            borderRadius: '8px',
            padding: '7px 10px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            color: criticalAlerts > 0 ? 'var(--status-red)' : 'var(--text-secondary)',
          }}
        >
          <span aria-hidden="true">🔔</span>
          {criticalAlerts > 0 && (
            <span
              style={{
                background: 'var(--status-red)',
                color: 'white',
                borderRadius: '10px',
                fontSize: '10px',
                fontWeight: '800',
                padding: '1px 6px',
              }}
            >
              {criticalAlerts}
            </span>
          )}
        </button>

        {showAlerts && alerts.length > 0 && (
          <div
            role="region"
            aria-label="Alerts List"
            style={{
              position: 'absolute',
              right: 0,
              top: '100%',
              marginTop: '8px',
              width: '360px',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              borderRadius: '10px',
              boxShadow: '0 8px 32px rgba(0,0,0,0.7)',
              zIndex: 100,
              overflow: 'hidden',
            }}
          >
            <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border-color)', fontSize: '12px', fontWeight: '800', color: 'var(--text-secondary)' }}>
              OPERATIONAL ALERTS ({alerts.length})
            </div>
            {alerts.map((alert) => (
              <div key={alert.id} style={{ padding: '10px 16px', borderBottom: '1px solid rgba(30, 58, 95, 0.5)', display: 'flex', gap: '10px' }}>
                <span aria-hidden="true">{alert.severity === 'critical' ? '🔴' : alert.severity === 'warning' ? '🟡' : '🔵'}</span>
                <div>
                  <div style={{ fontSize: '12px', color: 'var(--text-primary)' }}>{alert.message}</div>
                  <div style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{alert.severity}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Clock */}
      <div
        aria-live="off"
        style={{
          fontSize: '13px',
          fontFamily: 'JetBrains Mono, monospace',
          color: 'var(--accent-cyan)',
          fontWeight: '700',
          background: 'rgba(0, 212, 255, 0.08)',
          padding: '5px 12px',
          borderRadius: '6px',
          border: '1px solid rgba(0, 212, 255, 0.3)',
        }}
      >
        {timeStr} IST
      </div>
    </header>
  );
}
