import {
  CheckSquare,
  FileText,
  Home,
  Settings,
} from 'lucide-react';
import type { NavSection } from '../types';

interface SidebarProps {
  workspaceName: string;
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  openTaskCount: number;
}

interface NavItemConfig {
  id: NavSection;
  label: string;
  icon: typeof Home;
  count?: number;
}

export function Sidebar({
  workspaceName,
  activeSection,
  onSelectSection,
  openTaskCount,
}: SidebarProps) {
  const primaryItems: NavItemConfig[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare, count: openTaskCount },
    { id: 'notes', label: 'Notes', icon: FileText },
  ];

  const allItems: NavItemConfig[] = [
    ...primaryItems,
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const renderDesktopNavButton = (item: NavItemConfig) => {
    const Icon = item.icon;
    const isActive = activeSection === item.id;

    return (
      <button
        key={item.id}
        type="button"
        onClick={() => onSelectSection(item.id)}
        aria-current={isActive ? 'page' : undefined}
        className={`group flex w-full min-h-[42px] items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 ${
          isActive
            ? 'bg-blue-600 text-white'
            : 'text-blue-100/80 hover:bg-white/10 hover:text-white'
        }`}
      >
        <span className="flex items-center gap-3 min-w-0">
          <Icon
            className={`h-4 w-4 shrink-0 ${
              isActive ? 'text-white' : 'text-blue-300/75 group-hover:text-white'
            }`}
            aria-hidden="true"
          />
          <span className="truncate whitespace-nowrap">{item.label}</span>
        </span>
        {typeof item.count === 'number' && item.count > 0 && (
          <span
            className={`font-mono text-xs tabular-nums ${
              isActive ? 'text-blue-100' : 'text-blue-300/75'
            }`}
          >
            {item.count}
          </span>
        )}
      </button>
    );
  };

  return (
    <>
      {/* Computer/Desktop Left Sidebar Menu - Fixed on left */}
      <aside
        aria-label="Sidebar"
        className="hidden md:fixed md:inset-y-0 md:left-0 md:z-50 md:flex md:w-64 md:flex-col border-r border-blue-900/60 bg-[#0B192C] text-white"
      >
        {/* Workspace Title */}
        <div className="flex h-16 items-center border-b border-blue-900/60 px-4">
          <button
            type="button"
            onClick={() => onSelectSection('home')}
            className="truncate text-left text-base font-semibold tracking-tight text-white whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
          >
            {workspaceName}
          </button>
        </div>

        {/* Main Navigation */}
        <nav aria-label="Main navigation" className="flex-1 space-y-1 p-3">
          <div className="px-3 pb-1.5 pt-1 text-xs font-medium text-blue-300/60">
            Menu
          </div>
          {primaryItems.map((item) => renderDesktopNavButton(item))}
        </nav>

        {/* Bottom Settings Link */}
        <div className="border-t border-blue-900/60 p-3">
          {renderDesktopNavButton({ id: 'settings', label: 'Settings', icon: Settings })}
        </div>
      </aside>

      {/* Phone/Mobile Bottom Menu - Fixed at bottom */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-50 grid min-h-14 grid-cols-4 items-center gap-1 border-t border-blue-900/60 bg-[#0B192C] px-2 pt-1 pb-[max(0.25rem,env(safe-area-inset-bottom))] text-white md:hidden"
      >
        {allItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSection(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex min-h-[44px] flex-col items-center justify-center rounded-lg px-1 py-1 text-[11px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-blue-200/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="mt-0.5 truncate whitespace-nowrap leading-none">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
