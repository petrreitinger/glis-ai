import { describe, it, expect } from 'vitest';
import { API_BASE_URL } from './api';

// Testy centrální konfigurace API URL // Tests for central API URL config
describe('API config', () => {
    it('exports a valid URL string', () => {
        expect(API_BASE_URL).toBeDefined();
        expect(typeof API_BASE_URL).toBe('string');
        expect(API_BASE_URL).toMatch(/^https?:\/\//);
    });

    it('defaults to localhost:9090', () => {
        expect(API_BASE_URL).toBe('http://localhost:9090');
    });
});
