import { listTasks } from '@/features/tasks/server/list-tasks';

export function GET() {
  return Response.json(listTasks(), { headers: { 'Cache-Control': 'no-store' } });
}
