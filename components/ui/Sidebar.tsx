'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutGrid, GitBranch, MessageSquare, Settings, ChevronLeft, ChevronRight, Bell } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const navItems = [
  { href: '/', icon: LayoutGrid, label: 'Accounts' },
  { href: '/miki', icon: MessageSquare, label: 'MIKI Chat' },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        'flex flex-col h-full transition-all duration-200 flex-shrink-0',
        collapsed ? 'w-14' : 'w-52',
      )}
      style={{ background: 'var(--color-sidebar-bg)' }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 h-14 border-b border-white/10 flex-shrink-0">
        <div className="flex items-center justify-center w-7 h-7 rounded-md bg-[#E8590C] flex-shrink-0">
          <GitBranch className="w-4 h-4 text-white" strokeWidth={2.5} />
        </div>
        {!collapsed && (
          <span className="font-semibold text-white text-sm tracking-wide">Aviso</span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto">
        {navItems.map(({ href, icon: Icon, label }) => {
          const isActive = href === '/' ? pathname === '/' || pathname.startsWith('/orgchart') || pathname.startsWith('/contact') : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-2.5 px-2.5 py-2 rounded-md text-sm font-medium transition-colors',
                isActive
                  ? 'bg-[rgba(232,89,12,0.15)] text-[#E8590C]'
                  : 'text-slate-300 hover:bg-white/8 hover:text-white',
                collapsed && 'justify-center px-0',
              )}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {!collapsed && <span>{label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Bottom controls */}
      <div className="flex flex-col gap-1 px-2 py-3 border-t border-white/10">
        <button
          className="flex items-center gap-2.5 px-2.5 py-2 rounded-md text-slate-400 hover:text-white hover:bg-white/8 text-sm transition-colors"
          style={collapsed ? { justifyContent: 'center', paddingLeft: 0 } : {}}
        >
          <Bell className="w-4 h-4 flex-shrink-0" />
          {!collapsed && <span>Notifications</span>}
        </button>
        <button
          className="flex items-center gap-2.5 px-2.5 py-2 rounded-md text-slate-400 hover:text-white hover:bg-white/8 text-sm transition-colors"
          style={collapsed ? { justifyContent: 'center', paddingLeft: 0 } : {}}
        >
          <Settings className="w-4 h-4 flex-shrink-0" />
          {!collapsed && <span>Settings</span>}
        </button>
        <button
          onClick={() => setCollapsed(p => !p)}
          className="flex items-center gap-2.5 px-2.5 py-2 rounded-md text-slate-400 hover:text-white hover:bg-white/8 text-sm transition-colors mt-1"
          style={collapsed ? { justifyContent: 'center', paddingLeft: 0 } : {}}
          aria-label="Toggle sidebar"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          {!collapsed && <span>Collapse</span>}
        </button>
      </div>
    </aside>
  );
}
