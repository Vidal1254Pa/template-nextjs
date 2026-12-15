import type { Task } from '../model/task';

const tasks: readonly Task[] = [
  {
    id: '1',
    title: 'Revisar los contratos de la API',
    status: 'pending',
  },
  {
    id: '2',
    title: 'Documentar las variables de entorno',
    status: 'done',
  },
  {
    id: '3',
    title: 'Preparar la primera entrega',
    status: 'pending',
  },
  {
    id: '4',
    title: 'Definir las reglas de ramas',
    status: 'done',
  },
];

export function listTasks(): Task[] {
  return tasks.map((task) => ({ ...task }));
}
