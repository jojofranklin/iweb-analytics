'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  House,
  ChartBar,
  BookmarkSimple,
  Compass,
  CaretDown,
  List,
} from '@phosphor-icons/react';
import {
  sidebarDashboards,
  sidebarSavedQueries,
  sidebarExplore,
} from '@/lib/mock-data';

type SectionsOpen = {
  dashboards: boolean;
  savedQueries: boolean;
  explore: boolean;
};

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [sectionsOpen, setSectionsOpen] = useState<SectionsOpen>({
    dashboards: true,
    savedQueries: true,
    explore: true,
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const savedCollapsed = localStorage.getItem('sidebarCollapsed');
      if (savedCollapsed !== null) setCollapsed(JSON.parse(savedCollapsed));
      const savedSections = localStorage.getItem('sidebarSectionsOpen');
      if (savedSections !== null) setSectionsOpen(JSON.parse(savedSections));
    } catch {
      // ignore
    }
  }, []);

  const toggleCollapsed = () => {
    const next = !collapsed;
    setCollapsed(next);
    try { localStorage.setItem('sidebarCollapsed', JSON.stringify(next)); } catch { /* ignore */ }
  };

  const toggleSection = (key: keyof SectionsOpen) => {
    const next = { ...sectionsOpen, [key]: !sectionsOpen[key] };
    setSectionsOpen(next);
    try { localStorage.setItem('sidebarSectionsOpen', JSON.stringify(next)); } catch { /* ignore */ }
  };

  const isActive = (href: string) => pathname === href;

  if (!mounted) {
    return (
      <div className="w-[234px] min-w-[234px] bg-card border-r border-border flex flex-col flex-shrink-0" />
    );
  }

  return (
    <div
      className={`bg-card border-r border-border flex flex-col flex-shrink-0 overflow-hidden transition-all duration-200 ${
        collapsed ? 'w-[52px] min-w-[52px]' : 'w-[234px] min-w-[234px]'
      }`}
    >
      {/* Top bar */}
      <div className="h-[58px] px-4 border-b border-border flex items-center justify-between gap-2 flex-shrink-0">
        <div className="flex items-baseline gap-[5px] overflow-hidden whitespace-nowrap min-w-0">
          <span className="text-[17px] font-semibold text-foreground tracking-tight flex-shrink-0" style={{ fontFamily: 'Noto Sans, system-ui, sans-serif' }}>
            iWeb
          </span>
          {!collapsed && (
            <span className="text-[12px] text-muted-foreground tracking-widest">
              Analytics
            </span>
          )}
        </div>
        <button
          onClick={toggleCollapsed}
          className="w-7 h-7 rounded-md border border-border bg-transparent cursor-pointer flex items-center justify-center text-muted-foreground flex-shrink-0 hover:bg-muted hover:text-foreground transition-all duration-150"
        >
          <List size={14} weight="bold" />
        </button>
      </div>

      {/* Scrollable nav */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden py-2">
        {/* Home */}
        <Link
          href="/"
          className={`flex items-center gap-[10px] px-4 py-[9px] cursor-pointer transition-colors border-l-2 ${
            isActive('/')
              ? 'bg-primary/10 border-l-primary'
              : 'border-l-transparent hover:bg-muted'
          }`}
        >
          <div className="w-7 h-7 rounded-[7px] bg-muted flex items-center justify-center flex-shrink-0">
            <House size={14} weight="fill" className={isActive('/') ? 'text-primary' : 'text-muted-foreground'} />
          </div>
          {!collapsed && (
            <span className={`text-[14px] whitespace-nowrap font-medium ${isActive('/') ? 'text-primary' : 'text-muted-foreground'}`}>
              Home
            </span>
          )}
        </Link>

        <div className="h-px bg-border mx-4 my-[6px]" />

        {/* Dashboards section */}
        <div>
          <div
            className="flex items-center gap-[10px] px-4 py-[9px] cursor-pointer hover:bg-muted transition-colors"
            onClick={() => !collapsed && toggleSection('dashboards')}
          >
            <div className="w-7 h-7 rounded-[7px] bg-muted flex items-center justify-center flex-shrink-0">
              <ChartBar size={14} weight="fill" className="text-muted-foreground" />
            </div>
            {!collapsed && (
              <>
                <span className="text-[12px] font-bold text-muted-foreground whitespace-nowrap flex-1 tracking-[0.09em] uppercase">
                  Dashboards
                </span>
                <CaretDown
                  size={9}
                  className={`text-muted-foreground flex-shrink-0 transition-transform duration-150 ${sectionsOpen.dashboards ? 'rotate-180' : ''}`}
                />
              </>
            )}
          </div>
          {!collapsed && sectionsOpen.dashboards && (
            <div>
              {sidebarDashboards.map((item) => (
                <Link
                  key={item.label}
                  href={item.href || '#'}
                  className={`flex items-center gap-2 pl-[54px] pr-4 py-[7px] cursor-pointer transition-colors border-l-2 ${
                    item.href && isActive(item.href)
                      ? 'bg-primary/10 border-l-primary'
                      : 'border-l-transparent hover:bg-muted'
                  }`}
                >
                  <span className={`text-[14px] whitespace-nowrap overflow-hidden text-ellipsis flex-1 ${
                    item.href && isActive(item.href) ? 'text-primary font-medium' : 'text-muted-foreground'
                  }`}>
                    {item.label}
                  </span>
                  {item.dot && (
                    <span className="w-[6px] h-[6px] rounded-full bg-destructive flex-shrink-0" />
                  )}
                </Link>
              ))}
              <div className="flex items-center pl-[54px] pr-4 py-[6px] cursor-pointer hover:bg-muted transition-colors">
                <span className="text-[14px] text-primary font-medium whitespace-nowrap">
                  View all dashboards →
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="h-px bg-border mx-4 my-[6px]" />

        {/* Saved Queries section */}
        <div>
          <div
            className="flex items-center gap-[10px] px-4 py-[9px] cursor-pointer hover:bg-muted transition-colors"
            onClick={() => !collapsed && toggleSection('savedQueries')}
          >
            <div className="w-7 h-7 rounded-[7px] bg-muted flex items-center justify-center flex-shrink-0">
              <BookmarkSimple size={14} weight="fill" className="text-muted-foreground" />
            </div>
            {!collapsed && (
              <>
                <span className="text-[12px] font-bold text-muted-foreground whitespace-nowrap flex-1 tracking-[0.09em] uppercase">
                  Saved Queries
                </span>
                <CaretDown
                  size={9}
                  className={`text-muted-foreground flex-shrink-0 transition-transform duration-150 ${sectionsOpen.savedQueries ? 'rotate-180' : ''}`}
                />
              </>
            )}
          </div>
          {!collapsed && sectionsOpen.savedQueries && (
            <div>
              {sidebarSavedQueries.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2 pl-[54px] pr-4 py-[7px] cursor-pointer hover:bg-muted transition-colors border-l-2 border-l-transparent"
                >
                  <span className="text-[14px] text-muted-foreground whitespace-nowrap overflow-hidden text-ellipsis flex-1">
                    {item.label}
                  </span>
                  {item.count !== undefined && (
                    <span className="text-[10px] text-muted-foreground bg-muted px-[6px] py-[1px] rounded-full flex-shrink-0">
                      {item.count}
                    </span>
                  )}
                </div>
              ))}
              <div className="flex items-center pl-[54px] pr-4 py-[6px] cursor-pointer hover:bg-muted transition-colors">
                <span className="text-[14px] text-primary font-medium whitespace-nowrap">
                  View all →
                </span>
              </div>
              <Link
                href="/query"
                className="flex items-center pl-[54px] pr-4 py-[6px] cursor-pointer hover:bg-muted transition-colors"
              >
                <span className="text-[14px] text-primary font-medium whitespace-nowrap">
                  + Start new query
                </span>
              </Link>
            </div>
          )}
        </div>

        <div className="h-px bg-border mx-4 my-[6px]" />

        {/* Explore section */}
        <div>
          <div
            className="flex items-center gap-[10px] px-4 py-[9px] cursor-pointer hover:bg-muted transition-colors"
            onClick={() => !collapsed && toggleSection('explore')}
          >
            <div className="w-7 h-7 rounded-[7px] bg-muted flex items-center justify-center flex-shrink-0">
              <Compass size={14} weight="fill" className="text-muted-foreground" />
            </div>
            {!collapsed && (
              <>
                <span className="text-[12px] font-bold text-muted-foreground whitespace-nowrap flex-1 tracking-[0.09em] uppercase">
                  Explore
                </span>
                <CaretDown
                  size={9}
                  className={`text-muted-foreground flex-shrink-0 transition-transform duration-150 ${sectionsOpen.explore ? 'rotate-180' : ''}`}
                />
              </>
            )}
          </div>
          {!collapsed && sectionsOpen.explore && (
            <div>
              {sidebarExplore.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2 pl-[54px] pr-4 py-[7px] cursor-pointer hover:bg-muted transition-colors border-l-2 border-l-transparent"
                >
                  <span className="text-[14px] text-muted-foreground whitespace-nowrap overflow-hidden text-ellipsis flex-1">
                    {item.label}
                  </span>
                </div>
              ))}
              <div className="flex items-center pl-[54px] pr-4 py-[6px] cursor-pointer hover:bg-muted transition-colors">
                <span className="text-[14px] text-primary font-medium whitespace-nowrap">
                  View all →
                </span>
              </div>
              <div className="flex items-center pl-[54px] pr-4 py-[6px] cursor-pointer hover:bg-muted transition-colors">
                <span className="text-[14px] text-primary font-medium whitespace-nowrap">
                  + New exploration
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 py-[14px] border-t border-border flex items-center gap-[10px] overflow-hidden flex-shrink-0">
        <div className="w-[30px] h-[30px] rounded-lg bg-primary flex items-center justify-center text-[11px] font-semibold text-primary-foreground flex-shrink-0">
          JM
        </div>
        {!collapsed && (
          <div>
            <div className="text-[14px] font-medium text-foreground whitespace-nowrap">Jana Morris</div>
            <div className="text-[13px] text-muted-foreground whitespace-nowrap">First Regional Bank</div>
          </div>
        )}
      </div>
    </div>
  );
}
