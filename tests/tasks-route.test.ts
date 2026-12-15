import { describe, expect, it } from 'vitest';

import { GET } from '@/app/api/tasks/route';
import { tasksSchema } from '@/features/tasks/model/task';

describe('GET /api/tasks', () => {
  it('devuelve una lista válida y desactiva la caché HTTP', async () => {
    const response = GET();
    const body: unknown = await response.json();
    expect(response.status).toBe(200);
    expect(response.headers.get('Cache-Control')).toBe('no-store');
    expect(tasksSchema.parse(body)).toHaveLength(4);
  });
});
