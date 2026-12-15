import { listTasks } from '@/features/tasks/server/list-tasks';
import { TaskBoard } from '@/features/tasks/ui/task-board';

export default function HomePage() {
  return <TaskBoard initialTasks={listTasks()} />;
}
