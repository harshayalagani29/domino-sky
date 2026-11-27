import { describe, it, expect } from 'vitest';
import { runSimulation, timeToMins, minsToTime, addMins } from '../lib/simulation/engine';
import { FLIGHTS } from '../lib/data/dataset';

describe('Deterministic Simulation Engine', () => {
  it('should convert time formats accurately', () => {
    expect(timeToMins('00:00')).toBe(0);
    expect(timeToMins('01:30')).toBe(90);
    expect(timeToMins('14:45')).toBe(14 * 60 + 45);
    expect(minsToTime(0)).toBe('00:00');
    expect(minsToTime(90)).toBe('01:30');
    expect(addMins('14:00', 90)).toBe('15:30');
  });

  it('should maintain 100% on-time status under baseline zero disruption', () => {
    const baseline = runSimulation({
      airport: 'BOM',
      type: 'Nominal',
      startTime: '00:00',
      durationMinutes: 0,
    });

    expect(baseline.summary.total_flights).toBe(70);
    expect(baseline.summary.on_time_flights).toBe(70);
    expect(baseline.summary.delayed_flights).toBe(0);
    expect(baseline.summary.cancelled_flights).toBe(0);
    expect(baseline.summary.total_delay_minutes).toBe(0);
    expect(baseline.passengerImpact.stranded).toBe(0);
  });

  it('should produce identical results on repeated simulation runs (pure determinism)', () => {
    const params = {
      airport: 'BOM',
      type: 'Thunderstorm',
      startTime: '14:00',
      durationMinutes: 90,
    };

    const run1 = runSimulation(params);
    const run2 = runSimulation(params);

    expect(run1.summary.delayed_flights).toBe(run2.summary.delayed_flights);
    expect(run1.summary.total_delay_minutes).toBe(run2.summary.total_delay_minutes);
    expect(run1.passengerImpact.stranded).toBe(run2.passengerImpact.stranded);
    expect(run1.summary.cascade_depth).toBe(run2.summary.cascade_depth);
  });

  it('should accurately hold flights during airport closure windows', () => {
    const result = runSimulation({
      airport: 'BOM',
      type: 'Thunderstorm',
      startTime: '14:00',
      durationMinutes: 90,
    });

    // Flight DS0405 departs BOM at 14:45. It must be held until 15:30 (45m delay)
    const ds0405 = result.flightStatuses.find((f) => f.flight_id === 'DS0405');
    expect(ds0405).toBeDefined();
    expect(ds0405?.delay_minutes).toBe(45);
    expect(ds0405?.actual_dep).toBe('15:30');
    expect(ds0405?.cause).toContain('BOM closed');
  });
});
