import { describe, it, expect } from 'vitest';
import * as P from '../src/utils/probability';

describe('calculateSimpleProbability', () => {
  it('menghitung n(A)/n(S)', () => {
    expect(P.calculateSimpleProbability(3, 12)).toBe(0.25);
    expect(P.calculateSimpleProbability(0, 5)).toBe(0);
    expect(P.calculateSimpleProbability(5, 5)).toBe(1);
  });
  it('menolak input tidak valid', () => {
    expect(() => P.calculateSimpleProbability(1, 0)).toThrow(RangeError);
    expect(() => P.calculateSimpleProbability(6, 5)).toThrow(RangeError);
    expect(() => P.calculateSimpleProbability(-1, 5)).toThrow(RangeError);
    expect(() => P.calculateSimpleProbability(1.5, 5)).toThrow(TypeError);
    expect(() => P.calculateSimpleProbability('1', 5)).toThrow(TypeError);
    expect(() => P.calculateSimpleProbability(NaN, 5)).toThrow();
  });
});
describe('calculateComplementProbability', () => {
  it('1 - P(A)', () => {
    expect(P.calculateComplementProbability(0.3)).toBe(0.7);
    expect(P.calculateComplementProbability(0)).toBe(1);
    expect(P.calculateComplementProbability(1)).toBe(0);
  });
  it('P(A)+P(A\') = 1 untuk semua p', () => {
    for (let i = 0; i <= 100; i++) expect(P.calculateComplementProbability(i / 100) + i / 100).toBeCloseTo(1, 9);
  });
  it('menolak di luar [0,1], NaN, bukan angka', () => {
    for (const bad of [-0.1, 1.1, NaN, Infinity, '0.5', null, undefined]) expect(() => P.calculateComplementProbability(bad)).toThrow(RangeError);
  });
});
describe('calculateIndependentProbability', () => {
  it('P(A)xP(B)', () => {
    expect(P.calculateIndependentProbability(0.4, 0.4)).toBe(0.16);
    expect(P.calculateIndependentProbability(0.5, 0)).toBe(0);
    expect(P.calculateIndependentProbability(1, 0.25)).toBe(0.25);
  });
  it('menolak input tidak valid', () => {
    expect(() => P.calculateIndependentProbability(2, 0.5)).toThrow();
    expect(() => P.calculateIndependentProbability(0.5, -1)).toThrow();
  });
});
describe('calculateConditionalProbability', () => {
  it('P(Golden|Blue) = 2/9 pada peti 5R,3B,2G', () => {
    const pBlue = 3 / 10, joint = (3 / 10) * (2 / 9);
    expect(P.calculateConditionalProbability(joint, pBlue)).toBeCloseTo(2 / 9, 8);
  });
  it('kasus saling bebas: P(B|A) = P(B)', () => {
    expect(P.calculateConditionalProbability(0.16, 0.4)).toBe(0.4);
  });
  it('pembagian nol & joint > syarat ditolak', () => {
    expect(() => P.calculateConditionalProbability(0, 0)).toThrow(RangeError);
    expect(() => P.calculateConditionalProbability(0.5, 0.2)).toThrow(RangeError);
    expect(() => P.calculateConditionalProbability(NaN, 0.2)).toThrow();
  });
});
describe('calculatePercentage', () => {
  it('desimal ke persen', () => {
    expect(P.calculatePercentage(0.16)).toBe(16);
    expect(P.calculatePercentage(2 / 9)).toBe(22.2222);
    expect(P.calculatePercentage(0)).toBe(0);
    expect(P.calculatePercentage(1)).toBe(100);
  });
  it('menolak input tidak valid', () => { expect(() => P.calculatePercentage(1.2)).toThrow(); });
});
describe('validateProbabilityDistribution', () => {
  it('total 100 valid', () => expect(P.validateProbabilityDistribution([{ probability: 60 }, { probability: 25 }, { probability: 15 }]).valid).toBe(true));
  it('mengatasi galat floating point (0.1+0.2 style)', () => expect(P.validateProbabilityDistribution([{ probability: 33.3 }, { probability: 33.3 }, { probability: 33.4 }]).valid).toBe(true));
  it('total salah, negatif, NaN, bukan array ditolak', () => {
    expect(P.validateProbabilityDistribution([{ probability: 50 }, { probability: 40 }]).valid).toBe(false);
    expect(P.validateProbabilityDistribution([{ probability: 110 }, { probability: -10 }]).valid).toBe(false);
    expect(P.validateProbabilityDistribution([{ probability: NaN }, { probability: 100 }]).valid).toBe(false);
    expect(P.validateProbabilityDistribution(null).valid).toBe(false);
    expect(P.validateProbabilityDistribution([]).valid).toBe(false);
    expect(P.validateProbabilityDistribution([null]).valid).toBe(false);
  });
});
describe('simplifyFraction', () => {
  it('menyederhanakan', () => { expect(P.simplifyFraction(25, 100)).toEqual([1, 4]); expect(P.simplifyFraction(0, 100)).toEqual([0, 1]); });
  it('menolak penyebut 0', () => expect(() => P.simplifyFraction(1, 0)).toThrow());
});
