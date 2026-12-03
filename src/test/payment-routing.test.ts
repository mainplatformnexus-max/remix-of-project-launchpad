import { describe, expect, it, vi } from 'vitest';
import { mobileMoneyProvider, validateUgandaAmount } from '@/lib/payment-routing';
vi.mock('@/lib/firebase', () => ({ getFbAuth: () => ({ currentUser: null }) }));
import { startDeposit } from '@/lib/pawapay.server';
describe('country payment routing', () => {
  it('uses Relworx only for Uganda mobile money', () => expect(mobileMoneyProvider('+256701345672', 'UGX')).toBe('relworx'));
  it.each([['+254701345672','KES'],['+250781345672','RWF'],['+243991345672','CDF'],['+260971345672','ZMW']])('keeps %s on pawaPay', (phone,currency) => expect(mobileMoneyProvider(phone,currency)).toBe('pawapay'));
  it('never sends a Uganda deposit through the pawaPay server', async () => {
    await expect(startDeposit({ phone: '+256701345672', currency:'UGX', amount:500, reference:'test-reference' })).rejects.toThrow('Relworx');
  });
  it('rejects phone/currency country mismatches', () => expect(() => mobileMoneyProvider('+254701345672','UGX')).toThrow());
  it('enforces Uganda UGX 500–5,000,000 limits', () => {
    expect(() => validateUgandaAmount(500)).not.toThrow(); expect(() => validateUgandaAmount(5000000)).not.toThrow();
    expect(() => validateUgandaAmount(499)).toThrow(); expect(() => validateUgandaAmount(5000001)).toThrow();
  });
});
