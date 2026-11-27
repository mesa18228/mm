import { useState } from 'react';
import type { WorkspaceSettings } from '../types';

interface SettingsViewProps {
  settings: WorkspaceSettings;
  onSaveSettings: (next: WorkspaceSettings) => void;
  onResetWorkspace: () => void;
}

export function SettingsView({
  settings,
  onSaveSettings,
  onResetWorkspace,
}: SettingsViewProps) {
  const [workspaceName, setWorkspaceName] = useState(settings.workspaceName);
  const [memberName, setMemberName] = useState(settings.memberName);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings({
      workspaceName: workspaceName.trim() || 'Mesa POS',
      memberName: memberName.trim() || 'Alex',
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Settings</h1>
        <p className="mt-1 text-sm text-slate-600">
          Customize your workspace label and personal greeting shown on Home.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-xl border border-slate-200 bg-white p-6"
      >
        <div className="space-y-1.5">
          <label htmlFor="workspace-name" className="block text-xs font-medium text-slate-700">
            Workspace Name
          </label>
          <input
            id="workspace-name"
            type="text"
            value={workspaceName}
            onChange={(e) => setWorkspaceName(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="member-name" className="block text-xs font-medium text-slate-700">
            Display Name
          </label>
          <input
            id="member-name"
            type="text"
            value={memberName}
            onChange={(e) => setMemberName(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-4">
          <div className="text-xs text-emerald-700">
            {savedNotice ? 'Preferences saved.' : ''}
          </div>
          <button
            type="submit"
            className="inline-flex min-h-[38px] items-center rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Save Changes
          </button>
        </div>
      </form>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">Restore Default Items</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Reset tasks, notes, and workspace settings back to the initial starter items.
          </p>
        </div>
        <button
          type="button"
          onClick={onResetWorkspace}
          className="inline-flex min-h-[38px] items-center rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-600"
        >
          Reset Workspace
        </button>
      </div>
    </div>
  );
}
