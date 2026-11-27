import { useState } from 'react';
import { ArrowRight, Check, Plus, Trash2 } from 'lucide-react';
import type { NavSection, NoteItem, TaskItem } from '../types';

interface HomeViewProps {
  memberName: string;
  tasks: TaskItem[];
  notes: NoteItem[];
  onAddTask: (title: string) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onNavigate: (section: NavSection) => void;
  onOpenNote: (noteId: string) => void;
}

type HomeTaskFilter = 'all' | 'open' | 'done';

export function HomeView({
  memberName,
  tasks,
  notes,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onNavigate,
  onOpenNote,
}: HomeViewProps) {
  const [quickTitle, setQuickTitle] = useState('');
  const [taskFilter, setTaskFilter] = useState<HomeTaskFilter>('all');

  const openCount = tasks.filter((t) => !t.completed).length;
  const completedCount = tasks.filter((t) => t.completed).length;

  const filteredTasks = tasks.filter((task) => {
    if (taskFilter === 'open') return !task.completed;
    if (taskFilter === 'done') return task.completed;
    return true;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = quickTitle.trim();
    if (!trimmed) return;
    onAddTask(trimmed);
    setQuickTitle('');
  };

  const todayFormatted = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date());

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      {/* Greeting Header */}
      <section className="space-y-1.5">
        <p className="text-xs font-medium text-slate-500">{todayFormatted}</p>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl text-balance">
          Welcome back, {memberName}
        </h1>
        <p className="max-w-2xl text-sm text-slate-600">
          Review your current priorities, capture quick notes, or jump directly to your workspace sections from the left menu.
        </p>
      </section>

      {/* Summary Strip */}
      <section
        aria-label="Workspace overview"
        className="grid grid-cols-1 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0"
      >
        <div className="p-5">
          <div className="text-xs font-medium text-slate-500">Open tasks</div>
          <div className="mt-2 font-mono text-2xl font-medium tabular-nums text-slate-900">
            {openCount}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            {openCount === 1 ? '1 item remaining' : `${openCount} items remaining`}
          </div>
        </div>

        <div className="p-5">
          <div className="text-xs font-medium text-slate-500">Completed</div>
          <div className="mt-2 font-mono text-2xl font-medium tabular-nums text-slate-900">
            {completedCount}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            Out of <span className="font-mono tabular-nums">{tasks.length}</span> total tasks
          </div>
        </div>

        <div className="p-5">
          <div className="text-xs font-medium text-slate-500">Saved notes</div>
          <div className="mt-2 font-mono text-2xl font-medium tabular-nums text-slate-900">
            {notes.length}
          </div>
          <div className="mt-1 text-xs text-slate-500">Ready for quick reference</div>
        </div>
      </section>

      {/* Main Two-Column Content */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Focus Tasks Panel */}
        <section className="flex flex-col rounded-xl border border-slate-200 bg-white lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
            <h2 className="text-base font-semibold text-slate-900">Today&apos;s Focus</h2>

            <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1" role="tablist" aria-label="Filter home tasks">
              {(['all', 'open', 'done'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={taskFilter === tab}
                  onClick={() => setTaskFilter(tab)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium capitalize transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-600 ${
                    taskFilter === tab
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex items-center gap-2 border-b border-slate-200 px-5 py-3">
            <label htmlFor="home-quick-task" className="sr-only">
              Add a task
            </label>
            <input
              id="home-quick-task"
              type="text"
              value={quickTitle}
              onChange={(e) => setQuickTitle(e.target.value)}
              placeholder="Add a task for today..."
              className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add</span>
            </button>
          </form>

          <div className="divide-y divide-slate-100">
            {filteredTasks.length === 0 ? (
              <div className="px-5 py-10 text-center">
                <p className="text-sm font-medium text-slate-700">No tasks in this view</p>
                <p className="mt-1 text-xs text-slate-500">
                  Add a new item above or switch filters to review completed work.
                </p>
              </div>
            ) : (
              filteredTasks.slice(0, 6).map((task) => (
                <div
                  key={task.id}
                  className="flex items-center justify-between gap-3 px-5 py-3 hover:bg-slate-50/80 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => onToggleTask(task.id)}
                    className="flex min-w-0 flex-1 items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-blue-600 rounded"
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                        task.completed
                          ? 'border-blue-600 bg-blue-600 text-white'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {task.completed && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                    </span>
                    <span
                      className={`truncate text-sm ${
                        task.completed ? 'text-slate-400 line-through' : 'text-slate-800'
                      }`}
                    >
                      {task.title}
                    </span>
                  </button>

                  <div className="flex items-center gap-3 shrink-0">
                    {task.priority === 'high' && !task.completed && (
                      <span className="text-xs font-medium text-amber-700">High</span>
                    )}
                    <button
                      type="button"
                      onClick={() => onDeleteTask(task.id)}
                      aria-label={`Delete ${task.title}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-red-600 transition-colors focus-visible:outline-2 focus-visible:outline-blue-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="mt-auto flex items-center justify-between border-t border-slate-200 px-5 py-3">
            <span className="text-xs text-slate-500">
              Showing <span className="font-mono tabular-nums">{Math.min(filteredTasks.length, 6)}</span> of{' '}
              <span className="font-mono tabular-nums">{filteredTasks.length}</span>
            </span>
            <button
              type="button"
              onClick={() => onNavigate('tasks')}
              className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-600 rounded"
            >
              <span>View all tasks</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* Recent Notes Panel */}
        <section className="flex flex-col rounded-xl border border-slate-200 bg-white lg:col-span-5">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <h2 className="text-base font-semibold text-slate-900">Recent Notes</h2>
            <button
              type="button"
              onClick={() => onNavigate('notes')}
              className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-600 rounded"
            >
              <span>Open notes</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {notes.length === 0 ? (
              <div className="px-5 py-10 text-center">
                <p className="text-sm font-medium text-slate-700">No notes yet</p>
                <p className="mt-1 text-xs text-slate-500">
                  Create a note to keep project briefs and meeting summaries handy.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('notes')}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800 transition-colors"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Create First Note</span>
                </button>
              </div>
            ) : (
              notes.slice(0, 4).map((note) => (
                <button
                  key={note.id}
                  type="button"
                  onClick={() => onOpenNote(note.id)}
                  className="block w-full px-5 py-4 text-left hover:bg-slate-50/80 transition-colors focus-visible:outline-2 focus-visible:outline-blue-600"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="truncate text-sm font-medium text-slate-900">
                      {note.title || 'Untitled note'}
                    </h3>
                    <span className="font-mono text-xs tabular-nums text-slate-400 shrink-0">
                      {note.updatedAt}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">
                    {note.content || 'Empty note'}
                  </p>
                </button>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
