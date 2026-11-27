/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { HomeView } from './components/HomeView';
import { NotesView } from './components/NotesView';
import { SettingsView } from './components/SettingsView';
import { Sidebar } from './components/Sidebar';
import { TasksView } from './components/TasksView';
import type { NavSection, NoteItem, TaskItem, TaskPriority, WorkspaceSettings } from './types';

const STORAGE_KEYS = {
  tasks: 'fieldwork_tasks_v1',
  notes: 'fieldwork_notes_v1',
  settings: 'fieldwork_settings_v1',
};

const DEFAULT_SETTINGS: WorkspaceSettings = {
  workspaceName: 'Mesa POS',
  memberName: 'Alex',
};

const DEFAULT_TASKS: TaskItem[] = [
  {
    id: 'task-1',
    title: 'Review Q4 product roadmap milestones',
    completed: false,
    priority: 'high',
    createdAt: 'Nov 27',
  },
  {
    id: 'task-2',
    title: 'Prepare design handoff specs for navigation update',
    completed: false,
    priority: 'normal',
    createdAt: 'Nov 27',
  },
  {
    id: 'task-3',
    title: 'Send weekly summary to project stakeholders',
    completed: true,
    priority: 'normal',
    createdAt: 'Nov 26',
  },
];

const DEFAULT_NOTES: NoteItem[] = [
  {
    id: 'note-1',
    title: 'Navigation & Layout Guidelines',
    content:
      'Keep the left sidebar clean and anchored on Home. Ensure every section supports keyboard navigation and readable spacing across desktop and mobile viewports.',
    updatedAt: 'Nov 27',
  },
  {
    id: 'note-2',
    title: 'Weekly Sync Agenda',
    content:
      '1. Review open priorities\n2. Confirm release checklist\n3. Assign owners for documentation updates',
    updatedAt: 'Nov 26',
  },
];

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function formatShortDate(date: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
  }).format(date);
}

const SECTION_LABELS: Record<NavSection, string> = {
  home: 'Home',
  tasks: 'Tasks',
  notes: 'Notes',
  settings: 'Settings',
};

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('home');

  const [tasks, setTasks] = useState<TaskItem[]>(() =>
    readStorage<TaskItem[]>(STORAGE_KEYS.tasks, DEFAULT_TASKS)
  );
  const [notes, setNotes] = useState<NoteItem[]>(() =>
    readStorage<NoteItem[]>(STORAGE_KEYS.notes, DEFAULT_NOTES)
  );
  const [settings, setSettings] = useState<WorkspaceSettings>(() => {
    const stored = readStorage<WorkspaceSettings>(STORAGE_KEYS.settings, DEFAULT_SETTINGS);
    if (stored.workspaceName === 'Fieldwork') {
      return { ...stored, workspaceName: 'Mesa POS' };
    }
    return stored;
  });
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(tasks));
    } catch {
      // Ignore storage quota errors
    }
  }, [tasks]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(notes));
    } catch {
      // Ignore storage quota errors
    }
  }, [notes]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
    } catch {
      // Ignore storage quota errors
    }
  }, [settings]);

  const openTaskCount = tasks.filter((t) => !t.completed).length;

  const handleAddTask = (title: string, priority: TaskPriority = 'normal') => {
    const newTask: TaskItem = {
      id: `task-${Date.now()}`,
      title,
      completed: false,
      priority,
      createdAt: formatShortDate(),
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const handleToggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task))
    );
  };

  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const handleClearCompleted = () => {
    setTasks((prev) => prev.filter((task) => !task.completed));
  };

  const handleCreateNote = () => {
    const newNote: NoteItem = {
      id: `note-${Date.now()}`,
      title: 'Untitled note',
      content: '',
      updatedAt: formatShortDate(),
    };
    setNotes((prev) => [newNote, ...prev]);
    setSelectedNoteId(newNote.id);
    setActiveSection('notes');
  };

  const handleUpdateNote = (id: string, updates: Partial<Pick<NoteItem, 'title' | 'content'>>) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, ...updates, updatedAt: formatShortDate() } : note
      )
    );
  };

  const handleDeleteNote = (id: string) => {
    setNotes((prev) => {
      const next = prev.filter((n) => n.id !== id);
      if (selectedNoteId === id) {
        setSelectedNoteId(next[0]?.id ?? null);
      }
      return next;
    });
  };

  const handleOpenNote = (noteId: string) => {
    setSelectedNoteId(noteId);
    setActiveSection('notes');
  };

  const handleResetWorkspace = () => {
    setTasks(DEFAULT_TASKS);
    setNotes(DEFAULT_NOTES);
    setSettings(DEFAULT_SETTINGS);
    setSelectedNoteId(DEFAULT_NOTES[0]?.id ?? null);
  };

  return (
    <div className="flex min-h-screen overflow-x-hidden bg-slate-50 text-slate-900">
      <Sidebar
        workspaceName={settings.workspaceName}
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        openTaskCount={openTaskCount}
      />

      <div className="flex min-w-0 flex-1 flex-col pt-12 pb-20 md:pt-16 md:pb-0 md:pl-64">
        {/* Top Header - Fixed */}
        <header className="fixed top-0 right-0 left-0 z-30 flex h-12 items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-4 backdrop-blur-xs sm:px-8 md:left-64 md:h-16">
          <div className="flex items-center gap-3 min-w-0">

            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm min-w-0">
              <button
                type="button"
                onClick={() => setActiveSection('home')}
                className="truncate font-medium text-slate-500 hover:text-slate-900 transition-colors whitespace-nowrap"
              >
                {settings.workspaceName}
              </button>
              <span className="text-slate-300" aria-hidden="true">
                /
              </span>
              <span className="truncate font-semibold text-slate-900 whitespace-nowrap">
                {SECTION_LABELS[activeSection]}
              </span>
            </nav>
          </div>
        </header>

        {/* Main Viewport */}
        <main className="flex-1 p-4 sm:p-8">
          {activeSection === 'home' && (
            <HomeView
              memberName={settings.memberName}
              tasks={tasks}
              notes={notes}
              onAddTask={(title) => handleAddTask(title, 'normal')}
              onToggleTask={handleToggleTask}
              onDeleteTask={handleDeleteTask}
              onNavigate={setActiveSection}
              onOpenNote={handleOpenNote}
            />
          )}

          {activeSection === 'tasks' && (
            <TasksView
              tasks={tasks}
              onAddTask={handleAddTask}
              onToggleTask={handleToggleTask}
              onDeleteTask={handleDeleteTask}
              onClearCompleted={handleClearCompleted}
            />
          )}

          {activeSection === 'notes' && (
            <NotesView
              notes={notes}
              selectedNoteId={selectedNoteId}
              onSelectNote={setSelectedNoteId}
              onCreateNote={handleCreateNote}
              onUpdateNote={handleUpdateNote}
              onDeleteNote={handleDeleteNote}
            />
          )}

          {activeSection === 'settings' && (
            <SettingsView
              settings={settings}
              onSaveSettings={setSettings}
              onResetWorkspace={handleResetWorkspace}
            />
          )}
        </main>
      </div>
    </div>
  );
}
