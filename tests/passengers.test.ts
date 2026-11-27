import { describe, it, expect } from 'vitest';
import { runSimulation } from '../lib/simulation/engine';
import { CONNECTIONS } from '../lib/data/dataset';

describe('Passenger Connection Impact & Transfer Audit', () => {
  it('should evaluate all 21 monitored connections without omission', () => {
    const result = runSimulation({
      airport: 'BOM',
      type: 'Thunderstorm',
      startTime: '07:30',
      durationMinutes: 90,
    });

    expect(result.passengerImpact.connection_details.length).toBe(21);
  });

  it('should detect missed connections when arrival delays exceed transfer buffer', () => {
    // Morning Mumbai storm (07:30 - 09:00) holding morning bank
    const result = runSimulation({
      airport: 'BOM',
      type: 'Thunderstorm',
      startTime: '07:30',
      durationMinutes: 90,
    });

    const missed = result.passengerImpact.connection_details.filter((c) => c.status === 'missed');
    expect(missed.length).toBeGreaterThan(0);
    expect(result.passengerImpact.stranded).toBeGreaterThan(0);

    missed.forEach((conn) => {
      expect(conn.gap_minutes).toBeLessThan(conn.required_minutes);
    });
  });

  it('should classify tight transfers (<30 min buffer) as AT RISK', () => {
    const result = runSimulation({
      airport: 'DEL',
      type: 'Fog',
      startTime: '08:00',
      durationMinutes: 60,
    });

    const atRisk = result.passengerImpact.connection_details.filter((c) => c.status === 'at_risk');
    atRisk.forEach((conn) => {
      expect(conn.gap_minutes).toBeGreaterThanOrEqual(conn.required_minutes);
      expect(conn.gap_minutes).toBeLessThan(conn.required_minutes + 30);
    });
  });
});
