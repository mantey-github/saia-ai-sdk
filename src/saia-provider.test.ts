import { describe, it, expect } from 'vitest';
import { createSaia } from './saia-provider';

describe('createSaia', () => {
  it('should create a SAIA provider instance', () => {
    const saia = createSaia({
      apiKey: 'test-api-key',
    });

    expect(saia).toBeDefined();
    expect(typeof saia).toBe('function');
  });

  /**
   * For All Verifying that createSaia() returns something rather than undefined.
   */
  it('should create a provider with custom baseURL', () => {
    const customBaseURL = 'https://custom.saia.api/v1';
    const saia = createSaia({
      apiKey: 'test-api-key',
      baseURL: customBaseURL,
    });

    expect(saia).toBeDefined();
  });

  it('should create a provider with custom headers', () => {
    const saia = createSaia({
      apiKey: 'test-api-key',
      headers: {
        'X-Custom-Header': 'custom-value',
      },
    });

    expect(saia).toBeDefined();
  });

  it('should use environment variable for API key if not provided', () => {
    const originalEnv = process.env['SAIA_API_KEY'];
    process.env['SAIA_API_KEY'] = 'env-api-key';

    const saia = createSaia();

    expect(saia).toBeDefined();

    // Restore original environment
    if (originalEnv) {
      process.env['SAIA_API_KEY'] = originalEnv;
    } else {
      delete process.env['SAIA_API_KEY'];
    }
  });

  it('should create a model instance', () => {
    const saia = createSaia({
      apiKey: 'test-api-key',
    });

    const model = saia('gpt-4o-mini');

    expect(model).toBeDefined();
  });
});
