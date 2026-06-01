'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronsLeft, LogOut, Moon } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from './Menu.const';
import useMediaQuery from '@/app/utils/hooks/useMediaQuery';
import { cn } from '@/app/utils/lib/utils';

const Menu = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [activeId, setActiveId] = useState(NAV_ITEMS[0].id);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const isMobile = useMediaQuery();

  console.log('isMobileMenu', isMobile);
  return (
    <aside
      className={cn(
        'relative  flex shrink-0 flex-col self-stretch rounded-2xl bg-white shadow-[0px_10px_7.5px_rgba(0,0,0,0.1),0px_4px_3px_rgba(0,0,0,0.1)] transition-[width] duration-300 dark:bg-neutral-900',
        collapsed ? 'w-[72px]' : 'w-64',
        isMobile ? 'w-full' : '',
      )}
    >
      <div className="flex items-center gap-3 border-b border-neutral-200 px-4 pb-[17px] pt-4 dark:border-neutral-800">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-[#4f39f6] text-base text-white">
          {PROFILE.initials}
        </div>

        {!collapsed && (
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-base leading-6 text-neutral-900 dark:text-neutral-100">
              {PROFILE.name}
            </span>
            <span className="truncate text-base leading-6 text-neutral-500">
              {PROFILE.role}
            </span>
          </div>
        )}

        {!isMobile && (
          <button
            type="button"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            onClick={() => setCollapsed((value) => !value)}
            className="absolute -right-3 top-6 flex size-6 items-center justify-center rounded-full bg-[#4f39f6] text-white shadow-[0px_1px_1.5px_rgba(0,0,0,0.1),0px_1px_1px_rgba(0,0,0,0.1)] transition-colors hover:bg-[#4330d4]"
          >
            <ChevronsLeft
              size={14}
              className={`transition-transform duration-300 ${collapsed ? 'rotate-180' : ''}`}
            />
          </button>
        )}
      </div>

      <nav className="flex flex-1 flex-col gap-1 p-3">
        {NAV_ITEMS.map(({ id, label, href, icon: Icon }) => {
          const isActive = id === activeId;

          return (
            <Link
              key={id}
              href={href}
              onClick={() => setActiveId(id)}
              title={collapsed ? label : undefined}
              className={cn(
                `flex items-center gap-3 rounded-[10px] px-3 py-[10px] transition-colors`,
                isActive
                  ? 'bg-[#4f39f6] text-white'
                  : 'text-neutral-900 hover:bg-neutral-100 dark:text-neutral-100 dark:hover:bg-neutral-800',
                collapsed ? 'justify-center' : '',
              )}
            >
              <Icon size={20} className="shrink-0" />
              {!collapsed && (
                <span className="truncate text-base font-medium leading-6">
                  {label}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="flex flex-col gap-1 border-t border-neutral-200 px-3 pb-3 pt-[13px] dark:border-neutral-800">
        <button
          type="button"
          title={collapsed ? 'Logout' : undefined}
          className={`flex items-center gap-3 rounded-[10px] px-3 py-[10px] text-neutral-900 transition-colors hover:bg-neutral-100 dark:text-neutral-100 dark:hover:bg-neutral-800 ${
            collapsed ? 'justify-center' : ''
          }`}
        >
          <LogOut size={20} className="shrink-0" />
          {!collapsed && (
            <span className="text-base font-medium leading-6">Logout</span>
          )}
        </button>

        <button
          type="button"
          role="switch"
          aria-checked={darkMode}
          aria-label="Toggle dark mode"
          onClick={() => setDarkMode((value) => !value)}
          className={`flex items-center gap-3 rounded-[10px] px-3 py-[10px] text-neutral-900 transition-colors hover:bg-neutral-100 dark:text-neutral-100 dark:hover:bg-neutral-800 ${
            collapsed ? 'justify-center' : ''
          }`}
        >
          <Moon size={20} className="shrink-0" />
          {!collapsed && (
            <>
              <span className="flex-1 text-left text-base leading-6">
                Dark Mode
              </span>
              <span
                className={`flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors ${
                  darkMode ? 'bg-[#4f39f6]' : 'bg-neutral-300'
                }`}
              >
                <span
                  className={`size-4 rounded-full bg-white transition-transform ${
                    darkMode ? 'translate-x-4' : 'translate-x-0'
                  }`}
                />
              </span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
};

export default Menu;
