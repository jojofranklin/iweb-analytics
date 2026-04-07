'use client';

import { Compass } from '@phosphor-icons/react';
import { Badge } from '@/components/ui/badge';

export function ZoneExplore() {
  return (
    <div className="bg-card border border-border rounded-md">
      {/* Zone header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-border/60">
        <div className="flex items-center gap-[10px]">
          <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
            <Compass size={15} weight="fill" className="text-muted-foreground" />
          </div>
          <span className="text-[15px] font-semibold text-foreground">Guided Exploration</span>
          <Badge
            variant="secondary"
            className="text-[12px] font-semibold tracking-[0.06em] uppercase px-[9px] py-[3px] bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 border-0"
          >
            Last session · Dec 12
          </Badge>
        </div>
        <span className="text-[14px] text-primary font-medium cursor-pointer hover:text-primary/80 whitespace-nowrap transition-colors">
          Make your own query →
        </span>
      </div>

      {/* Zone body */}
      <div className="p-5">
        <div className="bg-muted rounded-md px-5 py-[18px]">
          {/* Goal */}
          <div className="flex items-center gap-[10px] mb-[14px]">
            <span className="text-[12px] font-bold tracking-[0.09em] uppercase text-muted-foreground">Goal</span>
            <span className="text-[15px] font-semibold text-foreground">Retaining customers</span>
          </div>

          {/* Filters */}
          <div className="text-[14px] text-muted-foreground mb-[18px] pb-[18px] border-b border-border">
            Segment:{' '}
            <span className="text-foreground">Commercial</span>
            {' · '}Type:{' '}
            <span className="text-foreground">Wire + ACH</span>
            {' · '}Period:{' '}
            <span className="text-foreground">Last 90 days</span>
          </div>

          {/* Finding */}
          <div className="flex items-start gap-[18px]">
            <div
              className="font-display text-[48px] font-medium text-foreground leading-none flex-shrink-0"
              style={{ fontFamily: 'Noto Sans, system-ui, sans-serif' }}
            >
              12
            </div>
            <div className="pt-[6px]">
              <div className="text-[15px] font-semibold text-foreground mb-[5px]">
                Customers showing declining payment activity
              </div>
              <div className="text-[14px] text-muted-foreground leading-relaxed">
                Commercial accounts with sustained wire and ACH volume drops over 90 days — potential early
                churn indicators.{' '}
                <span className="text-primary cursor-pointer hover:underline hover:text-primary/80">
                  View full results →
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
