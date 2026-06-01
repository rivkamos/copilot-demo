import { beforeEach, describe, expect, it } from '@jest/globals';

import { getAgent, resetStore } from './helpers/testApp.js';

describe('GET /api/health', () => {
  beforeEach(() => {
    resetStore();
  });

  it('returns 200 with health status', async () => {
    const response = await getAgent().get('/api/health');

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toMatchObject({
      status: 'ok',
      environment: 'test',
    });
    expect(response.body.data.timestamp).toBeDefined();
    expect(typeof response.body.data.uptime).toBe('number');
  });
});
