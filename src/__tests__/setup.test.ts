// Basic setup test to verify Jest and fast-check are working
import fc from 'fast-check';

describe('Foundation Setup', () => {
  test('Jest is working correctly', () => {
    expect(true).toBe(true);
  });

  test('fast-check is working correctly', () => {
    fc.assert(
      fc.property(fc.integer(), (n) => {
        return n === n;
      })
    );
  });

  test('Zod validation schemas are importable', () => {
    const { basicInfoSchema } = require('@/lib/validations');
    expect(basicInfoSchema).toBeDefined();
  });

  // Note: Prisma client test skipped due to Node.js globals requirement in test environment
});
