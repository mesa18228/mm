import { Plus, Trash2 } from 'lucide-react';
import type { NoteItem } from '../types';

interface NotesViewProps {
  notes: NoteItem[];
  selectedNoteId: string | null;
  onSelectNote: (id: string) => void;
  onCreateNote: () => void;
  onUpdateNote: (id: string, updates: Partial<Pick<NoteItem, 'title' | 'content'>>) => void;
  onDeleteNote: (id: string) => void;
}

export function NotesView({
  notes,
  selectedNoteId,
  onSelectNote,
  onCreateNote,
  onUpdateNote,
  onDeleteNote,
}: NotesViewProps) {
  const activeNote = notes.find((n) => n.id === selectedNoteId) ?? notes[0] ?? null;

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Notes</h1>
          <p className="mt-1 text-sm text-slate-600">
            Keep structured memos, project specs, and meeting summaries in one place.
          </p>
        </div>

        <button
          type="button"
          onClick={onCreateNote}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Create Note</span>
        </button>
      </div>

      <div className="grid min-h-[480px] grid-cols-1 overflow-hidden rounded-xl border border-slate-200 bg-white md:grid-cols-12">
        {/* Note List */}
        <div className="border-b border-slate-200 md:col-span-4 md:border-b-0 md:border-r">
          <div className="border-b border-slate-200 px-4 py-3 text-xs font-medium text-slate-500">
            All notes (<span className="font-mono tabular-nums">{notes.length}</span>)
          </div>
          <div className="divide-y divide-slate-100">
            {notes.length === 0 ? (
              <div className="px-4 py-10 text-center text-xs text-slate-500">
                No notes available. Click Create Note to start writing.
              </div>
            ) : (
              notes.map((note) => {
                const isSelected = activeNote?.id === note.id;
                return (
                  <button
                    key={note.id}
                    type="button"
                    onClick={() => onSelectNote(note.id)}
                    className={`block w-full px-4 py-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 ${
                      isSelected ? 'bg-slate-100' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="truncate text-sm font-medium text-slate-900">
                      {note.title || 'Untitled note'}
                    </div>
                    <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono tabular-nums">{note.updatedAt}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{note.content || 'Empty'}</span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Editor */}
        <div className="flex flex-col md:col-span-8">
          {activeNote ? (
            <>
              <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-3">
                <span className="font-mono text-xs tabular-nums text-slate-400">
                  Last edited {activeNote.updatedAt}
                </span>
                <button
                  type="button"
                  onClick={() => onDeleteNote(activeNote.id)}
                  aria-label="Delete current note"
                  className="inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium text-slate-500 hover:bg-red-50 hover:text-red-600 transition-colors focus-visible:outline-2 focus-visible:outline-blue-600"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Delete</span>
                </button>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <input
                  type="text"
                  value={activeNote.title}
                  onChange={(e) => onUpdateNote(activeNote.id, { title: e.target.value })}
                  placeholder="Note title"
                  aria-label="Note title"
                  className="w-full border-0 bg-transparent text-xl font-semibold text-slate-900 placeholder:text-slate-300 focus:outline-none"
                />
                <textarea
                  value={activeNote.content}
                  onChange={(e) => onUpdateNote(activeNote.id, { content: e.target.value })}
                  placeholder="Start writing..."
                  aria-label="Note body"
                  className="mt-4 min-h-[300px] w-full flex-1 resize-none border-0 bg-transparent text-sm leading-relaxed text-slate-700 placeholder:text-slate-400 focus:outline-none"
                />
              </div>
            </>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
              <p className="text-sm font-medium text-slate-700">No note selected</p>
              <p className="mt-1 text-xs text-slate-500">
                Create a new note to capture ideas or documentation.
              </p>
              <button
                type="button"
                onClick={onCreateNote}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800 transition-colors"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Create Note</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
