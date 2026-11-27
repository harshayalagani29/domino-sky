import { describe, it, expect } from 'vitest';
import { runSimulation } from '../lib/simulation/engine';
import { CREWS } from '../lib/data/dataset';

describe('Crew Duty-Hour Legal Monitoring (DGCA 600m Ceiling)', () => {
  it('should audit all 16 crew rosters', () => {
    const result = runSimulation({
      airport: 'BOM',
      type: 'Thunderstorm',
      startTime: '14:00',
      durationMinutes: 90,
    });

    expect(result.crewWarnings.length).toBe(16);
  });

  it('should flag legal duty violations when actual duty exceeds 600 minutes', () => {
    const result = runSimulation({
      airport: 'DEL',
      type: 'Runway Closure',
      startTime: '08:00',
      durationMinutes: 180,
    });

    result.crewWarnings.forEach((cw) => {
      if (cw.actual_duty_mins > 600) {
        expect(cw.violation).toBe(true);
        expect(cw.violation_reason).toContain('exceeds legal 600m ceiling');
      } else {
        expect(cw.violation).toBe(false);
      }
    });
  });

  it('should flag fatigue warning when duty exceeds 90% (540 mins) of ceiling', () => {
    const result = runSimulation({
      airport: 'BOM',
      type: 'Thunderstorm',
      startTime: '14:00',
      durationMinutes: 90,
    });

    result.crewWarnings.forEach((cw) => {
      if (cw.actual_duty_mins > 540 && cw.actual_duty_mins <= 600) {
        expect(cw.warning).toBe(true);
      }
    });
  });
});
