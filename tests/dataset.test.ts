import { describe, it, expect } from 'vitest';
import { AIRPORTS, FLIGHTS, CONNECTIONS, CREWS, SPARE_AIRCRAFT, META } from '../lib/data/dataset';

describe('Dataset Integrity & Constraint Validation', () => {
  it('should contain exactly 16 airports with valid tiers and coordinates', () => {
    expect(AIRPORTS.length).toBe(16);
    const validTiers = ['mega_hub', 'regional_hub', 'spoke'];
    
    AIRPORTS.forEach((airport) => {
      expect(airport.id).toBeTruthy();
      expect(airport.name).toBeTruthy();
      expect(airport.city).toBeTruthy();
      expect(airport.lat).toBeGreaterThan(8);
      expect(airport.lat).toBeLessThan(38);
      expect(airport.lng).toBeGreaterThan(68);
      expect(airport.lng).toBeLessThan(98);
      expect(validTiers).toContain(airport.tier);
      expect(airport.capacity_per_hour).toBeGreaterThan(0);
    });

    const airportIds = new Set(AIRPORTS.map((a) => a.id));
    expect(airportIds.size).toBe(16);
  });

  it('should contain exactly 70 scheduled flights across 16 aircraft', () => {
    expect(FLIGHTS.length).toBe(70);
    const airportIds = new Set(AIRPORTS.map((a) => a.id));
    const flightIds = new Set<string>();

    FLIGHTS.forEach((flight) => {
      expect(flightIds.has(flight.flight_id)).toBe(false);
      flightIds.add(flight.flight_id);

      expect(airportIds.has(flight.origin)).toBe(true);
      expect(airportIds.has(flight.destination)).toBe(true);
      expect(flight.origin).not.toBe(flight.destination);
      expect(flight.pax).toBeGreaterThan(0);
      expect(flight.pax).toBeLessThanOrEqual(META.seats_per_aircraft);
      expect(flight.block_minutes).toBeGreaterThan(0);
    });

    const uniqueTails = new Set(FLIGHTS.map((f) => f.tail_id));
    expect(uniqueTails.size).toBe(16);
  });

  it('should contain exactly 21 monitored passenger connections with valid references', () => {
    expect(CONNECTIONS.length).toBe(21);
    const flightIds = new Set(FLIGHTS.map((f) => f.flight_id));

    CONNECTIONS.forEach((conn) => {
      expect(flightIds.has(conn.from_flight)).toBe(true);
      expect(flightIds.has(conn.to_flight)).toBe(true);
      expect(conn.passengers).toBeGreaterThan(0);
      expect(conn.min_connect_minutes).toBeGreaterThanOrEqual(40);
    });
  });

  it('should contain exactly 16 crew rosters with max 600 min duty ceiling', () => {
    expect(CREWS.length).toBe(16);
    CREWS.forEach((crew) => {
      expect(crew.max_duty_mins).toBe(600);
      expect(crew.flight_ids.length).toBeGreaterThan(0);
      expect(crew.base).toBeTruthy();
    });
  });

  it('should contain exactly 2 strategic spare reserve aircraft', () => {
    expect(SPARE_AIRCRAFT.length).toBe(2);
    const spareBases = SPARE_AIRCRAFT.map((s) => s.base);
    expect(spareBases).toContain('BLR');
    expect(spareBases).toContain('DEL');
  });
});
