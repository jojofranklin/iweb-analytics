'use client';

import { statStrip } from '@/lib/mock-data';

export function StatStrip() {
  return (
    <div className="grid grid-cols-4 gap-3">
      {statStrip.map((stat) => (
        <div
          key={stat.label}
          className="bg-card border border-border rounded-md px-5 py-[18px]"
        >
          <div className="text-[12px] font-bold tracking-[0.09em] uppercase text-muted-foreground mb-[10px]">
            {stat.label}
          </div>
          <div
            className={`font-display text-[30px] font-medium leading-none tracking-tight mb-[6px] ${stat.valueColor || 'text-foreground'}`}
          >
            {stat.value}
          </div>
          <div
            className={`text-[13px] ${
              stat.direction === 'up'
                ? 'text-green-600 dark:text-green-500'
                : stat.direction === 'down'
                ? 'text-destructive'
                : 'text-muted-foreground'
            }`}
          >
            {stat.direction === 'up' && '↑ '}
            {stat.direction === 'down' && '↓ '}
            {stat.change}
          </div>
        </div>
      ))}
    </div>
  );
}
