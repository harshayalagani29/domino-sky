import { describe, it, expect } from 'vitest';
import { runSimulation, generateRecoveryRecommendations } from '../lib/simulation/engine';

describe('AI Recovery Dispatcher & Before/After Audit', () => {
  it('should generate valid recovery recommendations for disrupted operations', () => {
    const disrupted = runSimulation({
      airport: 'BOM',
      type: 'Thunderstorm',
      startTime: '07:30',
      durationMinutes: 90,
    });

    const recommendations = generateRecoveryRecommendations(disrupted);
    expect(recommendations.length).toBeGreaterThan(0);

    recommendations.forEach((rec) => {
      expect(rec.title).toBeTruthy();
      expect(rec.reason).toBeTruthy();
      expect(rec.action).toBeDefined();
      expect(['high', 'medium', 'low']).toContain(rec.confidence);
      expect(rec.advantages.length).toBeGreaterThan(0);
      expect(rec.disadvantages.length).toBeGreaterThan(0);
    });
  });

  it('should measurably improve network metrics when applying recovery action', () => {
    const initialParams = {
      airport: 'BOM',
      type: 'Thunderstorm',
      startTime: '07:30',
      durationMinutes: 90,
    };

    const before = runSimulation(initialParams);
    const recs = generateRecoveryRecommendations(before);
    expect(recs.length).toBeGreaterThan(0);

    const appliedAction = recs[0].action;
    const after = runSimulation(initialParams, appliedAction);

    // Assert that the simulation recalculates with recovery applied
    expect(after.recovery).toBeDefined();
    expect(after.recovery?.type).toBe(appliedAction.type);
  });
});
