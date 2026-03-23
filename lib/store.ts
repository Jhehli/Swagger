export type Task = {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
};

export type Note = {
  id: string;
  text: string;
};

type DemoStore = {
  startedAt: number;
  tasks: Task[];
  notes: Note[];
};

declare global {
  // eslint-disable-next-line no-var
  var __taskDemoStore: DemoStore | undefined;
}

function createInitialStore(): DemoStore {
  return {
    startedAt: Date.now(),
    tasks: [
      {
        id: "t1",
        title: "Impostare il progetto Next.js",
        completed: true,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString()
      },
      {
        id: "t2",
        title: "Aggiungere 10 endpoint API",
        completed: false,
        createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString()
      }
    ],
    notes: [
      { id: "n1", text: "Le API usano uno store in memoria (demo)." },
      { id: "n2", text: "Per database reale: Prisma + PostgreSQL." }
    ]
  };
}

export function getStore(): DemoStore {
  if (!globalThis.__taskDemoStore) {
    globalThis.__taskDemoStore = createInitialStore();
  }

  return globalThis.__taskDemoStore;
}

export function listTasks(): Task[] {
  const store = getStore();
  return [...store.tasks].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function getTaskById(id: string): Task | undefined {
  return getStore().tasks.find((task) => task.id === id);
}

export function addTask(title: string): Task {
  const task: Task = {
    id: `t${crypto.randomUUID().slice(0, 8)}`,
    title,
    completed: false,
    createdAt: new Date().toISOString()
  };

  getStore().tasks.push(task);
  return task;
}

export function updateTask(
  id: string,
  updates: Partial<Pick<Task, "title" | "completed">>
): Task | undefined {
  const store = getStore();
  const task = store.tasks.find((item) => item.id === id);
  if (!task) return undefined;

  if (typeof updates.title === "string") {
    const cleanTitle = updates.title.trim();
    if (cleanTitle) task.title = cleanTitle;
  }

  if (typeof updates.completed === "boolean") {
    task.completed = updates.completed;
  }

  return task;
}

export function deleteTask(id: string): boolean {
  const store = getStore();
  const before = store.tasks.length;
  store.tasks = store.tasks.filter((task) => task.id !== id);
  return store.tasks.length < before;
}

export function getTaskStats() {
  const store = getStore();
  const totalTasks = store.tasks.length;
  const completedTasks = store.tasks.filter((task) => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  return {
    totalTasks,
    completedTasks,
    pendingTasks,
    totalNotes: store.notes.length
  };
}
