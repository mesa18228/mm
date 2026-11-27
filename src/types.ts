export type NavSection = 'home' | 'tasks' | 'notes' | 'settings';

export type TaskPriority = 'normal' | 'high';

export interface TaskItem {
  id: string;
  title: string;
  completed: boolean;
  priority: TaskPriority;
  createdAt: string;
}

export interface NoteItem {
  id: string;
  title: string;
  content: string;
  updatedAt: string;
}

export interface WorkspaceSettings {
  workspaceName: string;
  memberName: string;
}
